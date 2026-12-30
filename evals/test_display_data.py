"""对临时前端文件运行展示数据扫描，不依赖项目构建工具。"""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "check_display_data.py"


class DisplayDataTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)

    def scan(self, files, *paths, code=0):
        for name, contents in files.items():
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(contents, encoding="utf-8")
        result = subprocess.run(
            [sys.executable, str(SCRIPT), *(paths or ["."]), "--json"],
            cwd=self.root, capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(result.returncode, code, result.stderr)
        return json.loads(result.stdout)

    def test_upload_and_translation(self):
        data = self.scan({
            "Upload.vue": "<p>单个文件最大支持 20 MB</p>",
            "zh.json": '{"hint":"最多上传 5 个文件","error":"文件不能超过 {limit}"}',
            "en.json": '{"limit":"Max file size: 50 MiB","save":"Save"}',
        })
        self.assertEqual(len(data["findings"]), 3)
        self.assertTrue(all(v["category"] == "fixed-copy" for v in data["findings"]))

    def test_locations_and_properties(self):
        data = self.scan({"Page.tsx": "const ui = <Statistic\n  value={125} />",
                          "List.vue": '<Summary :total="17" :count="rows.length"/>',
                          "Offer.svelte": "<Offer amount={19.95} />"})
        self.assertEqual(sorted((Path(v["file"]).name, v["line"], v["col"], v["category"])
                               for v in data["findings"]),
                         [("List.vue", 1, 10, "fixed-prop"), ("Offer.svelte", 1, 8, "fixed-prop"),
                          ("Page.tsx", 2, 3, "fixed-prop")])

    def test_amount_count_progress(self):
        data = self.scan({"Page.html": "<p>¥99.00</p><b>已选 3 项</b><span>完成率 75%</span>"})
        self.assertEqual(len(data["findings"]), 3)

    def test_missing_and_false_fallback(self):
        data = self.scan({"Stats.tsx": """<div>{order?.amount ?? 0}</div>
<span>{quota || 100}</span>
<span>{job.status || '已完成'}</span>
<Toggle checked={isEnabled || true} />
<span>{account.balance ??
  0}</span>"""})
        self.assertEqual([x["line"] for x in data["findings"]], [1, 2, 3, 4, 5])
        self.assertTrue(all(v["category"] == "value-fallback" for v in data["findings"]))

    def test_real_entry_importing_fixtures(self):
        data = self.scan({
            "App.tsx": """import { orders } from './mocks/orders'
const demo = require('../fixtures/list')
const f = () => import('./orders.mock')
const ordersToShow = orders ?? mockOrders""",
            "fixtures/list.ts": "const badge = '余额 38 元'",
            "mocks/orders.tsx": "<Statistic value={25} />",
            "Card.stories.tsx": "<Stat count={15} />",
            "Card.test.tsx": "<Stat count={12} />",
            "node_modules/lib/App.tsx": "<Stat count={20} />",
        })
        self.assertEqual(data["scanned"], 1)
        self.assertEqual([x["category"] for x in data["findings"]], ["mock-source"] * 4)

    def test_legitimate_data_and_static_labels(self):
        data = self.scan({"Page.tsx": """<button>保存</button><span>第 1 步</span>
<option value="1">已完成</option><input type="number" min={0} max={100}/>
<span>{statusLabels[order.status] ?? '未知状态'}</span>
<Statistic value={result.amount} />
<div style={{width:"100%",margin:16}}>已选 {selected.length} 项</div>
<p>单个文件最大支持 {formatSize(policy.maxBytes)}</p>
<p>{total === 0 ? '暂无记录' : total}</p>
const progress = completed / total * 100
const selectedCount = selectedIds.size
const factor = 1024 * 1024
const label = t('upload.limit', {limit})
import { Model } from './models'
""", "labels.json": '{"done":"已完成","current":"已选 {count} 项","upload":"最多 {n} MB"}'})
        self.assertEqual(data["findings"], [])

    def test_comments_and_styles(self):
        data = self.scan({"View.vue": """<!-- 最大 2 MB -->
<style>.total { width: 100%; }</style>
<script>
// import { data } from './mock'
/* remaining ?? 0 */
</script>
<span>剩余额度 0 元</span>"""})
        self.assertEqual([x["line"] for x in data["findings"]], [7])

    def test_account_state_and_mock_fallback(self):
        data = self.scan({"Bills.tsx": """const rows = data?.rows ?? sampleBills
<Stat amount={data?.available || 125}/>
<span>{labels[org.status] ?? '已发送'}</span>
<Badge>{labels[org.status] ?? '未知状态'}</Badge>"""})
        self.assertEqual([(v["line"], v["category"]) for v in data["findings"]],
                         [(1, "mock-source"), (2, "value-fallback"), (3, "value-fallback")])

    def test_real_policy_and_translations(self):
        data = self.scan({
            "dialog.tsx": """<Upload maxBytes={policy.maxBytes} hint={t('limit', {size: formatted})}/>
const allowed = file.size <= policy.maxBytes
const state = response.done === true ? '已完成' : '进行中'
const text = subtotal ?? unavailableLabel
const retry = 2
const label = '支持 PDF、PNG、JPG'
const url = 'https://example.invalid/path'""",
            "form.vue": '<p>最多支持 {{ limit }} 个文件</p><input :value="1"/>',
            "details.ts": "export const units = { MB: 1000000, MiB: 1048576 }",
        })
        self.assertEqual(data["findings"], [])

    def test_mock_defaults_and_error_handlers(self):
        data = self.scan({"Orders.tsx": """function List({ orders = demoOrders }) {
  const [rows, setRows] = useState(sampleRows)
  const retry = () => load().catch(() => setRows(mockRows))
  return <Orders rows={rows} />
}"""})
        self.assertEqual([(v["line"], v["category"]) for v in data["findings"]],
                         [(1, "mock-source"), (2, "mock-source"), (3, "mock-source")])

    def test_format_replacements_are_not_prices(self):
        data = self.scan({"price.ts": """const currency = price.replace(/(\\d+).*/, '$1')
const stripe = code.replaceAll(/(\\d+)-(.*)/g, "$2 $1")
const label = 'USD $1.00'
const one = '$1'"""})
        self.assertEqual([v["line"] for v in data["findings"]], [3, 4])

    def test_unreadable_is_not_no_findings(self):
        (self.root / "bad.ts").write_bytes(b"\x80")
        data = self.scan({"good.jsx": "<button>返回</button>"}, code=2)
        self.assertEqual(data["scanned"], 1)
        self.assertIn("bad.ts", data["errors"][0])


    def test_repeated_roots_and_missing_path(self):
        data = self.scan({"Card.tsx": "<Badge count={5}/>"}, "Card.tsx", ".", "missing", code=2)
        self.assertEqual((data["scanned"], len(data["findings"]), len(data["errors"])), (1, 1, 1))


if __name__ == "__main__":
    unittest.main()
