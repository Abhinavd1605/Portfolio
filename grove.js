import * as T from "three";
// Two-sided sprays let sunlight filter through individually drawn leaves.
export function grove(instance, cube) {
  let seed = 506;
  const r = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const { sin, cos, PI } = Math;
  function card(long) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d");
    function line(x, y, u, v, w, ink) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(u, v);
      ctx.strokeStyle = ink;
      ctx.lineWidth = w;
      ctx.stroke();
    }
    if (long) {
      for (let i = 0; i < 128; i++) {
        const f = i / 128,
          x = 4 + f * 500,
          y = 119 + f * f * 239 - 128 * f;
        for (let s of [-1, 1]) {
          const len = sin(f * PI) ** 0.55 * (75 + r() * 72);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(
            x + 32,
            y + s * len * 0.85,
            x + 68,
            y + s * len + 47,
          );
          ctx.quadraticCurveTo(x + 26, y + s * len * 0.75, x - 7, y);
          ctx.fillStyle = "hsl(81 45% " + (25 + r() * 40) + "%)";
          ctx.fill();
        }
        line(x - 4, y, x + 4, y, 5 - f * 4, "#92923b");
      }
    } else {
      for (let i = 0; i < 128; i++) {
        const a = i * 2.39996,
          d = Math.sqrt(r()) * 189,
          x = 256 + cos(a) * d,
          y = 256 + sin(a) * d;
        line(256, 290, x, y, 2, "#564421");
        for (let j = 0; j < 44; j++) {
          let angle = r() * 6.28,
            b = r() * 54;
          ctx.beginPath();
          ctx.ellipse(
            x + b * cos(angle),
            y + b * sin(angle),
            3 + r() * 5,
            7 + r() * 9,
            angle,
            0,
            PI * 2,
          );
          ctx.fillStyle =
            "hsl(" +
            (76 + r() * 33) +
            " " +
            (26 + r() * 33) +
            "% " +
            (19 + r() * 26 + (512 - y) * 0.033) +
            "%)";
          ctx.fill();
        }
      }
    }
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    const g = new T.PlaneGeometry(1, 1);
    g.coating = new T.MeshLambertMaterial({
      map,
      side: T.DoubleSide,
      alphaTest: 0.36,
      emissive: 0x020700,
    });
    return g;
  }
  const spray = card(false),
    fan = card(true),
    stem = new T.CylinderGeometry(0.65, 1, 1, 8);
  stem.coating = new T.MeshLambertMaterial();
  function bush(x, y, z, s, detail = 3) {
    let c = new T.Color(
      0.57 + r() * 0.36,
      0.64 + r() * 0.34,
      0.53 + r() * 0.34,
    );
    for (let i = 0; i < detail; i++)
      instance(
        spray,
        x,
        y,
        z,
        s,
        s,
        1,
        c,
        (r() - 0.5) * 1.4,
        (i * PI) / detail,
        r() - 0.5,
      );
  }
  function tree(x, z, h, y = 1) {
    instance(stem, x, y + h * 0.32, z, 0.04 * h, 0.67 * h, 0.04 * h, 0x70533a);
    for (let j = 0; j < 13; j++) {
      const a = j * 2.4,
        u = j / 13,
        w = 0.34 * h * (1 - u),
        v = y + h * (0.59 + 0.4 * u);
      if (j < 6)
        instance(
          stem,
          x + w * cos(a) * 0.51,
          v - h * 0.105,
          z + w * sin(a) * 0.51,
          h * 0.014,
          h * 0.44,
          h * 0.014,
          0x654434,
          0,
          -a,
          -0.91,
        );
      bush(x + cos(a) * w, v, z + sin(a) * w, h * (0.42 + r() * 0.19), 3);
    }
  }
  function palm(x, z, h) {
    let k = r() * 0.15 - 0.075;
    instance(stem, x, 1 + h * 0.5, z, 0.17, h, 0.17, 0x876248, 0, 0, k);
    const a = x - h * k * 0.5;
    for (let j = 0; j < 30; j++) {
      const t = j * 2.4,
        angle = 0.77 - j * 0.062,
        sz = h * (0.34 + r() * 0.14);
      const parent = new T.Object3D();
      parent.rotation.order = "YXZ";
      parent.rotation.set(-0.48 - r() * 0.85, -t, angle, "YZX");
      const e = new T.Euler().setFromQuaternion(parent.quaternion);
      instance(
        fan,
        a + cos(t) * sz * 0.46 * cos(angle),
        h + 1 + sz * 0.4 * sin(angle),
        z + sin(t) * sz * 0.46 * cos(angle),
        sz,
        sz * 0.7,
        1,
        new T.Color(1.1 - j * 0.025, 1.25 - j * 0.025, 0.64),
        e.x,
        e.y,
        e.z,
      );
    }
  }
  return { tree, palm, bush };
}
