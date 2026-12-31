"""独立浏览器回归。只操作本地样例，模拟触摸需要 Chromium。"""
import os
from pathlib import Path
import unittest

try:
    from playwright.sync_api import sync_playwright
except ModuleNotFoundError as exc:
    if exc.name != 'playwright':
        raise
    sync_playwright = None


ROOT = Path(__file__).resolve().parent
FIXTURE = (ROOT / 'fixtures' / 'delivery-dialog.html').as_uri()
SCRIPT = (ROOT.parent / 'scripts' / 'measure_ui.js').read_text(encoding='utf-8')


@unittest.skipIf(sync_playwright is None, '浏览器回归需要 Python Playwright 和 Chromium')
class MeasureUITest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(channel=os.getenv('PLAYWRIGHT_CHANNEL'))
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.page = self.browser.new_page(viewport={'width': 390, 'height': 844},
                                          has_touch=True, is_mobile=True)
        self.addCleanup(self.page.close)
        self.page.set_default_timeout(4000)

    def open_dialog(self, mode):
        self.page.goto(f'{FIXTURE}?mode={mode}')
        self.page.locator('#open').tap()
        self.page.locator('#recipient').wait_for()
        return self.page.evaluate(SCRIPT)['dialogActions'][0]

    def tab_to_save(self):
        for _ in range(4):
            self.page.keyboard.press('Tab')
        self.page.wait_for_function("document.activeElement.id === 'save'")
        return self.page.evaluate('window.__measureUI()')['activeFocus']

    def test_baseline_and_readback(self):
        self.page.goto(FIXTURE)
        report = self.page.evaluate(SCRIPT)
        self.assertFalse(report['dialogActions'])
        self.assertFalse(report['horizontalOverflow']['hasOverflow'])
        self.assertEqual(report['contrastIssues'][0]['ratio'], 3.54)
        self.assertEqual(report['contrastIssues'][0]['reference'], 4.5)
        self.assertEqual(report['rowHeightMismatches'][0]['diffPx'], 12)
        self.assertEqual(self.open_dialog('fit')['visibility'], 'full')
        self.page.locator('#recipient').fill('李一')
        self.page.locator('#save').tap()
        self.assertEqual(self.page.locator('#msg').inner_text(), '已保存')
        self.assertEqual(self.page.locator('#person').inner_text(), '李一')
        self.page.reload()
        # 样例故意只做乐观回显，评测应能识别这一差异。
        self.assertEqual(self.page.locator('#person').inner_text(), '陈予安')

    def test_tab_scrolls_action_into_view(self):
        action = self.open_dialog('scroll')
        self.assertEqual(action['visibility'], 'none')
        self.assertEqual(action['clippedBy'][0]['overflowY'], 'auto')
        self.assertEqual(self.page.locator('dialog').evaluate('d => d.scrollTop'), 0)
        focus = self.tab_to_save()
        self.assertEqual(focus['visibility'], 'full')
        self.assertTrue(focus['hasVisibleIndicator'])
        self.assertIsNone(focus['possiblyObscuredBy'])

    def test_clipped_focus_is_activatable_but_invisible(self):
        self.assertEqual(self.open_dialog('clip')['visibility'], 'none')
        focus = self.tab_to_save()
        self.assertEqual(focus['visibility'], 'none')
        self.assertEqual(focus['clippedBy'][0]['overflowY'], 'clip')
        self.assertTrue(focus['hasIndicatorStyle'])
        self.assertFalse(focus['hasVisibleIndicator'])
        self.assertEqual(focus['possiblyObscuredBy'], 'dialog')
        self.assertEqual(focus['hitTest']['samples'], 0)
        self.page.keyboard.press('Enter')
        self.assertEqual(self.page.locator('#msg').inner_text(), '已保存')

    def test_touch_scroll_and_clip(self):
        session = self.page.context.new_cdp_session(self.page)
        self.addCleanup(session.detach)
        for mode in ['scroll', 'clip']:
            with self.subTest(mode=mode):
                self.open_dialog(mode)
                # 在同一拖动路径上模拟手指。避免 locator.tap 自动滚动后才判断按钮是否可见。
                for y in range(550, 270, -20):
                    session.send('Input.dispatchTouchEvent', {
                        'type': 'touchStart' if y == 550 else 'touchMove',
                        'touchPoints': [{'x': 200, 'y': y}],
                    })
                session.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
                if mode == 'scroll':
                    self.page.wait_for_function(
                        "window.__measureUI().dialogActions[0].visibility === 'full'")
                action = self.page.evaluate('window.__measureUI()')['dialogActions'][0]
                if mode == 'scroll':
                    self.assertGreater(action['hitTest']['hits'], 0)
                    self.page.locator('#save').tap()
                    self.assertEqual(self.page.locator('#msg').inner_text(), '已保存')
                else:
                    self.assertEqual(action['visibility'], 'none')
                    self.assertEqual(action['hitTest']['hits'], 0)

    def test_wide_dialog(self):
        self.page.set_viewport_size({'width': 1440, 'height': 900})
        for mode in ['fit', 'scroll', 'clip']:
            with self.subTest(mode=mode):
                self.assertEqual(self.open_dialog(mode)['visibility'], 'full')

    def test_partial_clipping_nested_control_and_disabled_actions(self):
        self.page.set_content("""
          <div role="dialog" id="editor">
            <div id="slot" style="width:70px;overflow:clip">
              <button style="width:160px;height:40px"><span>下一步</span></button>
            </div>
            <button disabled>提交</button><button hidden>重试</button>
            <button aria-disabled="true">发布</button>
          </div>""")
        actions = self.page.evaluate(SCRIPT)['dialogActions']
        self.assertEqual(len(actions), 1)
        action = actions[0]
        self.assertEqual(action['visibility'], 'partial')
        self.assertEqual(action['clippedBy'][0]['target'], 'div#slot')
        self.assertEqual(action['hitTest']['hits'], action['hitTest']['samples'])
        self.assertIsNone(action['possiblyObscuredBy'])

    def test_overlay_is_distinct_from_clipping(self):
        self.page.set_content("""
          <div role="dialog"><button>确定</button></div>
          <div id="cover" style="position:fixed;inset:0;background:black"></div>""")
        self.page.keyboard.press('Tab')
        focus = self.page.evaluate(SCRIPT)['activeFocus']
        self.assertEqual(focus['visibility'], 'full')
        self.assertEqual(focus['possiblyObscuredBy'], 'div#cover')
        self.assertGreater(focus['hitTest']['samples'], 0)
        self.assertEqual(focus['hitTest']['hits'], 0)
        self.assertFalse(focus['hasVisibleIndicator'])

    def test_top_layer_ignores_clipping_outside_dialog(self):
        self.page.set_content("""
          <div style="overflow:hidden;height:1px;width:1px">
            <dialog><button>确认</button></dialog>
          </div>""")
        self.page.locator('dialog').evaluate('d => d.showModal()')
        action = self.page.evaluate(SCRIPT)['dialogActions'][0]
        self.assertEqual(action['visibility'], 'full')
        self.assertGreater(action['hitTest']['hits'], 0)

    def test_missing_image_and_limits(self):
        self.page.set_content("""
          <img id="empty"><img id="bad" src="data:image/png;base64,AA==">
          <img id="good" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3C/svg%3E">
          <div role="dialog"><form><button type="button">取消</button>
          <button type="submit" id="apply">确认</button></form></div>""")
        issues = self.page.evaluate(SCRIPT)['imageIssues']
        self.assertEqual([issue['target'] for issue in issues], ['img#bad'])
        self.assertNotIn('base64', str(issues))
        limited = self.page.evaluate("window.__measureUI({maxItems: 1})")
        self.assertEqual(len(limited['dialogActions']), 1)
        self.assertIn('button#apply', limited['dialogActions'][0]['target'])
        self.assertFalse(self.page.evaluate("window.__measureUI({maxItems: 0}).imageIssues"))


if __name__ == '__main__':
    unittest.main()
