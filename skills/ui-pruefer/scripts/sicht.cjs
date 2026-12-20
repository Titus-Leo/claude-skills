#!/usr/bin/env node
// Sichtprüfung einer gebauten Website: Bilder je Breite, ohne JS, mit reduzierter Bewegung, DOM-Probe.
// Nur lesen: klickt, tippt und sendet nichts. Nur eigene Seiten, lokal oder Testumgebung.
// node sicht.cjs --dir dist --out /tmp/sicht / /leistungen      (eigener Server auf dem Ordner)
// node sicht.cjs --url http://localhost:4321 --out /tmp/sicht / /kontakt
// --bewegung 1 ergänzt einen Lauf mit JS ohne reduzierte Bewegung (Scroll-Einblendungen, die nur bei reduce aus sind).
const fs = require('fs'), path = require('path'), http = require('http')
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')

const args = process.argv.slice(2), opt = {}, paths = []
for (let i = 0; i < args.length; i++) args[i].startsWith('--') ? (opt[args[i].slice(2)] = args[++i]) : paths.push(args[i])
if (!opt.dir === !opt.url) { console.error('Genau eins von --dir <ordner> oder --url <adresse> angeben.'); process.exit(2) }
const out = opt.out || 'sicht', widths = (opt.breiten || '390,1280').split(',').map(Number)
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.md': 'text/markdown; charset=utf-8', '.mjs': 'text/javascript', '.ico': 'image/x-icon', '.gif': 'image/gif', '.webm': 'video/webm', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json' }

function serve(dir) {
  // Kandidaten decken Astro (ordner/index.html), Flach (seite.html) und Vorrender-Namen (a--b.html) ab.
  const find = (p) => [p, p + '.html', path.join(p, 'index.html'), p.replace(/^\/|\/$/g, '').replace(/\//g, '--') + '.html']
    .map((c) => path.join(dir, c)).find((f) => f.startsWith(dir + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile())
  const srv = http.createServer((req, res) => {
    let f
    try { f = find(decodeURIComponent(new URL(req.url, 'http://x').pathname)) } catch { return res.writeHead(400).end() }
    if (!f) return res.writeHead(404).end()
    res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }).end(fs.readFileSync(f))
  })
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok(srv)))
}

;(async () => {
  const srv = opt.dir ? await serve(path.resolve(opt.dir)) : null
  const base = opt.url || `http://127.0.0.1:${srv.address().port}`
  const probe = fs.readFileSync(path.join(__dirname, 'dom-probe.js'), 'utf8')
  fs.mkdirSync(out, { recursive: true })
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  const bericht = []
  for (const p of paths.length ? paths : ['/']) for (const w of widths) for (const modus of ['js', 'ohne-js', ...(opt.bewegung ? ['js-bewegung'] : [])]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 800 }, reducedMotion: modus === 'js-bewegung' ? 'no-preference' : 'reduce', javaScriptEnabled: modus !== 'ohne-js', serviceWorkers: 'block' })
    const page = await ctx.newPage(), fehler = []
    page.on('console', (m) => m.type() === 'error' && fehler.push(m.text().slice(0, 200)))
    page.on('pageerror', (e) => fehler.push(String(e).slice(0, 200)))
    await page.goto(base + p, { waitUntil: 'networkidle' }).catch((e) => fehler.push(String(e).slice(0, 200)))
    await page.waitForTimeout(400)
    const name = `${p.replace(/\W+/g, '_') || 'start'}-${w}-${modus}`
    await page.screenshot({ path: path.join(out, name + '.png'), fullPage: true }).catch(() => {})
    const befund = await page.evaluate(() => {
      const unsichtbar = [...document.querySelectorAll('body *')].filter((e) => {
        if (!e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false
        if (e.closest('[aria-hidden=true],[hidden],dialog:not([open]),noscript,video,audio,canvas,object')) return false
        let weg = false
        for (let c = e; c && c !== document.body; c = c.parentElement) {
          const s = getComputedStyle(c)
          if (s.display === 'none' || s.visibility === 'hidden') return false
          // Zugeklappt (Höhe 0 mit Beschnitt) zählt mit, z. B. FAQ-Antworten, die ohne JS nie aufgehen
          if (parseFloat(s.opacity) < 0.05 || (s.overflow !== 'visible' && c.getBoundingClientRect().height < 1)) weg = true
        }
        return weg
      }).map((e) => e.textContent.trim().slice(0, 60))
      return { ueberlauf: document.documentElement.scrollWidth - innerWidth, unsichtbar: unsichtbar.slice(0, 8), anzahlUnsichtbar: unsichtbar.length }
    })
    if (modus === 'js') { await page.addScriptTag({ content: probe }).catch(() => {}); befund.probe = await page.evaluate(() => window.unslopProbe && window.unslopProbe()).catch(() => null) }
    bericht.push({ seite: p, breite: w, modus, fehler, ...befund })
    await ctx.close()
  }
  await browser.close(); srv && srv.close()
  fs.writeFileSync(path.join(out, 'bericht.json'), JSON.stringify(bericht, null, 2))
  for (const b of bericht) console.log(`${b.seite} ${b.breite} ${b.modus}: Überlauf ${b.ueberlauf}px, unsichtbar in Ruhe ${b.anzahlUnsichtbar}, Konsolenfehler ${b.fehler.length}`)
})().catch((e) => { console.error(e); process.exit(1) })
