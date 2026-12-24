import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const args = new Set(process.argv.slice(2));
const STATIC_ONLY = args.has('--static-only');

const results = [];

function record(name, passed, detail = '') {
  results.push({ name, passed, detail });
  const icon = passed ? 'PASS' : 'FAIL';
  console.log(`[${icon}] ${name}${detail ? ` — ${detail}` : ''}`);
}

function assert(condition, name, detail = '') {
  record(name, Boolean(condition), detail);
  return Boolean(condition);
}

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

function existsRel(relPath) {
  return fs.existsSync(path.join(ROOT_DIR, relPath));
}

function walkFiles(dirPath, exts) {
  const out = [];
  if (!fs.existsSync(dirPath)) return out;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (!exts || exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

function runStaticChecks() {
  console.log('\n=== 1. Static & Build Contract Checks ===');

  const pkg = JSON.parse(readText('package.json'));
  const allDeps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };
  assert(!('framer-motion' in allDeps), 'No framer-motion in package.json');

  const srcFiles = walkFiles(path.join(ROOT_DIR, 'src'), ['.ts', '.tsx', '.js', '.jsx']);
  const framerImports = srcFiles.filter((file) =>
    /from\s+['"]framer-motion['"]|require\(['"]framer-motion['"]\)/.test(
      fs.readFileSync(file, 'utf8'),
    ),
  );
  assert(
    framerImports.length === 0,
    'No framer-motion imports in src/',
    framerImports.length ? framerImports.join(', ') : '',
  );

  const viteConfig = readText('vite.config.ts');
  assert(/base:\s*['"]\.\/['"]/.test(viteConfig), 'vite.config.ts sets base: "./"');

  const indexHtml = readText('index.html');
  assert(/<html[^>]*\blang="vi"/i.test(indexHtml), 'index.html has lang="vi"');
  for (const font of ['Barlow+Condensed', 'Oswald', 'Be+Vietnam+Pro']) {
    assert(indexHtml.includes(font), `index.html loads Google Font ${font}`);
  }
  const badSrcLeadingSlash = /(?:href|src)=["']\/(?!src\/main\.tsx)(?:logo\.png|favicon\.svg|assets\/)/i.test(
    indexHtml,
  );
  assert(!badSrcLeadingSlash, 'index.html has no leading-slash asset paths (/logo.png, /favicon.svg, /assets/)');

  const css = readText('src/index.css');
  for (const token of [
    '@theme',
    '#050505',
    '#FF4D00',
    '#FF5500',
    '#FFB800',
    'prefers-reduced-transparency',
    'prefers-reduced-motion',
    '@supports not',
  ]) {
    assert(css.includes(token), `src/index.css contains ${token}`);
  }

  const contentTs = readText('src/data/siteContent.ts');
  for (const svcNum of ["'01'", "'02'", "'03'", "'04'"]) {
    assert(contentTs.includes(svcNum), `siteContent.ts includes service ${svcNum}`);
  }
  for (const cat of ["'Tất cả'", "'Branding'", "'Video/TVC'", "'TikTok Viral'", "'Website'"]) {
    assert(contentTs.includes(cat), `siteContent.ts includes portfolio category ${cat}`);
  }
  assert(
    /export const POCKET_REELS[\s\S]*?reel-01[\s\S]*?reel-02[\s\S]*?reel-03/.test(contentTs),
    'siteContent.ts defines POCKET_REELS showcase items',
  );
  assert(
    /export const DJI_RENTAL_PACKAGES[\s\S]*?pkg-1day[\s\S]*?pkg-weekend[\s\S]*?pkg-week/.test(contentTs),
    'siteContent.ts defines 3 DJI_RENTAL_PACKAGES',
  );
  assert(
    /export const PROCESS_STEPS[\s\S]*?Tiếp nhận[\s\S]*?Lên Plan[\s\S]*?Sản xuất[\s\S]*?Bàn giao/.test(
      contentTs,
    ),
    'siteContent.ts defines 4 Vietnamese PROCESS_STEPS',
  );
  assert(
    /export const CONTACT_CHANNELS[\s\S]*?zaloUrl[\s\S]*?messengerUrl[\s\S]*?hotlineTel/.test(
      contentTs,
    ),
    'siteContent.ts defines CONTACT_CHANNELS (Zalo, Messenger, Hotline)',
  );

  // Verify local media imports in siteContent.ts exist
  const mediaMatches = [...contentTs.matchAll(/from\s+['"](\.\.\/assets\/media\/[^'"]+)['"]/g)];
  assert(mediaMatches.length >= 10, 'siteContent.ts imports local media assets', `found ${mediaMatches.length}`);
  const missingMedia = mediaMatches
    .map((m) => m[1])
    .filter((rel) => !fs.existsSync(path.resolve(ROOT_DIR, 'src/data', rel)));
  assert(missingMedia.length === 0, 'All imported media assets exist on disk', missingMedia.join(', '));

  // Public assets check
  for (const pubFile of ['public/logo.png', 'public/favicon.svg']) {
    const full = path.join(ROOT_DIR, pubFile);
    const ok = fs.existsSync(full) && fs.statSync(full).size > 0;
    assert(ok, `${pubFile} exists and is non-empty`);
  }

  if (!STATIC_ONLY) {
    assert(existsRel('dist/index.html'), 'dist/index.html exists (run npm run build first)');
    if (existsRel('dist/index.html')) {
      const distHtml = readText('dist/index.html');
      assert(/<html[^>]*\blang="vi"/i.test(distHtml), 'dist/index.html has lang="vi"');
      for (const font of ['Barlow+Condensed', 'Oswald', 'Be+Vietnam+Pro']) {
        assert(distHtml.includes(font), `dist/index.html includes font ${font}`);
      }
      const distBadSlash = /(?:src|href)=["']\/(?!\/)/i.test(distHtml);
      assert(!distBadSlash, 'dist/index.html has zero leading-slash asset paths');
      assert(distHtml.includes('./assets/'), 'dist/index.html references relative ./assets/');
    }

    for (const distPub of ['dist/logo.png', 'dist/favicon.svg']) {
      const full = path.join(ROOT_DIR, distPub);
      const ok = fs.existsSync(full) && fs.statSync(full).size > 0;
      assert(ok, `${distPub} exists and is non-empty`);
    }

    // Selective Liquid Glass check on non-glass sections
    for (const nonGlassRel of [
      'src/components/sections/PortfolioSection.tsx',
      'src/components/sections/ProcessSection.tsx',
    ]) {
      if (existsRel(nonGlassRel)) {
        const text = readText(nonGlassRel);
        assert(
          !text.includes('LiquidGlassCard'),
          `${nonGlassRel} does not overuse LiquidGlassCard`,
        );
      }
    }
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let relPath = decodeURIComponent(reqUrl.pathname);
      if (relPath === '/') relPath = '/index.html';
      const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
      const fullPath = path.join(rootDir, safePath);

      if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }

      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = http.createServer();
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
    srv.on('error', reject);
  });
}

async function waitForCdpTarget(cdpPort, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const pageTarget = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (pageTarget) return pageTarget.webSocketDebuggerUrl;
      }
    } catch {
      // retry until Chrome debugger responds
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Timed out waiting for Chrome DevTools target');
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id !== undefined) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) entry.reject(new Error(msg.error.message || JSON.stringify(msg.error)));
          else entry.resolve(msg.result);
        }
      } else if (msg.method) {
        const handlers = this.listeners.get(msg.method);
        if (handlers) {
          for (const h of handlers) h(msg.params);
        }
      }
    });
  }

  on(method, handler) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(handler);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        res.exceptionDetails.exception?.description ||
          res.exceptionDetails.text ||
          'Runtime.evaluate failed',
      );
    }
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function runBrowserChecks() {
  console.log('\n=== 2. Live Browser & Responsive E2E Checks ===');

  if (!fs.existsSync(CHROME_PATH)) {
    assert(false, 'Headless Chrome binary available', CHROME_PATH);
    return;
  }
  if (!existsRel('dist/index.html')) {
    assert(false, 'dist/index.html present for browser testing');
    return;
  }

  const { server, port: httpPort } = await startStaticServer(DIST_DIR);
  const cdpPort = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pocket-qa-chrome-'));

  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--window-size=1440,900',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );

  let client;
  try {
    const wsUrl = await waitForCdpTarget(cdpPort);
    client = new CdpClient(wsUrl);
    await client.ready;

    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Network.enable');
    try {
      await client.send('Browser.grantPermissions', {
        permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'],
        origin: `http://127.0.0.1:${httpPort}`,
      });
    } catch {
      // Optional in some Chrome builds; clipboard fallback still works
    }

    const consoleErrors = [];
    const pageErrors = [];
    const http404s = [];
    const localLoadFailures = [];
    const reqUrls = new Map();

    client.on('Network.requestWillBeSent', (params) => {
      reqUrls.set(params.requestId, params.request?.url || '');
    });
    client.on('Network.responseReceived', (params) => {
      const status = params.response?.status;
      const url = params.response?.url || '';
      if (status === 404) {
        http404s.push(url);
      } else if (status >= 400 && url.startsWith(`http://127.0.0.1:${httpPort}`)) {
        localLoadFailures.push(`${status} ${url}`);
      }
    });
    client.on('Network.loadingFailed', (params) => {
      const url = reqUrls.get(params.requestId) || '';
      if (url.startsWith(`http://127.0.0.1:${httpPort}`)) {
        localLoadFailures.push(`${params.errorText} ${url}`);
      }
    });
    client.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const text = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        consoleErrors.push(text);
      }
    });
    client.on('Runtime.exceptionThrown', (params) => {
      const desc =
        params.exceptionDetails?.exception?.description ||
        params.exceptionDetails?.text ||
        'Uncaught exception';
      pageErrors.push(desc);
    });

    // Desktop 1440x900
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const targetUrl = `http://127.0.0.1:${httpPort}/index.html`;
    await client.send('Page.navigate', { url: targetUrl });
    await sleep(1600);

    await client.eval(`document.fonts ? document.fonts.ready.then(() => true) : true`);

    // Scroll through page and await lazy-loaded images before auditing
    await client.eval(`(async () => {
      const step = 600;
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 90));
      }
      const imgs = [...document.querySelectorAll('img')];
      for (const img of imgs) {
        img.scrollIntoView({ block: 'center' });
        if (!img.complete) {
          await new Promise((resolve) => {
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            setTimeout(done, 4000);
          });
        }
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 250));
      return true;
    })()`);

    const desktopAudit = await client.eval(`(() => {
      const imgs = [...document.querySelectorAll('img')].map((img) => ({
        src: img.getAttribute('src'),
        alt: img.alt,
        complete: img.complete,
        naturalWidth: img.naturalWidth,
      }));
      const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0);
      const landmarks = {
        nav: Boolean(document.querySelector('nav')),
        hero: Boolean(document.querySelector('#top')),
        services: Boolean(document.querySelector('#dich-vu')),
        portfolio: Boolean(document.querySelector('#du-an')),
        dji: Boolean(document.querySelector('#dji-pocket')),
        process: Boolean(document.querySelector('#quy-trinh')),
        footer: Boolean(document.querySelector('footer')),
      };
      return {
        lang: document.documentElement.lang,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        imgCount: imgs.length,
        brokenImgs,
        landmarks,
        bodyTextLength: document.body.innerText.trim().length,
      };
    })()`);

    assert(desktopAudit.lang === 'vi', 'Desktop DOM has <html lang="vi">');
    assert(
      desktopAudit.scrollWidth <= desktopAudit.innerWidth,
      'Desktop (1440x900) has no horizontal overflow',
      `scrollWidth=${desktopAudit.scrollWidth}, innerWidth=${desktopAudit.innerWidth}`,
    );
    assert(
      desktopAudit.imgCount > 0 && desktopAudit.brokenImgs.length === 0,
      'Desktop all <img> elements loaded (naturalWidth > 0)',
      `total=${desktopAudit.imgCount}, broken=${JSON.stringify(desktopAudit.brokenImgs)}`,
    );
    for (const [key, present] of Object.entries(desktopAudit.landmarks)) {
      assert(present, `Section landmark rendered: ${key}`);
    }

    // Interactive Flow 1: Hero Slide Switchers (01..04)
    const slideFlow = await client.eval(`(async () => {
      const tabs = [...document.querySelectorAll('#top [role="tab"]')];
      if (tabs.length !== 4) return { ok: false, reason: 'expected 4 hero tabs, got ' + tabs.length };
      const headlines = [];
      for (const tab of tabs) {
        tab.click();
        await new Promise((r) => setTimeout(r, 120));
        const h1 = document.querySelector('#top h1')?.innerText?.trim() || '';
        headlines.push({ selected: tab.getAttribute('aria-selected'), h1 });
      }
      tabs[0].click();
      await new Promise((r) => setTimeout(r, 80));
      const uniqueHeadlines = new Set(headlines.map((h) => h.h1)).size;
      const allSelected = headlines.every((h) => h.selected === 'true');
      return { ok: uniqueHeadlines === 4 && allSelected, uniqueHeadlines, headlines };
    })()`);
    assert(
      slideFlow.ok,
      'Hero slide switchers (01–04) update active tab & headline',
      slideFlow.reason || `uniqueHeadlines=${slideFlow.uniqueHeadlines}`,
    );

    // Interactive Flow 2: Portfolio Filter Pills
    const filterFlow = await client.eval(`(async () => {
      const section = document.querySelector('#du-an');
      if (!section) return { ok: false, reason: 'missing #du-an' };
      const wanted = ['Branding', 'Video/TVC', 'TikTok Viral', 'Website', 'Tất cả'];
      const buttons = [...section.querySelectorAll('button')];
      const counts = {};
      for (const label of wanted) {
        const btn = buttons.find(
          (b) => (b.textContent || '').trim().toLowerCase() === label.toLowerCase(),
        );
        if (!btn) return { ok: false, reason: 'missing filter button ' + label };
        btn.click();
        await new Promise((r) => setTimeout(r, 120));
        const pressed = btn.getAttribute('aria-pressed');
        const cardCount = section.querySelectorAll('article').length;
        counts[label] = { pressed, cardCount };
      }
      const filteredCorrectly =
        counts['Branding'].pressed === 'true' &&
        counts['Branding'].cardCount >= 1 &&
        counts['Tất cả'].cardCount >= counts['Branding'].cardCount;
      return { ok: filteredCorrectly, counts };
    })()`);
    assert(
      filterFlow.ok,
      'Portfolio filter pills filter Case Studies cleanly',
      filterFlow.reason || JSON.stringify(filterFlow.counts),
    );

    // Interactive Flow 3: Case Study / #POCKETREELS PreviewModal
    const previewFlow = await client.eval(`(async () => {
      const section = document.querySelector('#du-an');
      const trigger = [...section.querySelectorAll('button')].find((b) =>
        /Xem|Preview|Cold Brew|Atelier/i.test(b.innerText),
      );
      if (!trigger) return { ok: false, reason: 'no preview trigger found in #du-an' };
      trigger.click();
      await new Promise((r) => setTimeout(r, 180));
      const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      const opened = Boolean(dialog);
      const title = dialog?.querySelector('h2, h3')?.innerText?.trim() || '';
      if (dialog) {
        const closeBtn = [...dialog.querySelectorAll('button')].find((b) =>
          /Đóng/i.test(b.getAttribute('aria-label') || b.innerText),
        );
        if (closeBtn) closeBtn.click();
        else window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        await new Promise((r) => setTimeout(r, 150));
      }
      const closed = !document.querySelector('[role="dialog"][aria-modal="true"]');
      return { ok: opened && closed && title.length > 0, opened, closed, title };
    })()`);
    assert(
      previewFlow.ok,
      'Clicking Portfolio / #POCKETREELS item opens & closes PreviewModal (role="dialog")',
      previewFlow.reason || `title=${previewFlow.title}`,
    );

    // Interactive Flow 4a: Navbar "Nhận tư vấn" -> ContactModal
    const navConsultFlow = await client.eval(`(async () => {
      const btn = [...document.querySelectorAll('header button')].find((b) =>
        b.innerText.includes('Nhận tư vấn'),
      );
      if (!btn) return { ok: false, reason: 'missing Nhận tư vấn button in header' };
      btn.click();
      await new Promise((r) => setTimeout(r, 180));
      const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      const text = dialog?.innerText || '';
      const hasPrefill = Boolean(dialog?.querySelector('textarea')?.value?.length > 10);
      if (dialog) {
        const closeBtn = [...dialog.querySelectorAll('button')].find((b) =>
          /Đóng/i.test(b.getAttribute('aria-label') || b.innerText),
        );
        closeBtn?.click();
        await new Promise((r) => setTimeout(r, 150));
      }
      const closed = !document.querySelector('[role="dialog"][aria-modal="true"]');
      return { ok: Boolean(dialog) && hasPrefill && closed, hasPrefill, hasZalo: text.includes('Zalo') };
    })()`);
    assert(
      navConsultFlow.ok,
      'Navbar "Nhận tư vấn" opens ContactModal with prefilled brief',
      navConsultFlow.reason || '',
    );

    // Interactive Flow 4b: DJI "Đặt lịch thuê ngay" -> ContactModal
    const djiBookingFlow = await client.eval(`(async () => {
      const djiSection = document.querySelector('#dji-pocket');
      if (!djiSection) return { ok: false, reason: 'missing #dji-pocket' };
      const btn = [...djiSection.querySelectorAll('button')].find((b) =>
        b.innerText.includes('Đặt lịch thuê ngay'),
      );
      if (!btn) return { ok: false, reason: 'missing Đặt lịch thuê ngay button' };
      btn.click();
      await new Promise((r) => setTimeout(r, 180));
      const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      const briefVal = dialog?.querySelector('textarea')?.value || '';
      const hasDjiBrief = /DJI|Pocket/i.test(briefVal);
      if (dialog) {
        const closeBtn = [...dialog.querySelectorAll('button')].find((b) =>
          /Đóng/i.test(b.getAttribute('aria-label') || b.innerText),
        );
        closeBtn?.click();
        await new Promise((r) => setTimeout(r, 150));
      }
      const closed = !document.querySelector('[role="dialog"][aria-modal="true"]');
      return { ok: Boolean(dialog) && hasDjiBrief && closed, briefPreview: briefVal.slice(0, 60) };
    })()`);
    assert(
      djiBookingFlow.ok,
      'DJI "Đặt lịch thuê ngay" opens ContactModal with DJI brief prefilled',
      djiBookingFlow.reason || djiBookingFlow.briefPreview,
    );

    // Interactive Flow 5: CTA Quick-Request Builder brief copy / toast
    const ctaFormFlow = await client.eval(`(async () => {
      const container = document.querySelector('#lien-he');
      if (!container) return { ok: false, reason: 'missing #lien-he CTA section' };
      const nameInput = container.querySelector('#cta-brand-name');
      const serviceSelect = container.querySelector('#cta-service-select');
      const noteInput = container.querySelector('#cta-note');
      if (!nameInput || !serviceSelect || !noteInput) {
        return { ok: false, reason: 'missing CTA quick-request inputs (#cta-brand-name/#cta-service-select/#cta-note)' };
      }
      const inputSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      inputSetter.call(nameInput, 'Minh Anh Test');
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));

      const textareaSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
      textareaSetter.call(noteInput, 'Cần quay chuỗi TikTok tháng tới');
      noteInput.dispatchEvent(new Event('input', { bubbles: true }));

      const copyBtn = [...container.querySelectorAll('button')].find((b) =>
        /Sao chép yêu cầu|Sao chép|Copy/i.test(b.textContent || ''),
      );
      if (!copyBtn) return { ok: false, reason: 'missing brief copy button in #lien-he' };
      copyBtn.click();
      await new Promise((r) => setTimeout(r, 250));
      const statusEl = container.querySelector('[role="status"]');
      const statusText = (statusEl?.textContent || '').trim();
      const toastVisible = /Đã sao chép|Đã copy|Đã mở Zalo/i.test(statusText);
      return { ok: toastVisible, toastVisible, statusText };
    })()`);
    assert(
      ctaFormFlow.ok,
      'CTA quick-request builder handles brief copy and displays toast confirmation',
      ctaFormFlow.reason || ctaFormFlow.statusText || '',
    );

    // Regression Check: prefers-reduced-transparency solid surface fallback on ALL .lg-rim-shell elements (including GlassButton)
    await client.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
    });
    await sleep(150);
    const reducedTransparencyAudit = await client.eval(`(() => {
      const shells = [...document.querySelectorAll('.lg-rim-shell')].map((el) => {
        const cs = getComputedStyle(el);
        return {
          tag: el.tagName,
          disabledAttr: el.getAttribute('data-glass-disabled'),
          bg: cs.backgroundColor,
          backdropFilter: cs.backdropFilter,
        };
      });
      const failing = shells.filter(
        (s) =>
          s.disabledAttr !== 'true' ||
          s.bg !== 'rgba(18, 18, 22, 0.94)' ||
          (s.backdropFilter && s.backdropFilter !== 'none'),
      );
      return { total: shells.length, failing };
    })()`);
    await client.send('Emulation.setEmulatedMedia', { features: [] });
    assert(
      reducedTransparencyAudit.total >= 6 && reducedTransparencyAudit.failing.length === 0,
      'prefers-reduced-transparency enforces solid --lg-glass-thick fallback on all .lg-rim-shell elements (including GlassButton)',
      reducedTransparencyAudit.failing.length
        ? JSON.stringify(reducedTransparencyAudit.failing)
        : `total=${reducedTransparencyAudit.total}`,
    );

    // Mobile 375x812
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await client.send('Page.navigate', { url: targetUrl });
    await sleep(1400);

    await client.eval(`(async () => {
      const step = 500;
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 70));
      }
      const imgs = [...document.querySelectorAll('img')];
      for (const img of imgs) {
        img.scrollIntoView({ block: 'center' });
        if (!img.complete) {
          await new Promise((resolve) => {
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            setTimeout(done, 4000);
          });
        }
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 200));
      return true;
    })()`);

    const mobileAudit = await client.eval(`(async () => {
      const brokenImgs = [...document.querySelectorAll('img')].filter(
        (img) => !img.complete || img.naturalWidth === 0,
      ).length;
      const toggle = document.querySelector('button[aria-controls="mobile-nav-drawer"]');
      let drawerToggled = false;
      if (toggle) {
        toggle.click();
        await new Promise((r) => setTimeout(r, 120));
        const opened = Boolean(document.querySelector('#mobile-nav-drawer'));
        toggle.click();
        await new Promise((r) => setTimeout(r, 100));
        const closed = !document.querySelector('#mobile-nav-drawer');
        drawerToggled = opened && closed;
      }
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        brokenImgs,
        drawerToggled,
      };
    })()`);

    assert(
      mobileAudit.scrollWidth <= mobileAudit.innerWidth,
      'Mobile (375x812) has no horizontal overflow',
      `scrollWidth=${mobileAudit.scrollWidth}, innerWidth=${mobileAudit.innerWidth}`,
    );
    assert(mobileAudit.brokenImgs === 0, 'Mobile all <img> elements loaded (naturalWidth > 0)');
    assert(mobileAudit.drawerToggled, 'Mobile nav drawer opens and closes cleanly');

    assert(
      consoleErrors.length === 0,
      'Zero browser console errors',
      consoleErrors.join(' | '),
    );
    assert(pageErrors.length === 0, 'Zero uncaught pageerrors', pageErrors.join(' | '));
    assert(http404s.length === 0, 'Zero HTTP 404 network responses', http404s.join(', '));
    assert(
      localLoadFailures.length === 0,
      'Zero local asset load failures',
      localLoadFailures.join(', '),
    );
  } finally {
    if (client) {
      try {
        await client.send('Browser.close');
      } catch {
        // Ignore if already closed
      }
      client.close();
    }
    chrome.kill('SIGKILL');
    server.close();
    await sleep(250);
    try {
      fs.rmSync(userDataDir, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 150,
      });
    } catch {
      // Non-fatal on Windows if Crashpad holds a transient handle
    }
  }
}

async function main() {
  runStaticChecks();
  if (!STATIC_ONLY) {
    await runBrowserChecks();
  }

  const passed = results.filter((r) => r.passed).length;
  const failed = results.filter((r) => !r.passed).length;
  console.log(`\nSummary: ${passed} passed, ${failed} failed (total ${results.length})`);
  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Acceptance runner crashed:', err);
  process.exitCode = 1;
});
