const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  page.on("pageerror", e => errors.push("PAGEERROR " + e.message.slice(0, 200)));
  await page.addInitScript(() => { try { localStorage.setItem("emberwatch:testMode", "1"); } catch {} });
  await page.goto("file:///home/user/sandbox/dist/index.html#test", { waitUntil: "load" });
  await page.waitForTimeout(3000);
  const r = await page.evaluate(() => {
    const g = window.__emberwatchGame;
    const id = "inner_e";

    const before = !!document.querySelector(".sf-slot.smith");
    if(!g.buildings.atSite(id)) g.buildings.build(id, "workshop", () => true); const built = true;
    const b = g.buildings.atSite(id);
    if (b) b.progress = 1;
    g.inspectSite(id);
    const bs = document.getElementById("bs");
    return { before, built: !!built, hasBuilding: !!b, shopOpen: bs ? bs.classList.contains("on") : "no-el", smithSlotNow: !!document.querySelector(".sf-slot.smith") };
  });
  console.log(JSON.stringify(r));
  await page.waitForTimeout(800);
  await page.screenshot({ path: "/home/user/qa/shop.png" });
  console.log("errors:", JSON.stringify(errors.slice(0, 5)));
  await browser.close();
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
