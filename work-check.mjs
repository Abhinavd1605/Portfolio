import { chromium } from "playwright-core";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  p.setDefaultTimeout(5500);
  p.on("pageerror", (e) => console.log(e));
  p.on("console", (m) => console.log(m.text().slice(0, 160)));
  await p.goto("http://127.0.0.1:5190/#island-4");
  async function snap(n) {
    await p.waitForTimeout(530);
    await p.screenshot({ path: "previews/" + n + ".jpg", quality: 90 });
  }
  await p.waitForTimeout(1150);
  await p.locator(".workTrigger").click();
  await snap("shelf");
  await p.locator(".shelf .projectList a").first().click();
  await snap("project");
  await p.locator(".back").click();
  await p.waitForURL("**/#island-4");
  await p.locator(".workTrigger").click();
  await p.locator(".allWork").click();
  await snap("catalog");
  await p.setViewportSize({ width: 375, height: 812 });
  await p.locator(".catalog a").nth(2).click();
  await snap("casephone");
  await p.getByText("Design X-Ray").click();
  await snap("xphone");
  await p.locator(".readNotes").click();
  await snap("storyphone");
} finally {
  await b.close();
}
