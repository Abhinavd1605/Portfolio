import { chromium } from "playwright-core";
import fs from "node:fs";
fs.mkdirSync("public/prints", { recursive: true });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1080, height: 1000 } });
  p.on("pageerror", (e) => console.log(e));
  p.on("console", (m) => console.log(m.text().slice(0, 300)));
  await p.goto("http://localhost:5190".replace("localhost", "127.0.0.1"));
  await p.addStyleTag({ content: "header,.vista{display:none!important}" });
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (let i = 0; i < 6; i++) {
    await p.evaluate((i) => (location.hash = "island-" + i), i);
    await p.waitForTimeout(i ? 850 : 1850);
    await p.screenshot({ path: "public/prints/" + i + ".jpg", quality: 94 });
  }
} finally {
  await b.close();
}
