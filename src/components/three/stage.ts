import * as T from "three";

// Shared by procedural scenes and future GLTFLoader / AnimationMixer viewers.
// A frame may request another frame while a camera or action is moving.
export function stage(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const camera = new T.PerspectiveCamera(21, 1, 1, 180);
  const scene = new T.Scene();
  let raf = 0;
  let drawing = false;
  let last = 0;
  let density = 1,
    slowFrames = 0;
  let step: (seconds: number) => boolean;
  function paint(now: number) {
    raf = 0;
    const elapsed = last ? (now - last) / 1000 : 1 / 60;
    const more = step(Math.min(0.12, elapsed));
    // Preserve full quality at rest. Reduce fragment work only after sustained lag.
    if (last && elapsed > 0.04) slowFrames = Math.min(4, slowFrames + 1);
    else if (last && elapsed < 0.023) slowFrames = Math.max(0, slowFrames - 1);
    const ratio = more && slowFrames >= 3 ? density * 0.72 : density;
    if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
    renderer.render(scene, camera);
    last = more ? now : 0;
    if (more) invalidate();
  }
  function invalidate() {
    if (drawing && !raf) raf = requestAnimationFrame(paint);
  }
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    density = Math.min(
      devicePixelRatio,
      w < 500 ? 1.5 : 2,
      Math.sqrt(1350000 / (w * h)),
    );
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    invalidate();
  });
  const visibility = new IntersectionObserver(([entry]) => {
    drawing = entry.isIntersecting;
    if (drawing) invalidate();
    else {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }
  });
  return {
    renderer,
    camera,
    scene,
    invalidate,
    start(frame: typeof step) {
      step = frame;
      resize.observe(canvas);
      visibility.observe(canvas);
    },
    dispose() {
      drawing = false;
      cancelAnimationFrame(raf);
      resize.disconnect();
      visibility.disconnect();
      renderer.dispose();
    },
  };
}
