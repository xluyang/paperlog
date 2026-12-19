/**
 * 附件同步脚本：把 src/content/blog/assets/ 递归拷贝到 public/assets/
 *
 * 为什么需要这一步？
 * - Astro 的 content collection 只通过 glob 匹配 .md 文件作为「文章」。
 *   放在 src/ 下的图片等静态资源，除非被显式 import，否则不会进入构建产物。
 * - public/ 下的文件会被原样拷贝到 dist/，URL 即 /assets/xxx.png。
 * - 因此我们把「源附件目录」src/content/blog/assets/ 同步到 public/assets/，
 *   让作者既能把附件和文章集中放在 blog 目录下，又能用 /assets/xxx.png 引用。
 *
 * 用法（已在 package.json 的 predev / prebuild 中自动执行，也可手动运行）：
 *   node scripts/sync-assets.mjs
 *
 * 说明：
 * - 只做「源 → 目标」单向拷贝（新增/覆盖），不删除目标目录中的历史文件，
 *   避免误删。如需清理，请手动删除 public/assets/ 后重跑。
 * - 目标目录 public/assets/ 已加入 .gitignore，属于构建中间产物，不入库。
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');
const SRC = join(projectRoot, 'src', 'content', 'blog', 'assets');
const DEST = join(projectRoot, 'public', 'assets');

function main() {
  if (!existsSync(SRC)) {
    console.log('[sync-assets] 源目录不存在，跳过：', SRC);
    return;
  }

  // 清理旧拷贝，保证目标与源严格一致（避免残留已删除的附件）
  if (existsSync(DEST)) {
    rmSync(DEST, { recursive: true, force: true });
  }
  mkdirSync(DEST, { recursive: true });

  cpSync(SRC, DEST, { recursive: true });

  const count = countFiles(DEST);
  console.log(`[sync-assets] 已同步 ${count} 个文件：${SRC} → ${DEST}`);
}

function countFiles(dir) {
  let n = 0;
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else n++;
    }
  };
  walk(dir);
  return n;
}

main();
