// 사이트 갱신 도구 — 새 버전이 나오면 한 번 실행합니다.
//   node tools/build.mjs [앱 CHANGELOG.md 경로] [빌드 번호]
// 1) 앱의 CHANGELOG.md를 shorts/changelog.md로 복사(경로를 주면)
// 2) shorts/changelog.html의 버전 기록을 다시 씀
// 3) shorts/version.json(앱 '업데이트 확인'이 읽는 파일)을 맨 위 버전으로 다시 씀
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://skysong386-arch.github.io";
const [src, buildArg] = process.argv.slice(2);
const md = join(root, "shorts", "changelog.md");
if (src) {
  if (!existsSync(src)) { console.error("CHANGELOG 파일이 없습니다:", src); process.exit(1); }
  copyFileSync(src, md);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");

// "## [0.11.0] — 2026-11-28 · 제목" 아래 "- 항목"
const versions = [];
for (const line of readFileSync(md, "utf8").split(/\r?\n/)) {
  const h = line.match(/^##\s*\[([^\]]+)\]\s*[—-]\s*(\d{4}-\d{2}-\d{2})\s*(?:·\s*(.*))?$/);
  if (h) { versions.push({ version: h[1], date: h[2], title: h[3] || "", items: [] }); continue; }
  const li = line.match(/^-\s+(.*)$/);
  if (li && versions.length) versions[versions.length - 1].items.push(li[1]);
}
if (!versions.length) { console.error("버전 항목을 찾지 못했습니다."); process.exit(1); }

const fmt = (d) => { const [y, m, dd] = d.split("-"); return `${y}년 ${+m}월 ${+dd}일`; };
const html = versions.map((v, i) => `        <article class="v reveal${i === 0 ? " latest" : ""}" id="v${v.version}">
          <div class="h"><span class="num">${esc(v.version)}</span><span class="date">${fmt(v.date)}</span>${v.title ? `<span class="title">${inline(v.title)}</span>` : ""}</div>
          <ul>
${v.items.map((t) => `            <li>${inline(t)}</li>`).join("\n")}
          </ul>
        </article>`).join("\n");

const page = join(root, "shorts", "changelog.html");
const cur = readFileSync(page, "utf8");
const out = cur.replace(/(<!-- LOG:START[^>]*-->)[\s\S]*?(<!-- LOG:END -->)/, `$1\n${html}\n$2`);
writeFileSync(page, out, "utf8");

const top = versions[0];
const vj = join(root, "shorts", "version.json");
const old = existsSync(vj) ? JSON.parse(readFileSync(vj, "utf8")) : {};
const build = buildArg || (old.version === top.version ? old.build : "") || "";
writeFileSync(vj, JSON.stringify({
  version: top.version,
  build,
  date: top.date,
  notes: top.items.map((t) => t.replace(/\*\*|`/g, "")).slice(0, 10),
  download: `${SITE}/shorts/`,
}, null, 2) + "\n", "utf8");

console.log(`버전 ${versions.length}개를 썼습니다. 최신: ${top.version} (${top.date}) 빌드 ${build || "(없음)"}`);
