#!/usr/bin/env bash
# Paperlog 字体子集化脚本
#
# 用途：把完整的思源宋体（Source Han Serif SC）OTF 子集化为 woff2，
#       减小体积用于自托管。默认只保留常用汉字 + 中文标点 + ASCII。
#
# 依赖：
#   - pip install fonttools brotli
#   - 下载思源宋体 SC 版 OTF（Adobe 官方仓库）：
#     https://github.com/adobe-fonts/source-han-serif/releases
#     下载 SourceHanSerifSC-Regular.otf 与 SourceHanSerifSC-Medium.otf
#
# 用法：
#   bash scripts/subset-fonts.sh /path/to/SourceHanSerifSC-Regular.otf /path/to/SourceHanSerifSC-Medium.otf
#
# 说明：
#   当前仓库内置的 woff2 是用 KR 版（SourceHanSerifKR）做的占位子集，
#   正式发布时请下载 SC 版（简体中文，字形更地道）重新执行本脚本。

set -euo pipefail

REGULAR="${1:-}"
MEDIUM="${2:-}"

if [[ -z "$REGULAR" || -z "$MEDIUM" ]]; then
  echo "用法: bash scripts/subset-fonts.sh <Regular.otf> <Medium.otf>" >&2
  exit 1
fi

OUT_DIR="public/fonts"
mkdir -p "$OUT_DIR"

# 生成常用汉字字符集
python3 - <<'PY'
chars = set()
for c in range(0x20, 0x7f):            # ASCII 可打印
    chars.add(chr(c))
for c in '，。、；：？！""''（）【】《》—…··￥':  # 中文标点
    chars.add(c)
for c in range(0x4E00, 0x9FA5):        # CJK 统一表意文字（常用汉字）
    chars.add(chr(c))
for c in range(0x00C0, 0x00FF):        # 拉丁扩展
    chars.add(chr(c))
open('_subset-chars.txt', 'w', encoding='utf-8').write(''.join(sorted(chars)))
PY

echo "子集化 Regular..."
pyftsubset "$REGULAR" --text-file="_subset-chars.txt" \
  --output-file="$OUT_DIR/SourceHanSerifSC-Regular.woff2" \
  --flavor=woff2 --layout-features='*'

echo "子集化 Medium..."
pyftsubset "$MEDIUM" --text-file="_subset-chars.txt" \
  --output-file="$OUT_DIR/SourceHanSerifSC-Medium.woff2" \
  --flavor=woff2 --layout-features='*'

rm -f _subset-chars.txt

echo "完成。产物："
ls -lh "$OUT_DIR"/SourceHanSerifSC-*.woff2
