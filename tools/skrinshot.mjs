// To'liq sahifa skrinshotlari (Chrome CDP, qo'shimcha paketsiz).
// node tools/skrinshot.mjs <chiqish-papka> <nom>=<url> [<nom>=<url> ...]
// Har URL uchun: <nom>-desktop.jpg (1440) va <nom>-mobil.jpg (390). Chrome profil bo'yicha yopiladi.
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const [outDir, ...pairs] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PROFILE = path.join(os.tmpdir(), `starmix-shot-${process.pid}`);
const PORT = 9300 + (process.pid % 500);

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--no-first-run', '--hide-scrollbars', '--disable-gpu', 'about:blank'], { stdio: 'ignore' });
const kill = () => {
  try { execSync(`powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name='chrome.exe'\\" | Where-Object { $_.CommandLine -like '*${path.basename(PROFILE)}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"`, { stdio: 'ignore' }); } catch { /* bo'sh */ }
  try { chrome.kill(); } catch { /* bo'sh */ }
};
process.on('exit', kill);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function ws() {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); return (await r.json()).webSocketDebuggerUrl; } catch { await sleep(200); }
  }
  throw new Error('Chrome ochilmadi');
}

const sock = new WebSocket(await ws());
await new Promise((r) => sock.addEventListener('open', r, { once: true }));
let seq = 0;
const waiting = new Map();
sock.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } });
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++seq; waiting.set(id, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
  sock.send(JSON.stringify({ id, method, params, sessionId }));
});

for (const pair of pairs) {
  const [name, url] = pair.split(/=(.+)/);
  for (const [tag, width, mobile] of [['desktop', 1440, false], ['mobil', 390, true]]) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    await send('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 844 : 900, deviceScaleFactor: 1, mobile }, sessionId);
    if (mobile) await send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Mobile Safari/537.36' }, sessionId);
    await send('Page.navigate', { url }, sessionId);
    await sleep(mobile ? 9000 : 9000);
    // lazy rasmlar yuklansin: sahifani oxirigacha aylantirib chiqamiz
    await send('Runtime.evaluate', { expression: `(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}scrollTo(0,0);})()`, awaitPromise: true }, sessionId);
    await sleep(2500);
    const { result } = await send('Runtime.evaluate', { expression: 'Math.min(document.documentElement.scrollHeight, 16000)', returnByValue: true }, sessionId);
    const h = result.value;
    await send('Emulation.setDeviceMetricsOverride', { width, height: h, deviceScaleFactor: 1, mobile }, sessionId);
    await sleep(1200);
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 72, captureBeyondViewport: true }, sessionId);
    fs.writeFileSync(path.join(outDir, `${name}-${tag}.jpg`), Buffer.from(shot.data, 'base64'));
    console.log('saqlandi', name, tag, h);
    await send('Target.closeTarget', { targetId });
  }
}
sock.close();
kill();
process.exit(0);
