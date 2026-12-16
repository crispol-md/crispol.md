import * as T from "three";
import { MAX_CARRY_FLOOR } from "@/data/configurator";

// Metres. The lobby has a taller ceiling and is never counted as a dwelling.
export const lobby = 4.4;
export const pitch = 3.1;
export const roof = lobby + MAX_CARRY_FLOOR * pitch;
export const elevation = (level: number) =>
  level === 0 ? 2 : lobby + (level - 0.5) * pitch;

const cream = 0xfff1d9,
  stone = 0xe5d4bc,
  sand = 0xb7a38d,
  iron = 0x333839;
const brass = 0xb18a56,
  zinc = 0x45525b,
  oak = 0x584439;
type Part = { matrix: T.Matrix4; color: number; wall: number };

export function residence() {
  const model = new T.Group();
  const cube = new T.BoxGeometry();
  const leaf = new T.IcosahedronGeometry(1, 0);
  const grain = new Uint8Array(128 * 128 * 4);
  for (let i = 0; i < grain.length; i += 4) {
    const intensity = 234 + ((((i * 9973) ^ ((i >> 4) * 3541)) >>> 0) % 22);
    grain.set([intensity, intensity, intensity, 255], i);
  }
  const mineral = new T.DataTexture(grain, 128, 128);
  mineral.magFilter = T.LinearFilter;
  mineral.minFilter = T.LinearMipmapLinearFilter;
  mineral.generateMipmaps = true;
  mineral.needsUpdate = true;
  const limestone = new T.MeshLambertMaterial({ map: mineral });
  // One small shared reflection map. Muntins and curtains sit in front of the glazing.
  const reflection = document.createElement("canvas");
  reflection.width = 64;
  reflection.height = 128;
  const ctx = reflection.getContext("2d")!;
  const sky = ctx.createLinearGradient(16, 0, 48, 128);
  sky.addColorStop(0, "#c9c9c9");
  sky.addColorStop(0.32, "#fff");
  sky.addColorStop(0.62, "#eee");
  sky.addColorStop(0.63, "#cbcbcb");
  sky.addColorStop(1, "#888");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 64, 128);
  const map = new T.CanvasTexture(reflection);
  map.colorSpace = T.SRGBColorSpace;
  const glass = new T.MeshBasicMaterial({ map });
  const windows: { mesh: T.InstancedMesh; panes: Part[] }[] = [];
  const pieces: Part[] = [],
    plants: Part[] = [],
    panes: Part[] = [];
  let seed = 1990;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const part = new T.Object3D();
  // Local coordinates always face outwards. Four bases share geometry and materials.
  let face = 0;
  let splitWalls = false;
  const bases = [0, 1, 2, 3].map((i) =>
    new T.Matrix4().makeRotationY((i * Math.PI) / 2),
  );
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    turn = 0,
    batch = pieces,
    tilt = 0,
  ) {
    part.position.set(x, y, z);
    part.rotation.set(tilt, 0, turn);
    part.scale.set(w, h, d);
    part.updateMatrix();
    if (face) part.matrix.premultiply(bases[face]);
    batch.push({
      matrix: part.matrix.clone(),
      color,
      wall: splitWalls ? face : -1,
    });
  }

  function batch(
    group: T.Group,
    parts: Part[],
    shape: T.BufferGeometry,
    material: T.Material,
  ) {
    const mesh = new T.InstancedMesh(shape, material, parts.length);
    parts.forEach(({ matrix, color }, i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, new T.Color(color));
    });
    mesh.castShadow = mesh.receiveShadow = material !== glass;
    group.add(mesh);
    return mesh;
  }
  const levels: { group: T.Group; bounds: T.Box3; walls: T.InstancedMesh[] }[] =
    [];
  const projection = new T.Matrix4(),
    frustum = new T.Frustum();
  // The shadow map sees every floor once. Subsequent frames only need
  // the storeys inside the camera and façades not hidden by the core.
  function cull(camera: T.PerspectiveCamera) {
    frustum.setFromProjectionMatrix(
      projection.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    );
    const { x, z } = camera.position;
    const visible = [z > -11, x > -12, z < 11, x < 12];
    for (const { group, bounds, walls } of levels) {
      group.visible = frustum.intersectsBox(bounds);
      walls.forEach((mesh, i) => (mesh.visible = visible[i]));
    }
  }
  function finish(name: string) {
    const group = new T.Group();
    group.name = name;
    if (splitWalls) {
      batch(
        group,
        pieces.filter((p) => p.wall === -1),
        cube,
        limestone,
      );
      const walls = bases.map((_, i) =>
        batch(
          group,
          pieces.filter((p) => p.wall === i),
          cube,
          limestone,
        ),
      );
      const y = elevation(levels.length + 1);
      levels.push({
        group,
        walls,
        bounds: new T.Box3(
          new T.Vector3(-7.4, y - 2, -5.6),
          new T.Vector3(7.4, y + 1.7, 5.6),
        ),
      });
      splitWalls = false;
    } else batch(group, pieces, cube, limestone);
    pieces.length = 0;
    if (plants.length) {
      batch(group, plants, leaf, limestone);
      plants.length = 0;
    }
    if (panes.length)
      windows.push({
        mesh: batch(group, panes, cube, glass),
        panes: panes.splice(0),
      });
    model.add(group);
  }
  function planter(x: number, y: number, z: number, size: number) {
    box(x, y, z, size, 0.22, 0.38, 0x875040);
    box(x, y + 0.1, z, size + 0.06, 0.06, 0.43, 0xbb7655);
    for (let j = 0; j < 25; j++) {
      const flower = j > 16;
      const r = flower ? 0.089 : 0.12;
      box(
        x + (random() - 0.5) * size,
        y + 0.16 + random() * 0.19 + (flower ? 0.09 : 0),
        z + random() * 0.22,
        r,
        r * (0.65 + random()),
        r,
        flower
          ? random() > 0.5
            ? 0xe25741
            : 0xffbaa0
          : random() > 0.5
            ? 0x52643e
            : 0x344933,
        random() * 3,
        plants,
      );
    }
  }
  function balcony(
    x: number,
    y: number,
    z: number,
    width: number,
    depth: number,
  ) {
    const edge = z + depth;
    box(x, y + 0.12, z + depth / 2, width + 0.24, 0.18, depth + 0.18, cream);
    box(x, y + 0.01, z + depth / 2, width, 0.09, depth, sand);
    for (const dy of [0.32, 0.96, 1.13]) {
      box(x, y + dy, edge, width, 0.045, 0.05, iron);
      for (const sign of [-1, 1])
        box(
          x + (sign * width) / 2,
          y + dy,
          z + depth / 2,
          0.05,
          0.05,
          depth,
          iron,
        );
    }
    const n = Math.round(width / 0.22);
    for (let i = 0; i <= n; i++) {
      const px = x + width * (i / n - 0.5);
      box(px, y + 0.66, edge, 0.033, 0.95, 0.04, iron);
      if (i % 2 === 0) box(px, y + 1.04, edge, 0.084, 0.09, 0.07, brass);
      if (i % 2 === 1 && i < n)
        for (const sign of [-1, 1]) {
          box(
            px + sign * 0.103,
            y + 0.81,
            edge,
            0.026,
            0.36,
            0.033,
            iron,
            -sign * 0.6,
          );
          box(
            px + sign * 0.103,
            y + 0.49,
            edge,
            0.026,
            0.36,
            0.033,
            iron,
            sign * 0.6,
          );
        }
    }
    for (const sign of [-1, 1]) {
      for (let i = 0.16; i < depth; i += 0.2)
        box(x + (sign * width) / 2, y + 0.66, z + i, 0.04, 0.91, 0.04, iron);
      box(
        x + sign * (width / 2 - 0.27),
        y - 0.13,
        z + depth * 0.31,
        0.18,
        0.3,
        depth * 0.64,
        stone,
      );
    }
  }
  function casement(x: number, y: number, z: number, ornate: boolean) {
    const tint = [0x60707a, 0x829296, 0x6d808c, 0x455560][
      Math.floor(random() * 4)
    ];
    box(x, y + 1.46, z, 1.78, 2.58, 0.16, sand);
    box(x, y + 1.46, z + 0.08, 1.6, 2.44, 0.11, iron);
    box(x, y + 1.46, z + 0.145, 1.44, 2.28, 0.035, tint, 0, panes);
    for (const s of [-1, 1]) {
      box(x + s * 0.874, y + 1.5, z + 0.16, 0.15, 2.55, 0.36, cream);
      box(x + s * 0.79, y + 1.48, z + 0.17, 0.034, 2.43, 0.28, sand);
      const curtain = 0.09 + random() * 0.25;
      box(
        x + s * (0.72 - curtain / 2),
        y + 1.46,
        z + 0.169,
        curtain,
        2.26,
        0.012,
        0xb6ac99,
      );
      box(x + s * 0.746, y + 1.46, z + 0.18, 0.06, 2.38, 0.07, oak);
    }
    box(x, y + 1.46, z + 0.18, 0.06, 2.32, 0.07, iron);
    box(x, y + 2.02, z + 0.183, 1.51, 0.06, 0.08, iron);
    box(x, y + 2.78, z + 0.18, 2.03, 0.13, 0.5, cream);
    box(x, y + 0.23, z + 0.2, 1.92, 0.12, 0.49, stone);
    if (ornate) {
      box(x, y + 2.9, z + 0.18, 2.2, 0.1, 0.44, cream);
      box(x, y + 2.73, z + 0.33, 0.26, 0.35, 0.17, stone);
    }
  }
  // Plinth, rusticated masonry, stepped portal, fanlight and entrance lamps.
  box(0, -0.23, 0, 16, 0.4, 12.8, sand);
  box(0, -0.065, 0, 15.9, 0.12, 12.7, stone);
  box(0, 2.15, 0, 12, 4.3, 8, sand);
  for (let i = 0; i < 9; i++)
    box(0, 0.24 + i * 0.475, 0, 12.2, 0.45, 8.2, i === 0 ? sand : stone);
  for (let i = 0; i < 3; i++)
    box(0, 0.06 + i * 0.12, 4.65, 4.55 - i * 0.28, 0.12, 1.5 - i * 0.38, cream);
  for (let i = 0; i < 3; i++)
    box(
      0,
      2,
      4.18 + i * 0.12,
      4.5 - i * 0.5,
      4.24 - i * 0.22,
      0.32,
      [cream, sand, iron][i],
    );
  box(0, 2, 4.6, 2.92, 3.26, 0.08, 0x775437, 0, panes);
  for (let i = -4; i <= 4; i++)
    box(i * 0.35, 3.19, 4.67, 0.037, 1.05, 0.05, brass);
  for (const x of [-1.45, -0.86, 0, 0.86, 1.45])
    box(x, 1.53, 4.67, 0.09, 2.4, 0.09, oak);
  for (const y of [0.48, 2.72, 3.68]) box(0, y, 4.68, 3, 0.13, 0.12, brass);
  box(0, 2.86, 5.01, 3.54, 0.13, 1.18, iron);
  box(0, 2.88, 5.61, 3.56, 0.05, 0.04, brass);
  for (const s of [-1, 1]) {
    box(0.1 * s, 1.47, 4.78, 0.046, 0.6, 0.09, brass);
    box(s * 1.95, 2.18, 4.56, 0.16, 0.97, 0.18, iron);
    box(s * 1.95, 2.22, 4.67, 0.135, 0.65, 0.1, 0xffd28a, 0, panes);
    casement(s * 4.08, 0.42, 4.1, true);
    planter(s * 4.08, 0.65, 4.46, 2.2);
    const x = s * 5.78;
    box(x, 0.38, 5, 0.84, 0.76, 0.84, zinc);
    box(x, 1.1, 5, 0.14, 1.3, 0.14, oak);
    for (let j = 0; j < 45; j++)
      box(
        x + random() * 0.64 - 0.32,
        1.67 + random() * 1.06,
        5 + random() * 0.6 - 0.3,
        0.41,
        0.55,
        0.42,
        random() > 0.4 ? 0x465136 : 0x68754d,
        random(),
        plants,
      );
  }
  // Canopy suspension and stepped bronze entrance surround.
  for (const sign of [-1, 1]) {
    box(sign * 1.54, 3.24, 5.07, 0.038, 0.036, 1.23, brass, 0, pieces, 0.61);
    box(sign * 2.24, 2.1, 4.34, 0.09, 4.1, 0.14, sand);
  }
  for (face = 1; face < 4; face++) {
    const back = face === 2;
    const z = back ? 4.1 : 6.1;
    for (const x of back ? [-4.6, -2.3, 2.3, 4.6] : [-2.6, 0, 2.6]) {
      casement(x, 0.42, z, true);
      if (x) planter(x, 0.62, z + 0.47, 1.65);
    }
    if (back) {
      box(0, 1.64, z + 0.11, 2.4, 3.28, 0.24, cream);
      box(0, 1.47, z + 0.25, 1.98, 2.94, 0.12, iron);
      box(0, 1.57, z + 0.32, 1.72, 2.52, 0.03, oak, 0, panes);
      box(0, 1.51, z + 0.35, 0.09, 2.84, 0.05, brass);
      box(0, 3.27, z + 0.64, 2.87, 0.14, 1.37, zinc);
    }
  }
  face = 0;
  finish("entrance");

  for (let level = 1; level <= MAX_CARRY_FLOOR; level++) {
    const y = lobby + (level - 1) * pitch;
    const terrace = [1, 5, 10, 14, 16].includes(level);
    const upper = level > 14;
    box(0, y + pitch / 2, 0, 12, pitch, 8, upper ? 0xd1c1ad : stone);
    for (let i = 0; i < 6; i++)
      box(
        0,
        y + ((i + 0.5) * pitch) / 6,
        0,
        12.08,
        pitch / 6 - 0.019,
        8.08,
        upper ? stone : 0xf2e3cd,
      );
    if (terrace) {
      box(0, y - 0.21, 0, 12.44, 0.23, 8.44, sand);
      box(0, y - 0.09, 0, 12.76, 0.17, 8.76, cream);
    }
    for (const s of [-1, 1]) {
      box(s * 5.81, y + 1.52, 0, 0.38, 3.04, 8.37, cream);
      box(s * 3.45, y + 1.55, 4.1, 0.25, 3.1, 0.3, cream);
      for (const dx of [-0.1, 0.1])
        box(s * 3.45 + dx, y + 1.55, 4.26, 0.034, 3.1, 0.04, sand);
      if (level >= 6 && level <= 9) {
        box(s * 1.15, y + 1.55, 4.12, 0.23, 3.1, 0.24, sand);
        box(s * 1.15, y + 1.55, 4.24, 0.13, 3.1, 0.06, cream);
      }
      if (!upper) box(s * 4.64, y + 1.53, 4.17, 2.2, 3.06, 0.4, stone);
    }
    splitWalls = true;
    const bays = [-4.64, -2.3, 0, 2.3, 4.64];
    for (const x of bays) {
      const wing = Math.abs(x) > 4;
      const z = wing && !upper ? 4.38 : 4.05;
      casement(x, y, z, terrace || wing);
      if (!terrace)
        balcony(x, y, z, 1.98, wing || (!x && level % 2 === 0) ? 0.8 : 0.33);
      if (random() < 0.34)
        planter(x, y + 0.4, terrace ? 5.12 : z + 0.24, 0.86 + random() * 0.58);
    }
    if (terrace) balcony(0, y, 4.12, 11.94, 1.13);
    // Side galleries and a pair of garden loggias flanking the rear stairwell.
    for (face = 1; face < 4; face++) {
      const back = face === 2;
      const z = back ? 4.05 : 6.05;
      const row = back ? bays : [-2.5, 0, 2.5];
      for (const x of row) {
        const stair = back && x === 0;
        if (stair) box(0, y + 1.55, z + 0.13, 2.18, pitch, 0.32, sand);
        casement(x, y, z + (stair ? 0.3 : 0), terrace);
        if (stair) {
          for (const dx of [-0.39, 0.39])
            box(dx, y + 1.46, z + 0.51, 0.045, 2.32, 0.07, brass);
          continue;
        }
        if (!back && !terrace) balcony(x, y, z, 2.02, x === 0 ? 0.89 : 0.44);
        if (random() < 0.28)
          planter(x, y + 0.38, z + (back || terrace ? 0.77 : 0.38), 1.16);
      }
      if (back) {
        for (const sign of [-1, 1])
          balcony(3.44 * sign, y, z, 4.47, terrace ? 1.18 : 0.96);
      } else if (terrace) balcony(0, y, z, 7.95, 1.04);
    }
    face = 0;
    finish("floor-" + level);
  }

  // Zinc mansard with standing seams, dormers and capped chimney stacks.
  for (let i = 0; i < 4; i++)
    box(
      0,
      roof + i * 0.14,
      0,
      12.26 + i * 0.36,
      0.14,
      8.26 + i * 0.36,
      i === 2 ? sand : cream,
    );
  // A continuous hipped roof avoids overlapping sheet corners at grazing angles.
  const hip = new T.BoxGeometry(1, 2.42, 1);
  const positions = hip.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    const top = positions.getY(i) > 0;
    positions.setX(i, positions.getX(i) * (top ? 11.35 : 12.96));
    positions.setZ(i, positions.getZ(i) * (top ? 7.35 : 8.96));
  }
  hip.computeVertexNormals();
  const roofBody = new T.Mesh(hip, new T.MeshLambertMaterial({ color: zinc }));
  roofBody.position.y = roof + 1.68;
  roofBody.castShadow = roofBody.receiveShadow = true;
  model.add(roofBody);
  for (const s of [-1, 1]) {
    for (const z of [-2.4, 1.7]) {
      box(s * 4.4, roof + 3, z, 1, 1.72, 0.73, stone);
      box(s * 4.4, roof + 3.9, z, 1.18, 0.14, 0.86, cream);
      for (const dx of [-0.27, 0.27])
        box(s * 4.4 + dx, roof + 4.2, z, 0.22, 0.52, 0.24, 0x975e47);
    }
  }
  box(0, roof + 2.91, 0, 11.47, 0.18, 7.5, zinc);
  for (let x = -5.5; x < 5.6; x += 0.55)
    box(x, roof + 3, 0, 0.042, 0.075, 7.5, 0x72818a);
  for (face = 0; face < 4; face++) {
    const narrow = face % 2;
    const z = narrow ? 6.14 : 4.14;
    for (let x = narrow ? -3.5 : -5.5; x <= (narrow ? 3.5 : 5.5); x += 0.5)
      box(
        x,
        roof + 1.68,
        z - 0.045,
        0.04,
        2.54,
        0.07,
        0x819099,
        0,
        pieces,
        -0.321,
      );
    for (const x of narrow ? [-2.39, 0, 2.39] : [-4.6, -2.3, 0, 2.3, 4.6]) {
      box(x, roof + 1.43, z, 1.43, 1.81, 1.22, stone);
      box(x, roof + 1.44, z + 0.63, 1.07, 1.4, 0.06, iron);
      box(x, roof + 1.44, z + 0.67, 0.06, 1.4, 0.05, cream);
      box(x, roof + 2.36, z, 1.68, 0.17, 1.56, cream);
      box(x, roof + 2.5, z, 1.4, 0.14, 1.5, zinc);
      for (const sign of [-1, 1]) {
        box(
          x + 0.36 * sign,
          roof + 2.61,
          z,
          0.83,
          0.1,
          1.56,
          zinc,
          -sign * 0.32,
        );
        box(
          x + 0.36 * sign,
          roof + 2.61,
          z + 0.78,
          0.83,
          0.1,
          0.06,
          cream,
          -sign * 0.32,
        );
      }
    }
  }
  finish("mansard");

  const warm = new T.Color(0xffc36c);
  const tint = new T.Color();
  let previous = -1;
  function light(selected: number) {
    windows.forEach(({ mesh, panes }, i) => {
      if (i !== selected && i !== previous) return;
      panes.forEach(({ color }, j) =>
        mesh.setColorAt(j, i === selected ? warm : tint.setHex(color)),
      );
      mesh.instanceColor!.needsUpdate = true;
    });
    previous = selected;
  }
  return {
    model,
    light,
    cull,
    dispose() {
      roofBody.material.dispose();
      model.traverse((node) => {
        if (node instanceof T.InstancedMesh) node.dispose();
      });
      for (const resource of [cube, leaf, limestone, glass, map, mineral, hip])
        resource.dispose();
    },
  };
}
