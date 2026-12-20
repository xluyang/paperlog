#!/usr/bin/env python3
"""
把一张任意比例的位图 logo（JPG/PNG）处理成博客所需的圆形图标与完整图。

解决的问题：
  直接把原图按左上角裁圆，会截到内容的一角（原图往往四周有大片留白、
  主体只占中间一小块）。本脚本先做「内容感知居中裁剪」，再圆化。

做法（对齐 GitHub/Google/Slack 等平台圆形头像的标准流程）：
  1. 检测原图「内容区域」的 bounding box（按与背景色的差异识别非留白像素）
  2. 以内容几何中心居中裁一个正方形，让内容约占正方形 60%~68%
     （留出安全边距，因为圆化时正方形的四角会被切掉）
  3. 用圆形 mask 导出透明 PNG

用法：
  python3 scripts/make-logo.py <输入图> <输出目录>

示例：
  python3 scripts/make-logo.py "C:/.../full_quality_金.jpg" public

输出（写到 <输出目录>/）：
  logo-round.png  512×512 圆形透明（Header 左上角 + 关于页头像）
  favicon.png     32×32   圆形透明（浏览器图标）
  logo-full.png   800×800 方形完整版（备用）
  logo.png        400×400 方形完整版（兼容）

依赖：Pillow + numpy（pip install pillow numpy）
"""
import sys
import os
from PIL import Image, ImageDraw

try:
    import numpy as np
except ImportError:
    sys.exit("缺少依赖 numpy，请先运行：pip install numpy")

# 内容占正方形的比例（越小留白越多；0.60~0.68 为圆形安全区推荐值）
CONTENT_RATIO = 0.62
# 与背景色差异超过该阈值视为「内容」像素
BG_THRESHOLD = 30


def detect_bbox(im):
    """检测内容 bounding box，返回 (x0, y0, x1, y1) 与几何中心 (cx, cy)。"""
    W, H = im.size
    scale = 1000 / max(W, H)
    small = im.resize((int(W * scale), int(H * scale)))
    arr = np.array(small).astype(int)
    # 用四角颜色估算背景色（假设 logo 在纯色背景上）
    bg = np.mean([arr[0, 0], arr[0, -1], arr[-1, 0], arr[-1, -1]], axis=0)
    diff = np.sqrt(((arr - bg) ** 2).sum(axis=2))
    mask = diff > BG_THRESHOLD
    ys, xs = np.where(mask)
    if len(xs) == 0:
        raise SystemExit("未检测到内容，请检查图片或调低 BG_THRESHOLD")
    x0, x1 = int(xs.min() / scale), int(xs.max() / scale)
    y0, y1 = int(ys.min() / scale), int(ys.max() / scale)
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    return (x0, y0, x1, y1), (cx, cy)


def center_square_crop(im):
    """按内容几何中心裁一个正方形，内容约占 CONTENT_RATIO。"""
    (x0, y0, x1, y1), (cx, cy) = detect_bbox(im)
    W, H = im.size
    cw, ch = x1 - x0, y1 - y0
    side = int(max(cw, ch) / CONTENT_RATIO)
    left = cx - side // 2
    top = cy - side // 2
    # 边界保护
    left = max(0, left)
    top = max(0, top)
    right = min(W, left + side)
    bottom = min(H, top + side)
    side = min(right - left, bottom - top)
    right = left + side
    bottom = top + side
    return im.crop((left, top, right, bottom))


def make_circle(img, size):
    """圆形 mask 裁剪，导出透明 PNG。"""
    img = img.resize((size, size), Image.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size, size), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    src = sys.argv[1]
    out_dir = sys.argv[2].rstrip("/")
    os.makedirs(out_dir, exist_ok=True)

    im = Image.open(src).convert("RGB")
    square = center_square_crop(im)

    make_circle(square, 512).save(f"{out_dir}/logo-round.png")
    make_circle(square, 32).save(f"{out_dir}/favicon.png")
    square.resize((800, 800), Image.LANCZOS).save(f"{out_dir}/logo-full.png")
    square.resize((400, 400), Image.LANCZOS).save(f"{out_dir}/logo.png")
    print(f"完成：{out_dir}/logo-round.png, favicon.png, logo-full.png, logo.png")


if __name__ == "__main__":
    main()
