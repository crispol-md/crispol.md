import * as T from "three";
import { MAX_CARRY_FLOOR } from "@/data/configurator";
import { elevation, lobby, pitch, residence, roof } from "./residence";
import { orbit } from "./orbit";
import { stage } from "./stage";

export function delivery(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  marker: HTMLElement,
  select: (level: number) => void,
) {
  const view = stage(canvas, context);
  const { scene, camera, renderer } = view;
  const house = residence();
  const key = new T.DirectionalLight(0xffedd7, 2.1);
  key.position.set(-24, 62, 32);
  key.target.position.set(0, 28, 0);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {
    left: -12,
    right: 12,
    top: 30,
    bottom: -30,
    near: 5,
    far: 105,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(1024, 2048);
  key.shadow.normalBias = 0.026;
  key.shadow.bias = -0.00014;
  key.shadow.radius = 3;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const ground = new T.Mesh(
    new T.PlaneGeometry(120, 120),
    new T.ShadowMaterial({ opacity: 0.18 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.44;
  ground.receiveShadow = true;
  scene.add(
    house.model,
    ground,
    key,
    key.target,
    new T.HemisphereLight(0xfff9f2, 0xffe9d3, 1.67),
  );
  const bounce = new T.DirectionalLight(0xe6eefc, 0.96);
  bounce.position.set(8, 12, -16);
  scene.add(bounce);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const pin = new T.Vector3();
  let floor = 0,
    current = 0,
    speed = 0;
  function focus(level: number) {
    floor = level;
    house.light(level);
    view.invalidate();
  }
  const pick = (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    const ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        (2 * (event.clientX - rect.left)) / rect.width - 1,
        1 - (2 * (event.clientY - rect.top)) / rect.height,
      ),
      camera,
    );
    const hit = ray.ray.intersectBox(
      new T.Box3(
        new T.Vector3(-6.25, 0, -4.3),
        new T.Vector3(6.25, roof, 4.45),
      ),
      new T.Vector3(),
    );
    if (hit && hit.y < roof)
      select(Math.max(0, Math.floor((hit.y - lobby) / pitch) + 1));
  };
  const controls = orbit(canvas, view.invalidate, pick);
  reduce.addEventListener("change", view.invalidate);
  view.start((dt) => {
    // Exact critically damped spring. Retarget from the current position and velocity.
    const delta = current - floor;
    const k = 13,
      decay = Math.exp(-k * dt),
      impulse = speed + k * delta;
    current = floor + (delta + impulse * dt) * decay;
    speed = (speed - impulse * k * dt) * decay;
    const moving =
      !reduce.matches &&
      (Math.abs(current - floor) > 0.003 || Math.abs(speed) > 0.035);
    if (!moving) {
      current = floor;
      speed = 0;
    }
    const t = current / MAX_CARRY_FLOOR;
    const span = Math.max(18.4 / camera.aspect, 16.5);
    const distance =
      span / (2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)));
    const centre = T.MathUtils.clamp(
      lobby + (current - 0.5) * pitch,
      span * 0.36,
      roof + 4.5 - span * 0.39,
    );
    const { angle, turning } = controls.advance(dt, reduce.matches);
    const azimuth = angle + 0.39 - 0.21 * Math.sin(Math.PI * t);
    const sin = Math.sin(azimuth),
      cos = Math.cos(azimuth);
    const look = new T.Vector3(1.75 * sin, centre, 1.75 * cos);
    camera.position.setFromSphericalCoords(
      distance,
      Math.PI / 2 - (0.135 + t * 0.22),
      azimuth,
    );
    camera.position.add(look);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    if (!renderer.shadowMap.needsUpdate) house.cull(camera);
    const near = Math.min(6 / Math.abs(sin), 4.3 / Math.abs(cos));
    pin.set(near * sin, elevation(floor), near * cos).project(camera);
    marker.style.top = T.MathUtils.clamp((1 - pin.y) * 50, 7, 93) + "%";
    marker.style.opacity = Math.abs(pin.y) > 0.97 ? "0" : "1";
    canvas.dataset.scene = moving || turning ? "moving" : "ready";
    return moving || turning;
  });
  return {
    focus,
    reset: controls.reset,
    dispose() {
      controls.dispose();
      reduce.removeEventListener("change", view.invalidate);
      key.shadow.dispose();
      ground.material.dispose();
      ground.geometry.dispose();
      house.dispose();
      view.dispose();
    },
  };
}
