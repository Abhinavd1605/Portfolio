import * as T from "three";
export function vijayawada({
  B,
  tube,
  instance,
  rock,
  land,
  tree,
  bush,
  rand,
  city,
}) {
  const ivory = 0xffedd0,
    slate = 0x435660,
    gold = 0xfbaa12,
    ochre = 0xcd7310;
  land(151, -95, 74, 51, true);
  land(278, -107, 80, 29, true);
  city(293, -82, 43);
  B(232, 0.15, -88, 174, 1.57, 89, 0x83804f);
  // Indrakeeladri rises behind the terraces. Plant crowns directly on the slope.
  for (let i = 0; i < 2700; i++) {
    const x = rand() * 126 - 66,
      z = rand() * 45 + 25;
    let y =
      (z - 25) * 0.57 * (1 - Math.max(0, x) * 0.012) +
      1.6 * Math.sin(x * 0.12) +
      rand() * 2;
    if (z < 45) y *= 0.82;
    if (x > 27) y *= Math.max(0.06, 1 - (x - 27) / 22);
    if (Math.abs(x) < 28 && z > 44) y = Math.min(y, 14);
    instance(rock, 230 + x, y * 0.49 - 1, -z, 4, y * 0.53 + 2.4, 4, 0x525939);
    bush(230 + x, y + 1, -z, 2 + rand() * 3, 2);
  }
  function tower(x, z, scale) {
    const base = 16.6;
    B(x, base - 2, z, 5 * scale, 4.4, 4 * scale, 0x315d74);
    for (let j = -2; j <= 2; j++)
      B(x + scale * j, base - 1.6, z + scale * 2, 0.15, 3.3, 0.21, ivory);
    for (let k = 0; k < 7; k++) {
      let w = (5.8 - k * 0.53) * scale,
        h = base + k * scale * 0.98;
      B(x, h, z, w + 0.35, 0.23 * scale, w * 0.82, gold);
      B(x, h + 0.47 * scale, z, w - 0.25, 0.8 * scale, w * 0.74, ochre);
      for (let l = -3; l <= 3; l++) {
        const px = x + l * w * 0.135;
        B(
          px,
          h + 0.47 * scale,
          z + w * 0.39,
          0.36 * scale,
          0.78 * scale,
          0.29 * scale,
          gold,
        );
        instance(
          rock,
          px,
          h + 0.75 * scale,
          z + w * 0.4,
          0.28 * scale,
          0.31 * scale,
          0.23 * scale,
          0xfed35f,
        );
      }
      for (let t of [-1, 1])
        B(
          x + t * w * 0.22,
          h + 0.54 * scale,
          z + w * 0.415,
          0.17 * scale,
          0.58 * scale,
          0.24 * scale,
          0xb06020,
        );
      B(x, h + 0.89 * scale, z, w, 0.14 * scale, w * 0.81, 0xffde67);
    }
    tube(
      x,
      base + 7.41 * scale,
      z,
      0.6 * scale,
      1.58 * scale,
      1.32 * scale,
      gold,
      8,
    );
    for (let j = -2; j <= 2; j++) {
      const y = base + 8.38 * scale,
        a = x + j * 0.55 * scale;
      tube(a, y, z, 0.02, 0.17 * scale, 0.87 * scale, ochre, 8);
      instance(
        rock,
        a,
        y - 0.1,
        z,
        0.19 * scale,
        0.26 * scale,
        0.19 * scale,
        gold,
      );
    }
  }
  B(230, 12.6, -50, 41, 5, 9, ivory);
  for (let j = -12; j <= 12; j++)
    B(230 + j * 1.6, 13, -45.42, 0.74, 2.42, 0.2, 0x5d3b34);
  B(230, 14.81, -45.35, 41.2, 0.41, 0.5, 0xd38b37);
  for (let j = -2; j <= 2; j++)
    tower(
      231 + j * 6.35,
      -50 + Math.abs(j) * 0.68,
      [0.71, 0.92, 1.19, 0.93, 0.77][j + 2],
    );
  for (let j = 0; j < 45; j++) bush(208 + j, 10.9 + rand() * 1.5, -42, 2.6);
  for (let j = 0; j < 20; j++)
    tree(241 + j * 1.4, -27 - rand() * 3, 2 + rand() * 3);
  // Riverside retaining wall, ghats and flyover
  for (let j = 0; j < 11; j++)
    B(
      230,
      j * 0.29,
      -21 - j * 0.42,
      117,
      0.31,
      0.62,
      j % 2 ? 0xcca37d : 0xe7dac0,
    );
  for (let j = -9; j <= 9; j++) {
    B(230 + j * 6, 4.45, -23, 0.88, 4.9, 1.6, 0xa7a5a0);
    B(230 + j * 6, 6.48, -23, 6.05, 1.1, 4.5, ivory);
    B(230 + j * 6, 7.35, -20.82, 6.05, 0.63, 0.19, slate);
  }
  // Barrage across the Krishna with a separate pedestrian railing and lifting frames.
  for (let j = -19; j <= 19; j++) {
    const x = 230 + j * 5.3;
    B(x, 3, 0, 1.1, 7.2, 8.8, 0xb8ab96);
    B(x, 6.6, 0, 5.31, 0.94, 9.4, ivory);
    B(x, 7.08, 0.5, 5.31, 0.08, 7.7, 0x555353);
    B(x, 7.14, 0.35, 3, 0.04, 0.1, ivory);
    B(x, 3.1, 2, 5.32, 6, 0.43, 0x315767);
    for (let y = 1; y < 6; y += 0.76) B(x, y, 2.33, 5.33, 0.16, 0.23, slate);
    for (let a of [-1, 1]) {
      const z = a * 4.43;
      B(x, 7.25, z, 5.31, 0.42, 0.41, ivory);
      B(x, 8.15, z, 5.31, 0.13, 0.17, 0x448c96);
      for (let k = 0; k < 5; k++)
        B(x + k * 1.06, 7.8, z, 0.13, 0.75, 0.14, ivory);
    }
    B(x, 9.1, 3.66, 0.66, 4.2, 1.12, ivory);
    B(x, 11.35, 3.66, 5.31, 0.43, 1.24, ivory);
    B(x, 11.96, 3.66, 1.86, 0.96, 1.31, 0x49808b);
    B(x, 12.48, 3.66, 2.23, 0.15, 1.56, 0xbd5627);
    if (j % 2 === 0) {
      B(x + 2.6, 10.4, -4.07, 0.095, 6.6, 0.095, slate);
      B(x + 2.6, 13.69, -3.32, 0.12, 0.1, 1.6, slate);
      B(x + 2.6, 13.58, -2.51, 0.47, 0.14, 1, ivory);
    }
  }
}
export function campus({ B, tube, scene, tree, bush, instance, rock }) {
  const white = 0xfff5d8,
    brick = 0xb76746,
    ink = 0x284459;
  B(519, 1, 8, 72, 0.14, 66, 0xeee2c7);
  function windows(x, z, n, f) {
    for (let k = 0; k < f; k++)
      for (let j = 0; j < n; j++) {
        let a = x + j * 2.6,
          b = 3.2 + k * 3.46;
        B(a, b, z, 2.1, 2.5, 0.13, 0x43747d);
        for (let q = -1; q <= 1; q++)
          B(a + q * 0.69, b, z + 0.11, 0.05, 2.51, 0.08, ink);
        B(a, b + 0.42, z + 0.12, 2.12, 0.06, 0.08, ink);
        B(a, b + 1.4, z + 0.3, 2.48, 0.15, 0.78, white);
      }
  }
  // Receding left wing, glass corner and projecting mural gallery.
  B(507, 8.3, -4, 14, 15, 29, brick);
  for (let j = 0; j < 4; j++) {
    B(507, 4.3 + j * 3.56, -4, 15, 0.48, 29.7, white);
    for (let k = 0; k < 9; k++)
      B(514.05, 2.85 + j * 3.56, 6 - k * 2.9, 0.22, 2.3, 2.06, 0x40717a);
  }
  B(505, 17, 4, 4.5, 3.75, 8, white);
  B(508, 7.7, 10.9, 15, 6.6, 3.2, white);
  B(508, 11.05, 11, 15.7, 0.4, 3.55, white);
  B(508, 4.5, 11, 15.7, 0.4, 3.55, white);
  B(503, 7.75, 12.58, 4.4, 5.95, 0.24, 0x41798b);
  for (let j = 0; j < 5; j++) B(501 + j, 7.75, 12.73, 0.062, 6, 0.06, ink);
  for (let y of [7, 9.6]) B(503, y, 12.72, 4.4, 0.07, 0.12, ink);
  for (let x of [502, 506, 513]) B(x, 2.8, 11.7, 0.55, 3.58, 0.6, white);
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#65392e";
  ctx.fillRect(0, 0, 1024, 512);
  for (let j = 0; j < 6; j++) {
    ctx.save();
    ctx.translate(128 + j * 165, 245 + Math.sin(j * 2) * 93);
    for (let k = 0; k < 36; k++) {
      ctx.rotate(Math.PI / 18);
      ctx.fillStyle = [
        "#eb8e26",
        "#55245b",
        "#ffc547",
        "#8b341a",
        "#20444a",
        "#db5231",
      ][j];
      ctx.fillRect(12, 0, 145, 5);
      ctx.strokeStyle = "#ffda77";
      ctx.strokeRect(54, 6, 68, 12);
    }
    ctx.restore();
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const mural = new T.Mesh(
    new T.PlaneGeometry(9.1, 5.35),
    new T.MeshBasicMaterial({ map }),
  );
  mural.position.set(510.4, 7.8, 12.58);
  scene.add(mural);
  B(533, 6.7, -10, 27, 11.6, 10, white);
  windows(521.95, -4.9, 9, 3);
  B(533, 13.22, -10, 20, 1.6, 9, brick);
  B(518.6, 6.9, -8, 10, 4.2, 4, brick);
  for (let i of [5, 9.1]) B(518.6, i, -8, 11, 0.2, 5, white);
  for (let j = 0; j < 14; j++) {
    const r = 13 - Math.floor(j / 2) * 2.12 - (j % 2 ? 0.42 : 0);
    const ring = tube(
      516,
      1.09 + j * 0.01,
      21,
      r,
      r,
      0.022,
      j % 2 ? 0xefe6d2 : 0x918672,
      96,
    );
    ring.material.onBeforeCompile = (s) => {
      s.vertexShader =
        "varying vec2 pavement;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\npavement=position.xz;",
        );
      s.fragmentShader =
        "varying vec2 pavement;\n" +
        s.fragmentShader.replace(
          "#include <color_fragment>",
          "#include <color_fragment>\nvec2 grid=fract(pavement*2.);diffuseColor.rgb*=.68+.3*smoothstep(.0,.055,min(grid.x,grid.y));",
        );
    };
  }
  for (let j = 0; j < 12; j++) {
    const x = j < 6 ? 499 : 534,
      z = (j % 6) * 6;
    tree(x, z, 4 + (j % 4));
    if (j < 5) tree(517 + j * 2, -2, 3.8);
  }
  for (let j = 0; j < 100; j++) {
    let angle = j * 0.063;
    if (Math.cos(angle) > 0.36 || Math.cos(angle) < -0.78)
      bush(516 + 14 * Math.cos(angle), 1.59, 21 + 14 * Math.sin(angle), 1.56);
  }
  for (let j = 0; j < 4; j++) {
    let z = 5 + j * 7;
    B(530, 5.5, z, 0.12, 9, 0.12, ink);
    B(530, 10, z, 0.42, 0.23, 0.63, white);
  }
  for (let j = 0; j < 65; j++) {
    let x = 497 + j * 0.31;
    bush(x, 1.5, 13.8, 0.92);
    if (j % 3 === 0) instance(rock, x, 1.91, 14, 0.17, 0.15, 0.17, 0xef6170);
  }
  B(532, 1.23, 18, 3, 0.19, 45, 0x83804f);
}
