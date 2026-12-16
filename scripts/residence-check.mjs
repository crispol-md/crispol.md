// Local regression test. Requires Playwright with a WebGL2-capable Chromium.
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const port = process.argv[2] || "3000";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "crispol-floors-"));
console.log("Screenshots", dir);
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: process.platform === "darwin" ? ["--use-angle=metal"] : [],
});
try {
  for (let mobile of [false, true]) {
    let p = await b.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1360, height: 940 },
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
    });
    let prefix = mobile ? "ro-" : "ru-",
      errors = [];
    p.setDefaultTimeout(8500);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 140));
    });
    await p.addInitScript(() => {
      window.framesGL = [];
      const gl = WebGL2RenderingContext.prototype;
      for (let name of [
        "clear",
        "drawArrays",
        "drawElements",
        "drawElementsInstanced",
        "drawArraysInstanced",
      ]) {
        let method = gl[name];
        gl[name] = function (...a) {
          if (this.canvas.closest(".facade-scene")) {
            if (name === "clear")
              framesGL.push({
                time: Math.round(performance.now()),
                calls: 0,
                triangles: 0,
              });
            else if (framesGL.length) {
              let f = framesGL.at(-1);
              f.calls++;
              f.triangles +=
                ((name.includes("Arrays") ? a[2] : a[1]) / 3) *
                (name.includes("Instanced") ? a.at(-1) : 1);
            }
          }
          return method.apply(this, a);
        };
      }
    });
    await p.goto(
      "http://127.0.0.1:" + port + (mobile ? "/ro" : "") + "/delivery",
    );
    const $ = (s) => p.locator(s).first(),
      wait = (n) => p.waitForTimeout(n);
    let el = $(".facade-scene"),
      input = $("#lift input[type=text]"),
      slider = $("#lift [type=range]"),
      out = $("#lift output");
    const cost = async (n) =>
      assert.equal(Number((await out.innerText()).replace(/\D/g, "")), n);
    const idle = async () => {
      await wait(100);
      await p.waitForSelector("canvas[data-scene=ready]");
      await wait(160);
    };
    await idle();
    const shot = async (name) => {
      await idle();
      await el.screenshot({ path: dir + "/" + prefix + name + ".png" });
    };
    await shot(0);
    await cost(0);
    console.log(
      prefix,
      "initial",
      await p.evaluate(() => {
        let c = document.querySelector("canvas"),
          gl = c.getContext("webgl2");
        return [
          gl.getParameter(
            gl.getExtension("WEBGL_debug_renderer_info")
              ?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER,
          ),
          c.width,
          c.height,
          framesGL,
        ];
      }),
    );
    await p.evaluate(() => (framesGL.length = 0));
    await wait(1100);
    assert.equal(
      await p.evaluate(() => framesGL.length),
      0,
      "unexpected idle WebGL frames",
    );
    await input.fill("16");
    await cost(800);
    await shot(16);
    console.log(
      "flight",
      await p.evaluate(() => {
        const n = framesGL.length;
        return {
          frames: n,
          elapsed: framesGL[n - 1]?.time - framesGL[0]?.time,
          mid: framesGL[Math.floor(n / 2)],
          peak: Math.max(...framesGL.map((x) => x.triangles)),
        };
      }),
    );

    await slider.focus();
    await slider.press("Home");
    await cost(0);
    for (let i = 1; i <= 16; i++) {
      await slider.press("ArrowRight");
      await cost(i * 50);
      await shot(i);
    }
    await idle();
    for (let [key, extra] of [
      ["sofa", 200],
      ["bed", 200],
      ["lift", 300],
      ["none", 0],
    ]) {
      await $("#lift select").selectOption(key);
      await cost(800 + extra);
    }
    await $(".step-floor button:first-child").click();
    await cost(750);
    await $(".step-floor button:last-child").click();
    await cost(800);
    await input.press("ArrowDown");
    await cost(750);
    for (let x of [0, 14, 1, 11, 16, 3, 8]) {
      await input.fill(String(x));
      await cost(x * 50);
    }
    await idle();
    await el.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await wait(250);
    const box = await el.boundingBox();
    if (mobile) {
      const c = await p.context().newCDPSession(p);
      const swipe = async (dx, dy) => {
        let x = box.x + box.width * 0.69,
          y = box.y + box.height * 0.63;
        for (let i = 0; i <= 10; i++) {
          await c.send("Input.dispatchTouchEvent", {
            type: i ? "touchMove" : "touchStart",
            touchPoints: [{ x: x + (dx * i) / 10, y: y + (dy * i) / 10 }],
          });
          await wait(34);
        }
        await c.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
        await wait(500);
      };
      await swipe(-135, 0);
      await cost(400);
      await shot("side");
      assert(
        !fs
          .readFileSync(dir + "/ro-side.png")
          .equals(fs.readFileSync(dir + "/ro-8.png")),
      );
      let before = await p.evaluate(() => scrollY);
      await swipe(0, -140);
      await cost(400);
      let delta = (await p.evaluate(() => scrollY)) - before;
      console.log("touch scroll", delta);
      assert(delta > 60);
    } else {
      for (let i = 1; i <= 4; i++) {
        let x = box.x + box.width * 0.7,
          y = box.y + box.height * 0.32;
        await p.mouse.move(x, y);
        await p.mouse.down();
        await p.mouse.move(x - box.width / 2.9, y, { steps: 7 });
        await p.mouse.up();
        await cost(400);
        await shot("turn" + i);
      }
      assert(
        !fs
          .readFileSync(dir + "/ru-turn2.png")
          .equals(fs.readFileSync(dir + "/ru-8.png")),
      );
      await $(".orbit-reset").click();
      await idle();
      await cost(400);
      await el.click({
        position: { x: box.width * 0.5, y: box.height * 0.34 },
      });
      await idle();
      console.log("picked", await out.innerText());
      assert.notEqual(await input.inputValue(), "8");
    }
    assert.deepEqual(errors, []);
    console.log("PASS", prefix);
    await p.close();
  }
} finally {
  await b.close();
}
