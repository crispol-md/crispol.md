// With a local build running, use Playwright's Chromium to capture the real camera views.
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

async function render() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1320, height: 1080 },
      deviceScaleFactor: 1.6,
      reducedMotion: "reduce",
    });
    await page.goto(
      "http://127.0.0.1:" + (process.argv[2] || 3000) + "/delivery",
    );
    await page.addStyleTag({
      content:
        ".facade-scene{width:540px;height:540px;background:none;border-radius:0}.facade-pin,.orbit-reset{display:none}#lift{overflow:visible}body,html,#lift{background:transparent!important}",
    });
    const canvas = page.locator(".facade-scene canvas[data-scene=ready]");
    await canvas.waitFor();
    const out = "public/media/residence";
    await mkdir(out, { recursive: true });
    for (let i = 0; i <= 16; i++) {
      await page.locator("#lift input[type=text]").fill(String(i));
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      await sharp(await canvas.screenshot({ omitBackground: true }))
        .webp({ quality: 86 })
        .toFile(out + "/" + i + ".webp");
    }
  } finally {
    await browser.close();
  }
}
render().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
