const { chromium } = require("playwright");
const file = process.argv[2];
(async () => {
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required", "--use-gl=swiftshader"] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  page.on("pageerror", e => errors.push("PAGEERROR " + e.message.slice(0, 200)));
  await page.addInitScript(() => { try { localStorage.setItem("emberwatch:testMode", "1"); } catch {} });
  await page.goto("file://" + file + "#test", { waitUntil: "load" });
  await page.waitForTimeout(4000);
  const info = await page.evaluate(() => {
    const g = window.__emberwatchGame;
    if (!g) return { noGame: true };
    return {
      hour: g.cycle.hour, speed: g.cycle.speed, paused: g.cycle.paused,
      bag: g.resources.bag, coins: g.kingdom.balance,
      keys: Object.keys(g.kx || {}).slice(0, 40),
    };
  });
  console.log(JSON.stringify(info));
  const h1 = await page.evaluate(() => window.__emberwatchGame.cycle.hour);
  await page.waitForTimeout(5000);
  const h2 = await page.evaluate(() => window.__emberwatchGame.cycle.hour);
  console.log("hour delta over 5s:", ((h2 - h1 + 24) % 24).toFixed(4), "expected", (24 * 5 / 720).toFixed(4));
  await page.screenshot({ path: "/home/user/qa/shot-start.png" });
  console.log("errors:", JSON.stringify(errors.slice(0, 5)));
  await browser.close();
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
