import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
mkdirSync("previews", { recursive: true });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  p.setDefaultTimeout(8000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.route("http://localhost:5173/**", (route) => {
    const url = new URL(route.request().url());
    return route.fulfill({
      path: "dist" + (url.pathname === "/" ? "/index.html" : url.pathname),
    });
  });
  await p.goto("http://localhost:5173");
  await p.locator(".survey").click();
  await p.waitForTimeout(2500);
  await p.screenshot({ path: "previews/map.jpg" });
  if ((await p.locator(".pin:visible").count()) !== 6)
    throw Error("Missing stops");
  await p.locator('[data-site="4"]').click();
  await p.waitForSelector("h1:text('Kancheepuram')");
  await p.keyboard.press("Home");
  await p.locator(".brand").click();
  await p.waitForSelector("h1:text('Kanigiri')");
  await p.locator(".survey").click();
  await p.locator(".survey").click();
  for (let i = 0; i < 6; i++) {
    if (i) await p.keyboard.press("ArrowRight");
    await p.waitForTimeout(2350);
    console.log(await p.locator("h1").innerText());
    await p.screenshot({ path: "previews/island" + i + ".jpg", quality: 90 });
    await p.locator(".caption a").click();
    await p.locator(".reader article").waitFor();
    await p.locator(".back").click();
    await p.locator(".caption").waitFor();
  }
  await p.locator(".chapters").click();
  await p.locator("input[type=search]").fill("CrewMind");
  await p.locator(".atlas a").first().click();
  await p.getByText(/Expand layers/).click();
  await p.getByRole("button", { name: "03 Architecture" }).click();
  await p.getByText("Design X-Ray").click();
  await p.getByText("Accessibility", { exact: true }).click();
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator(".brand").click();
  await p.waitForTimeout(2400);
  await p.screenshot({ path: "previews/mobile.jpg" });
  await p.keyboard.press("Control+k");
  if (await p.locator('a[href^="#lab"]').count())
    throw Error("Lab link remains");
  await p.keyboard.press("Escape");
  await p.evaluate(() => (location.hash = "lab"));
  await p.waitForURL("**/#island-0");
  await p.locator(".caption").waitFor();
  await p.locator(".chapters").click();
  await p.locator(".atlas>button").click();
  await p.locator(".reader").waitFor();
  await p.screenshot({ path: "previews/reader-phone.jpg" });
  await p.setViewportSize({ width: 1280, height: 800 });
  for (let i = 0; i < 6; i++) {
    await p.locator(".trail a").nth(i).click();
    await p.waitForTimeout(650);
    await p.screenshot({ path: "previews/reader-" + i + ".jpg", quality: 92 });
  }
  for (let i = 1; i <= 6; i++) {
    await p.locator(".workTrigger").click();
    await p
      .locator(".shelf .projectList a")
      .nth(i - 1)
      .click();
    await p.waitForSelector('.engine small:text("0' + i + '")');
  }
  await p.locator(".readNotes").click();
  await p.waitForURL("**/#project-06/part0");
  await p.reload();
  await p.locator(".engine h2").waitFor();
  await p.waitForTimeout(400);
  if (
    !(await p
      .locator("#part0")
      .evaluate((el) => el.getBoundingClientRect().top < 200))
  )
    throw Error("Case study section not restored");
  if (errors.length) throw Error(errors.join("\n"));
  console.log("Passed");
} finally {
  await b.close();
}
