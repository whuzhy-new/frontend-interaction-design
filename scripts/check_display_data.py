#!/usr/bin/env python3
"""定位展示数据的静态核对线索。只读源码，不执行项目代码，不推断运行环境。

示例  python3 scripts/check_display_data.py src locales --json
扫描命中返回 0。路径或读取错误返回 2。完整数据来源仍需人工追溯。
"""
from __future__ import annotations

import argparse
from bisect import bisect_right
import json
import os
from pathlib import Path
import re

EXTS = {".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".vue", ".html", ".htm",
        ".svelte", ".astro", ".json"}
SKIP = {".git", "node_modules", ".next", ".nuxt", "dist", "build", "coverage", "out",
        "vendor", ".cache", ".venv", "__tests__", "__mocks__", "tests", "test", "mock", "mocks",
        "fixtures", "stories", "examples", "demo", "demos", ".storybook"}
EXAMPLE = re.compile(r"(?:^|\.)(?:test|spec|stories|story|mock|fixture|demo|min)\.[^.]+$|\.d\.ts$", re.I)
# 保留换行和偏移，避免将注释与样式块当成组件文案。
IGNORED = re.compile(r"<!--.*?-->|/\*.*?\*/|<style\b[^>]*>.*?</style\s*>|(?<!:)//[^\n]*", re.I | re.S)
NUMBER = r"-?[0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?"
# 选择明确带有计量单位或业务语境的值，避免泛报所有数字、步骤序号和 CSS 百分比。
FIXED_COPY = re.compile(
    rf"[$￥¥€£]\s*{NUMBER}|"
    rf"(?<![a-z0-9_.]){NUMBER}\s*(?:[kmgt]i?b(?![a-z])|元|美元|欧元|个文件|笔订单)|"
    rf"(?:已选|共计|共|总计|剩余|额度|余额|费用|金额|完成率|进度|最多|至少|上限|限时|超时|重试)"
    rf"[ \t:：为]{{0,5}}{NUMBER}\s*(?:项|条|个|人|次|天|秒|分钟|小时|%|％|元|笔)",
    re.I)
# String.replace 的替换字符串中，$1、$2 等通常代表捕获组。
REPLACEMENT = re.compile(r"""\.replace(?:All)?\s*\([^;\n]*,\s*["'`][^"'`\n]*$""")
BUSINESS = (r"(?:amount|price|balance|quota|total|count|remaining|available|progress|percent|limit|"
            r"maxBytes|maxSize|capacity|status|enabled|active)")
FALLBACK = re.compile(
    rf"(?<![\w$])(?:[a-z_$][\w$]*?)?{BUSINESS}\s*(?:\?\?|\|\|)\s*"
    rf"""(?:{NUMBER}(?![\w.])|true\b|false\b|["']{NUMBER}["'])|"""
    r"""(?:\?\?|\|\|)\s*["'](?:成功|已完成|已发送|已启用|已支付|已通过|在线|success|done|completed|sent|paid|approved|online)["']""",
    re.I)
MOCK_REF = re.compile(
    r"""(?:\bfrom\s*|\b(?:require|import)\s*\(?\s*)["'][^"'\n]*?"""
    r"""(?:[/@._-]|(?<=["']))(?:mocks?|fixtures?|__mocks__|demoData|mockData)(?=[/.'"_\-]|[A-Z])[^"'\n]*["']"""
    r"""|(?:\?\?|\|\||=>|(?<![=!<>])=(?!=)|\b(?:useState|set[A-Z]\w*)\s*\()"""
    r"""\s*(?:mock|fixture|demo|sample|fake)(?:[A-Z_]\w*)?\b""")
TAG = re.compile(r"<(?P<name>[a-zA-Z][\w.:-]*)(?=[\s/>])[^<>]*>")
PROP = re.compile(
    rf"""(?<=\s)(?::|v-bind:)?(?P<name>value|{BUSINESS}|(?:order|task|selected|item|user)[-_.]?count)"""
    rf"""\s*=\s*(?:\{{\s*{NUMBER}\s*\}}|["']{NUMBER}["']|{NUMBER}(?=[\s/>]))""", re.I)
DISPLAY = {"stat", "statistic", "metric", "kpi", "progress", "meter", "balance", "counter"}
REASONS = {
    "fixed-copy": "确认文案中的业务值是否来自当前数据或生效规则",
    "fixed-prop": "检查组件实参的来源，区分业务值与控件约定",
    "value-fallback": "核对默认值是否有契约依据，是否掩盖未知、零值或失败",
    "mock-source": "确认模拟数据的引用是否与正式入口隔离",
}


def matches(text):
    for category, pattern in (("fixed-copy", FIXED_COPY), ("value-fallback", FALLBACK),
                              ("mock-source", MOCK_REF)):
        for match in pattern.finditer(text):
            if (category == "fixed-copy" and re.fullmatch(r"\$[1-9]\d?", match.group())
                    and REPLACEMENT.search(text, max(0, match.start() - 256), match.start())):
                continue
            yield match.start(), category, match.group()
    for tag in TAG.finditer(text):
        name = tag["name"].split(".")[-1].lower()
        for prop in PROP.finditer(tag.group()):
            if prop["name"].lower() in {"value", "status", "enabled", "active"} and name not in DISPLAY:
                continue
            yield tag.start() + prop.start(), "fixed-prop", prop.group()


def inspect_file(path):
    raw = path.read_text(encoding="utf-8-sig")
    text = IGNORED.sub(lambda m: re.sub(r"[^\n]", " ", m.group()), raw)
    starts = [0] + [m.end() for m in re.finditer("\n", text)]
    for offset, category, value in sorted(matches(text)):
        line = bisect_right(starts, offset)
        value = " ".join(value.split())
        yield {"file": str(path), "line": line, "col": offset - starts[line - 1] + 1,
               "category": category, "match": value[:100], "check": REASONS[category]}


def files(root, errors):
    if root.is_symlink() and root.is_file():
        root = root.resolve()
    if root.is_file():
        yield root
        return
    if not root.is_dir():
        errors.append(f"无法访问路径 {root}")
        return
    for base, dirs, names in os.walk(root, onerror=lambda e: errors.append(str(e))):
        dirs[:] = sorted(d for d in dirs if d.lower() not in SKIP)
        for name in sorted(names):
            yield Path(base) / name


def scan(paths):
    seen, findings, errors = set(), [], []
    scanned = 0
    for root in paths:
        for path in files(Path(root), errors):
            if (path.suffix.lower() not in EXTS or EXAMPLE.search(path.name)
                    or path.name in {"package-lock.json", "npm-shrinkwrap.json"}
                    or path.is_symlink() or not path.is_file()):
                continue
            key = path.resolve()
            if key in seen:
                continue
            seen.add(key)
            try:
                findings.extend(inspect_file(path))
                scanned += 1
            except (OSError, UnicodeError) as exc:
                errors.append(f"{path} {exc}")
    return {"scanned": scanned, "findings": findings, "errors": errors}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paths", nargs="+")
    parser.add_argument("--json", action="store_true", help="输出 JSON")
    args = parser.parse_args()
    result = scan(args.paths)
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        for item in result["findings"]:
            print("{file}:{line}:{col} [{category}] {match}  {check}".format(**item))
        for error in result["errors"]:
            print(error)
        print(f"已扫描 {result['scanned']} 个文件，发现 {len(result['findings'])} 条待核实线索。")
    return 2 if result["errors"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
