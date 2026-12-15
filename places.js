import { grove } from "./grove";
import { campus, vijayawada } from "./landmarks";
import { region } from "./region";
import * as T from "three";
export const sites = [
  [0, 0, 1, 0, 10],
  [57, -10, 1, 0, 11],
  [230, 0, 0, 0, 14],
  [390, 0, 1, 0, 24],
  [519, 0, 1, 0, 14],
  [665, 0, 1, 0, 12],
];
export function build({
  box,
  tube,
  mesh,
  rock,
  cube,
  instance,
  land,
  rand,
  scene,
}) {
  const { cos, sin, PI } = Math,
    ink = 0x273b3d,
    sand = 0xdab17e,
    white = 0xffedce,
    rust = 0xb94723,
    leaf = 0x506028;
  const B = (x, y, z, w, h, d, c, ry = 0, rz = 0) =>
    instance(cube, x, y, z, w, h, d, c, 0, ry, rz);
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const shade = (c) => new T.Color(c).multiplyScalar(0.56 + rand() * 0.62);
  function text(x, y, z, w, h, str, bg = "#183637") {
    let el = document.createElement("canvas");
    el.width = 1024;
    el.height = 160;
    const ctx = el.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 160);
    ctx.font = "bold 87px Arial";
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff6d9";
    ctx.fillText(str, 512, 112, 982);
    const map = new T.CanvasTexture(el);
    map.colorSpace = T.SRGBColorSpace;
    const sign = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map }),
    );
    sign.position.set(x, y, z);
    scene.add(sign);
  }
  const { tree, palm, bush } = grove(instance, cube);
  function home(x, z, w = 6) {
    const paint = pick([
      0xffdb9c, 0x70abac, 0xe1ad78, 0xffebbe, 0xe19b77, 0x96bfa1,
    ]);
    B(x, 2.5, z, w, 3, 5, paint);
    B(x, 1.22, z, w + 0.12, 0.45, 5.2, 0xb4603b);
    B(x, 2.15, z + 2.52, 1.25, 2.36, 0.13, 0x553323);
    for (let s of [-1, 1]) {
      B(x + s * w * 0.33, 2.7, z + 2.53, 1.12, 1.22, 0.12, ink);
      B(x + s * w * 0.33, 3.38, z + 2.7, 1.48, 0.11, 0.56, white);
      for (let j = -2; j < 3; j++)
        B(x + s * w * 0.33 + j * 0.2, 2.7, z + 2.61, 0.032, 1.2, 0.04, sand);
      B(x + s * (w * 0.5 - 0.22), 2.54, z + 3.18, 0.21, 3.2, 0.21, white);
    }
    B(x, 1.11, z + 3, w, 0.23, 1.6, 0x947360);
    if (rand() < 0.7) {
      for (let s of [-1, 1])
        for (let j = 0; j < 33; j++)
          instance(
            cube,
            x - w * 0.58 + j * w * 0.036,
            4.54,
            z + 0.3 + s * 1.67,
            w * 0.037,
            0.19 + rand() * 0.07,
            3.68,
            shade(rust),
            s * 0.358,
            0,
            0,
          );
      B(x, 5.16, z + 0.3, w * 1.21, 0.24, 0.25, 0xa13b26);
    } else {
      B(x, 4.1, z, w + 0.6, 0.32, 7.1, white);
      B(x, 4.48, z + 3.42, w + 0.4, 0.57, 0.15, paint);
      B(x + 1, 5, z, 1.22, 1.56, 1.2, ink);
    }
  }
  function block(x, z, w, f, c) {
    B(x, 1 + f * 1.65, z, w, f * 3.3, 7, c);
    for (let j = 0; j < f; j++) {
      B(x, 4.2 + j * 3.3, z, w + 0.6, 0.3, 7.9, white);
      for (let a = -w / 2 + 1.5; a < w / 2; a += 3) {
        B(
          x + a,
          2.73 + j * 3.3,
          z + 3.51,
          2.15,
          1.85,
          0.16,
          pick([0x25464e, 0x446267, 0x819994]),
        );
        B(x + a, 2.73 + j * 3.3, z + 3.63, 0.08, 1.86, 0.08, white);
        B(x + a, 3.8 + j * 3.3, z + 3.91, 2.57, 0.14, 0.96, c);
      }
    }
  }
  function city(x, z, n) {
    for (let j = 0; j < n; j++) {
      const a = x + (rand() - 0.5) * 94,
        b = z - 26 * rand(),
        h = 3 + rand() * 11;
      B(a, 1 + h / 2, b, 6, h, 7, shade(white));
      for (let k = 2; k < h; k += 2) B(a, k, b + 3.51, 5, 0.8, 0.09, ink);
    }
  }
  function road(x, z, w, d) {
    B(x, 1.04, z, w, 0.07, d, 0x555353);
    for (let l = -d / 2; l < d / 2; l += 4)
      B(x, 1.09, z + l, 0.12, 0.02, 2, white);
  }
  // Kanigiri and school share the same inland landscape.
  B(18, 0, 0, 252, 2, 420, 0xb48853);
  land(-10, -59, 69, 34, true);
  land(26, -78, 55, 30, true);
  for (let j = 0; j < 250; j++) {
    const x = rand() * 89 - 44;
    instance(
      rock,
      x,
      2 + rand() * 4,
      -25 - rand() * 24,
      2 + rand() * 4,
      3 + rand() * 4,
      3,
      shade(0x947858),
      rand(),
      rand(),
    );
  }
  for (let j = 0; j < 140; j++) {
    let x = rand() * 160 - 62,
      z = rand() * 84 - 33;
    if ((x > -20 && x < 24 && z > -14) || (x > 32 && x < 82 && z > -22))
      continue;
    if (j % 3 === 0) home(x, z);
    else tree(x, z, 3 + rand() * 5);
  }
  for (let j = 0; j < 42; j++) {
    let x = rand() * 100 - 43,
      z = rand() * 32 - 25;
    if ((x < 34 || x > 77) && z < -13) palm(x, z, 5 + rand() * 7);
  }
  for (let j = -2; j <= 2; j++) home(j * 7, -8, 6.5);
  for (let s of [-1, 1]) {
    for (let k = 0; k < 3; k++) home(s * (10 + k * 1.8), k * 7, 7);
    palm(s * 5.8, 3.8, 9 + rand() * 3);
    tree(s * 12, 9, 7);
    for (let j = 0; j < 240; j++) {
      let z = rand() * 31 - 4;
      instance(
        rock,
        s * (3 + rand() * 4 + z * 0.14),
        1.1,
        z,
        0.3,
        0.13 + rand() * 0.48,
        0.44,
        shade(0x558037),
      );
    }
  }
  for (let j = 0; j < 190; j++) {
    let z = rand() * 26 - 4,
      x = (j % 2 ? 1 : -1) * (3 + rand() * 3 + z * 0.14);
    bush(x, 1.38, z, 1.35, 2);
    if (j % 2 === 0)
      instance(
        rock,
        x,
        1.74,
        z,
        0.14,
        0.18,
        0.14,
        pick([0xffca2c, 0xff665f, 0xffedde]),
      );
  }
  B(0, 1.025, 11, 5, 0.04, 30, 0xd8a667);
  for (let j = -2; j <= 2; j++) {
    B(j * 13 + 4, 5, -3, 0.14, 8, 0.14, 0x534338);
    B(j * 13 + 4, 8.8, -3, 1.45, 0.13, 0.14, ink);
    if (j < 2)
      for (let l = 0; l < 20; l++)
        B(
          j * 13 + 4 + (l + 0.5) * 0.65,
          8.8 - 0.92 * sin((PI * (l + 0.5)) / 20),
          -3,
          0.68,
          0.036,
          0.036,
          ink,
          0,
          -0.22 * cos((PI * l) / 20),
        );
  }
  const kite = new T.Group();
  scene.add(kite);
  for (let j = 0; j < 4; j++) {
    const g = new T.BufferGeometry(),
      pts = [
        [0, 2, 0],
        [1.62, 0, 0.14],
        [0, -2.34, 0],
        [-1.62, 0, 0.14],
      ];
    g.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [0, 0, 0.4, ...pts[j], ...pts[(j + 1) % 4]],
        3,
      ),
    );
    kite.add(
      new T.Mesh(
        g,
        new T.MeshBasicMaterial({
          side: T.DoubleSide,
          color: j % 2 ? 0xfbba38 : 0xc72d16,
        }),
      ),
    );
  }
  for (let j = 0; j < 9; j++)
    box(
      0.45 * sin(j * 0.71),
      -2.33 - j * 0.31,
      0,
      0.18,
      0.47,
      0.05,
      j % 2 ? white : rust,
      kite,
    ).rotation.z = 0.75 * cos(j * 0.71);
  block(57, -10, 30, 3, 0xe7c181);
  text(57, 10.7, -5.78, 14, 1.85, "SRI CHAITANYA", "#254576");
  B(57, 2.9, -5.5, 5, 4, 0.57, ink);
  B(57, 5, -4.8, 7, 0.3, 3, white);
  for (let s of [-1, 1]) {
    B(57 + s * 2.8, 3, -3.7, 0.29, 4, 0.29, white);
    for (let j = 0; j < 7; j++) tree(57 + s * 15, j * 5 - 5, 6);
  }
  road(57, 17, 6, 39);
  B(48, 2.6, 3, 8, 3, 3, 0xe5a82a);
  B(48, 3, 4.53, 7.4, 1.2, 0.04, ink);
  for (let j = 0; j < 7; j++) B(45 + j, 3, 4.58, 0.1, 1.21, 0.04, 0xf9af2f);
  for (let s of [-1, 1])
    tube(48 + s * 2.6, 1.6, 4.51, 0.64, 0.64, 0.32, ink).rotation.x = PI / 2;
  vijayawada({ B, tube, instance, rock, land, tree, bush, rand, city });
  // Marina Beach and its banded triangular lighthouse.
  B(354, 0, 0, 108, 2, 540, 0xe8c58d);
  road(378, 0, 7, 172);
  for (let i = 0; i < 8; i++)
    tube(390, 2.72 + i * 3.44, 0, 3.98, 3.98, 3.44, i % 2 ? white : rust, 3);
  tube(390, 28.8, 0, 3, 3, 0.54, ink);
  tube(390, 30, 0, 1.6, 1.6, 2.1, "lit");
  tube(390, 31.37, 0, 0.4, 2, 0.88, rust);
  block(384, -4, 9, 3, white);
  for (let j = -7; j < 8; j++) {
    palm(373, j * 7, 6 + rand() * 5);
    home(364, j * 7);
  }
  for (let j = 0; j < 15; j++) {
    let z = rand() * 100 - 50;
    B(404, 1.53, z, 4, 0.7, 1.4, pick([rust, ink, white]));
  }
  // IIITDM's warm academic blocks and concentric paved courtyard.
  B(594, 0, 0, 240, 2, 430, 0x83804f);
  campus({ B, tube, scene, tree, bush, instance, rock });
  // A symbolic work scene. No claim about the employer's location.
  city(665, -29, 66);
  block(665, 0, 27, 5, 0x345760);
  for (let j = 0; j < 10; j++)
    B(651.6 + j * 3, 9.25, 3.99, 0.25, 16.5, 0.4, white);
  text(665, 12, 4.3, 16, 2.8, "quantrium.ai");
  B(665, 3, 4, 6, 4, 0.43, ink);
  road(665, 25, 10, 41);
  for (let j = 0; j < 8; j++)
    for (let s of [-1, 1]) tree(665 + s * 11, 7 + j * 4, 5);
  region({ B, tree, block, rand, land, home, palm });
  return (t) => {
    kite.position.set(10 + sin(t) * 0.6, 15 + cos(t * 0.7), -4);
    kite.rotation.z = -0.38 + 0.12 * sin(t);
  };
}
