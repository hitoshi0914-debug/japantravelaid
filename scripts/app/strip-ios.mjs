// iPhone アプリ用: ビルドした dist-app/ から喫煙所のページとデータを消す（App Store 審査ガイドライン 1.4.3 たばこ）。
// トップのタイル・ガイド・about は site.config.ts の isIosApp で消している。ここではページとデータ（地図のタイル等）を消してアプリを軽くする。
// 使い方: node scripts/app/strip-ios.mjs dist-app
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'dist-app';
let removed = 0;
const rm = (p) => {
  if (existsSync(p)) {
    rmSync(p, { recursive: true, force: true });
    removed++;
  }
};

rm(join(dir, 'smoking')); // public/smoking/（spots.json・お店のタイル）
for (const name of readdirSync(dir)) {
  const lang = join(dir, name);
  if (statSync(lang).isDirectory()) {
    rm(join(lang, 'smoking'));
    rm(join(lang, 'guide', 'smoking-rules-in-japan'));
  }
}
console.log(`strip-ios: removed ${removed} smoking folders from ${dir}`);
