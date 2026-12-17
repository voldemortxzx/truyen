// Fetch truyện từ truyenfull.live
// Usage:
//   node scripts/fetch-truyenfull.js --out public/data/content/abc https://truyenfull.live/abc/
//   node scripts/fetch-truyenfull.js --out public/data/content/abc --from 10 --to 20 https://truyenfull.live/abc/
//
// URL là trang truyện hoặc một chương bất kỳ, script tự lấy mục lục đầy đủ.
// File đánh số liên tục theo mục lục (chuong-1.txt, chuong-2.txt, ...) kể cả khi truyện
// chia nhiều quyển. File đã có thì bỏ qua, nên chạy lại là tải tiếp phần còn thiếu.

const fs = require('fs');
const path = require('path');

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
const RETRIES = 3;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Tải HTML, tự thử lại khi lỗi mạng, 429 hoặc 5xx */
async function fetchPage(url) {
  for (let attempt = 1; ; attempt++) {
    let error;
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(30000),
      });
      if (res.ok) return await res.text();
      error = new Error(`HTTP ${res.status}`);
      error.permanent = res.status < 500 && res.status !== 429;
    } catch (err) {
      error = new Error(err.cause?.message || err.cause?.code || err.message);
    }
    if (error.permanent || attempt >= RETRIES) throw error;
    console.log(`  ↻ ${error.message}, thử lại (${attempt}/${RETRIES - 1})`);
    await sleep(3000 * attempt);
  }
}

function decodeEntities(text) {
  const named = { nbsp: ' ', quot: '"', apos: "'", lt: '<', gt: '>', hellip: '...', ndash: '–', mdash: '—', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’' };
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(parseInt(n)))
    .replace(/&([a-z]+);/gi, (all, name) => named[name] ?? all)
    .replace(/&amp;/g, '&');
}

const stripTags = (html) => decodeEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

/** Lấy link chương trong khung #list-chapter của một trang mục lục */
function extractChapterUrls(html, storyUrl) {
  const start = html.indexOf('id="list-chapter"');
  if (start === -1) return [];
  return [...html.slice(start).matchAll(/<a[^>]*href="([^"#?]+)"/g)]
    .map((m) => m[1])
    .filter((u) => u.startsWith(storyUrl) && /^[^/]*chuong-[^/]+\/?$/.test(u.slice(storyUrl.length)));
}

/** "Tên truyện - Quyển 1 - Chương 1" → "Quyển 1 - Chương 1" */
function extractChapterTitle(html) {
  const chapter = html.match(/<a[^>]*class="chapter-title"[^>]*>([\s\S]*?)<\/a>/);
  return chapter ? stripTags(chapter[1]) : '';
}

/** Lấy HTML bên trong #chapter-c, đếm thẻ div để không bị cắt ở div quảng cáo lồng bên trong */
function extractContent(html) {
  const open = html.match(/<div[^>]*id="chapter-c"[^>]*>/);
  if (!open) return '';
  const start = open.index + open[0].length;
  let depth = 1;
  for (const m of html.slice(start).matchAll(/<(\/?)div\b[^>]*>/gi)) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return html.slice(start, start + m.index);
  }
  return '';
}

/** HTML → chữ thuần, các đoạn cách nhau bằng <br><br>. Ảnh bị bỏ nên bỏ luôn dòng nhắc bật ảnh */
function cleanContent(html) {
  const text = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|iframe)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/\s+/g, ' ')
    .replace(/<br\s*\/?>|<\/?(p|div|h\d|li)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  return decodeEntities(text).split('\n')
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith('*Chương này có nội dung ảnh'))
    .join('<br><br>');
}

function parseArgs(argv) {
  const opts = { out: '', delay: 1000, from: 1, to: Infinity, url: '' };
  for (let i = 0; i < argv.length; i++) {
    const name = argv[i].replace(/^--/, '');
    if (argv[i].startsWith('http')) opts.url = argv[i];
    else if (name === 'out') opts.out = argv[++i];
    else if (['delay', 'from', 'to'].includes(name)) {
      opts[name] = Number(argv[++i]);
      if (!Number.isFinite(opts[name])) throw new Error(`--${name} phải là số`);
    } else throw new Error(`Tham số không hợp lệ: ${argv[i]}`);
  }
  return opts;
}

async function main() {
  const { out, delay, from, to, url } = parseArgs(process.argv.slice(2));
  const slug = url && new URL(url).pathname.split('/')[1];
  if (!slug || !out) {
    console.log('Usage: node scripts/fetch-truyenfull.js --out <dir> [--from <n>] [--to <n>] [--delay <ms>] <URL>');
    console.log('');
    console.log('  --out <dir>    Thư mục lưu');
    console.log('  --from <n>     Bắt đầu từ chương thứ n trong mục lục (mặc định 1)');
    console.log('  --to <n>       Dừng ở chương thứ n (mặc định: hết)');
    console.log('  --delay <ms>   Nghỉ giữa các lần tải (mặc định 1000)');
    process.exit(1);
  }
  const storyUrl = `${new URL(url).origin}/${slug}/`;

  const index = await fetchPage(storyUrl);
  const heading = index.match(/<h3[^>]*class="title"[^>]*>([\s\S]*?)<\/h3>/);
  const totalPages = parseInt(index.match(/id="total-page"[^>]*value="(\d+)"/)?.[1] || '1');
  const urls = new Set(extractChapterUrls(index, storyUrl));
  for (let p = 2; p <= totalPages; p++) {
    await sleep(delay);
    const found = extractChapterUrls(await fetchPage(`${storyUrl}trang-${p}/`), storyUrl);
    // Thiếu một trang mục lục là lệch số thứ tự các chương sau, nên dừng luôn
    if (!found.length) throw new Error(`Trang mục lục ${p} không có chương nào`);
    found.forEach((u) => urls.add(u));
  }
  if (!urls.size) throw new Error('Không tìm thấy danh sách chương');

  console.log(`📖 ${heading ? stripTags(heading[1]) : slug}`);
  console.log(`📄 ${urls.size} chương → ${path.resolve(out)}`);
  fs.mkdirSync(out, { recursive: true });

  const jobs = [...urls].map((u, i) => ({ url: u, num: i + 1 })).filter((j) => j.num >= from && j.num <= to);
  const failed = [];
  let saved = 0;
  let skipped = 0;
  for (const job of jobs) {
    const file = path.join(out, `chuong-${job.num}.txt`);
    if (fs.existsSync(file)) { skipped++; continue; }
    await sleep(delay);
    try {
      const html = await fetchPage(job.url);
      const raw = extractContent(html);
      const content = cleanContent(raw);
      const images = (raw.match(/<img\b/gi) || []).length;
      if (!content) throw new Error('Không trích xuất được nội dung');
      const title = extractChapterTitle(html) || `Chương ${job.num}`;
      fs.writeFileSync(file, `${title}\n${content}`, 'utf-8');
      saved++;
      console.log(`✔ ${job.num}/${urls.size} ${title} (${content.length} ký tự${images ? `, bỏ ${images} ảnh` : ''})`);
    } catch (err) {
      failed.push(job);
      console.error(`✗ ${job.num}/${urls.size} ${job.url}: ${err.message}`);
    }
  }

  console.log(`\nXong: ${saved} đã tải, ${skipped} có sẵn, ${failed.length} lỗi`);
  if (failed.length) {
    console.log('Chạy lại đúng lệnh này để tải các chương lỗi.');
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Lỗi:', err.message);
  process.exitCode = 1;
});
