import { materials as createCoatings } from "./nature";
import * as T from "three";
import { weather } from "./weather";
import { ImprovedNoise } from "three/examples/jsm/math/ImprovedNoise.js";
import { sites, build } from "./places";
const { sin, cos, PI, max, min, abs } = Math,
  V = T.Vector3;
export function mount(canvas, go) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(47, 1, 0.25, 3600);
  const { time, ocean } = weather(scene);
  let seed = 5723;
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const noise = new ImprovedNoise(),
    N = (x, z) => noise.noise(x, z, 3.44);
  const light = new T.DirectionalLight(0xfff1d6, 2.42);
  light.position.set(-80, 55, -50);
  scene.add(light, new T.HemisphereLight(0xd9f1ff, 0xfce1bd, 1.88));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  Object.assign(light.shadow.camera, {
    left: -64,
    right: 64,
    top: 64,
    bottom: -64,
    far: 230,
  });
  light.shadow.normalBias = 0.08;
  scene.add(light.target);
  const materials = new Map(),
    cube = new T.BoxGeometry(),
    rock = new T.IcosahedronGeometry(1, 1);
  function mesh(g, c, x, y, z, parent = scene) {
    if (!materials.has(c))
      materials.set(
        c,
        c === "lit"
          ? new T.MeshBasicMaterial({ color: 0xffeb96 })
          : new T.MeshStandardMaterial({ color: c, roughness: 0.87 }),
      );
    const m = new T.Mesh(g, materials.get(c));
    m.position.set(x, y, z);
    parent.add(m);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  function box(x, y, z, w, h, d, c, parent) {
    const m = mesh(cube, c, x, y, z, parent);
    m.scale.set(w, h, d);
    return m;
  }
  function tube(x, y, z, r, b, h, c, k = 24, parent) {
    return mesh(new T.CylinderGeometry(r, b, h, k), c, x, y, z, parent);
  }
  const iron = 0x283236,
    white = 0xffefd4,
    red = 0xc23b20,
    wood = 0x714329;
  const v = rock.attributes.position;
  for (let i = 0; i < v.count; i++) {
    let a = v.getX(i),
      b = v.getY(i),
      c = v.getZ(i),
      k = 1 + N(a * 3, b * 2 + c) * 0.35;
    v.setXYZ(i, a * k, b * k, c * k);
  }
  rock.computeVertexNormals();
  const coat = createCoatings();
  const wall = coat("white_plaster_02", 3.1, 1.65),
    tile = coat("clay_roof_tiles", 2.2, 3.8),
    ground = coat("stony_dirt_path", 6, 3.8),
    grass = coat("sparse_grass", 8, 3.9),
    beach = coat("coast_sand_01", 6, 2.5),
    street = coat("asphalt_01", 6, 5),
    brick = coat("red_brick", 4, 3.6),
    green = new T.MeshLambertMaterial();
  const glass = new T.MeshStandardMaterial({ roughness: 0.2 });
  glass.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
float horizon=smoothstep(-.14,.12,ray.y+.03*sin(ray.x*43.));
outgoingLight=mix(outgoingLight, mix(vec3(.03,.085,.066),vec3(.27,.57,.73),horizon),.53);
#include <opaque_fragment>`,
    );
  };
  const groups = new Map(),
    obj = new T.Object3D();
  function instance(g, x, y, z, w, h, d, c, rx = 0, ry = 0, rz = 0) {
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.rotation.set(rx, ry, rz);
    obj.updateMatrix();
    let mat = [
      0x40717a, 0x41798b, 0x43747d, 0x25464e, 0x446267, 0x819994,
    ].includes(c)
      ? glass
      : g.coating
        ? g.coating
        : g === rock
          ? green
          : rx
            ? tile
            : c === 0x555353
              ? street
              : c === 0x83804f
                ? grass
                : c === 0xe8c58d
                  ? beach
                  : c === 0xd8a667 || c === 0xb48853
                    ? ground
                    : c === 0xb76746
                      ? brick
                      : wall;
    const key = [Math.floor(x / 82), Math.floor(z / 105), g.id, mat.id].join(
      "/",
    );
    if (!groups.has(key)) groups.set(key, { g, mat, data: [] });
    groups.get(key).data.push([obj.matrix.clone(), new T.Color(c)]);
  }
  function surface(verts, colors) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const m = new T.Mesh(g, coat("rock_face_03", 14, 4.3, true));
    scene.add(m);
    m.receiveShadow = true;
    m.castShadow = true;
    return m;
  }
  function land(x, z, r, h, far) {
    const steps = far ? 44 : 90,
      verts = [],
      colors = [],
      rows = [];
    function height(a, b) {
      let t = Math.hypot(a, b) / r;
      let f =
        N((a + x) / 12, (b + z) / 12) * 0.33 +
        N(a / 4, b / 4) * 0.115 +
        N(a * 1.1, b * 1.1) * 0.05;
      return far
        ? h * (0.8 - t + N((a + x) / 34, b / 34) * 0.42 + f * 0.22)
        : h * (1 - t * t * 1.17 + f * min(1, t * 3)) + 0.16 * N(a, b);
    }
    for (let i = 0; i <= steps; i++) {
      let row = [];
      rows.push(row);
      for (let j = 0; j <= steps; j++) {
        let a = (i / steps - 0.5) * r * 2.25,
          b = (j / steps - 0.5) * r * 2.25,
          y = height(a, b);
        const steep = abs(height(a + 0.5, b) - y) + abs(height(a, b + 0.5) - y);
        let c = new T.Color(
          far ? 0x95a471 : y < 1.5 || steep > 0.55 ? 0x615c50 : 0x74732d,
        ).multiplyScalar(0.56 + rand() * 0.36 + N(a / 3, b / 3) * 0.45);
        row.push([x + a, y, z + b, c.r, c.g, c.b]);
        if (i && j)
          for (let p of [
            rows[i - 1][j - 1],
            rows[i - 1][j],
            row[j],
            row[j],
            row[j - 1],
            rows[i - 1][j - 1],
          ]) {
            verts.push(...p.slice(0, 3));
            colors.push(...p.slice(3));
          }
      }
    }
    const m = surface(verts, colors);
    m.material.side = T.DoubleSide;
    if (far) {
      m.castShadow = m.receiveShadow = false;
      return;
    }
  }
  scene.fog.density = 0.012;
  const animate = build({
    box,
    tube,
    mesh,
    rock,
    cube,
    instance,
    land,
    rand,
    scene,
  });
  for (let { g, mat, data } of groups.values()) {
    let m = new T.InstancedMesh(g, mat, data.length);
    data.forEach(([mat, c], i) => {
      m.setMatrixAt(i, mat);
      m.setColorAt(i, c);
    });
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }
  const gulls = Array.from({ length: 12 }, () => {
    let g = new T.Group();
    scene.add(g);
    for (let s of [-1, 1]) {
      let m = box(s * 0.56, 0, 0, 1.18, 0.061, 0.26, iron, g);
      m.rotation.y = s * 0.4;
    }
    return g;
  });
  const target = new V(),
    eye = new V(),
    dest = new V(),
    look = new V();
  let yaw = -0.08,
    zoom = 0.65,
    tilt = 0.12,
    which = 0,
    raf,
    drag,
    last = 0,
    flight = null,
    slow = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let wide = false;
  function overview() {
    wide = !wide;
    flight = {
      from: eye.clone(),
      at: target.clone(),
      start: performance.now(),
    };
    aim();
  }
  function aim() {
    if (wide) {
      look.set(330, 0, 0);
      const d = Math.max(490, 965 / camera.aspect);
      dest.set(330, d * 0.872, d * 0.49);
      return;
    }
    let [x, z, h, , size] = sites[which];
    if (which === 2) {
      look.set(230, 13.6, -49);
      const d = 50 * zoom * (camera.aspect < 0.8 ? 0.99 : 1);
      dest.set(230 + sin(yaw) * d, 13.6 + d * tilt, -49 + cos(yaw) * d);
      return;
    }
    if (which === 4) {
      look.set(517, 6.6, 5);
      const d = 35 * zoom * (camera.aspect < 0.8 ? 1.45 : 1);
      dest.set(517 + sin(yaw) * d, 6.6 + d * tilt, 5 + cos(yaw) * d);
      return;
    }
    look.set(x, h + size * 0.51, z);
    const dist = (size + 42) * zoom * (camera.aspect < 0.8 ? 1.26 : 1);
    dest.set(x + sin(yaw) * dist, look.y + dist * tilt, z + cos(yaw) * dist);
  }
  function travel(i) {
    if (which === i && !wide) return;
    wide = false;
    which = i;
    yaw = [-0.08, -0.28, 0.196, -0.12, 0.34, -0.33][i];
    zoom = [0.65, 0.8, 1, 1, 1, 0.85][i];
    tilt = [0.12, 0.13, -0.043, 0.14, -0.044, 0.185][i];
    flight = {
      from: eye.clone(),
      at: target.clone(),
      start: performance.now(),
    };
    aim();
  }
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(min(devicePixelRatio, 1.5));
    renderer.setSize(innerWidth, innerHeight, false);
    aim();
  }
  if (go) {
    travel(go);
    flight = null;
  }
  resize();
  eye.copy(dest);
  target.copy(look);
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (document.hidden || now - last < 30 || canvas.hidden) return;
    if (now - last > 76 && ++slow === 9)
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1));
    last = now;
    if (flight) {
      let t = reduce.matches ? 1 : min(1, (now - flight.start) / 1750),
        u = t * t * (3 - 2 * t);
      eye.lerpVectors(flight.from, dest, u);
      target.lerpVectors(flight.at, look, u);
      eye.y += sin(u * PI) * 43;
      if (t >= 1) flight = null;
    } else {
      eye.lerp(dest, 0.17);
      target.lerp(look, 0.17);
    }
    scene.fog.density = Math.max(
      0.31 / Math.max(eye.y, 52),
      0.0053 / (1 + Math.pow(Math.max(0, eye.y - 30) / 85, 2)),
    );
    ocean.visible =
      zoom > 1.15 || wide || which === 2 || which === 3 || !!flight;
    camera.position.copy(eye);
    camera.lookAt(target);
    light.target.position.copy(target);
    light.position.copy(target).add(new V(-44, 68, 36));
    let t = reduce.matches ? 0 : now * 0.001;
    time.value = t;
    animate(t);
    gulls.forEach((g, i) => {
      let a = t * 0.12 + i * 0.16;
      g.position.set(
        target.x + 40 * sin(a) - 20,
        30 + sin(i * 23) * 5,
        -14 + cos(a) * 18 + i * 1.6,
      );
      g.rotation.y = -a;
      g.children[0].rotation.z = sin(t * 3 + i) * 0.36;
      g.children[1].rotation.z = -g.children[0].rotation.z;
    });
    camera.updateMatrixWorld();
    const points = [];
    for (let el of document.querySelectorAll("[data-site]")) {
      const i = Number(el.dataset.site),
        [x, z, h, , size] = sites[i],
        v = new V(x, h + size + 4, z).project(camera);
      el.hidden =
        (!wide && i === which) ||
        flight !== null ||
        v.z > 1 ||
        Math.abs(v.x) > 0.95 ||
        v.y > 0.67 ||
        (!wide && (v.y < -0.19 || Math.abs(v.x) < 0.24));
      if (wide && !el.hidden)
        points.push(
          [
            ((v.x + 1) * innerWidth) / 2,
            ((1 - v.y) * innerHeight) / 2 + (i % 2 ? 1 : -49),
          ].join(","),
        );
      el.style.left = (v.x + 1) * 50 + "%";
      el.style.top =
        "calc(" +
        (1 - v.y) * 50 +
        "% + " +
        (wide && i % 2 ? 20 : wide ? -30 : 0) +
        "px)";
    }
    if (wide)
      document
        .querySelector(".routeLine polyline")
        ?.setAttribute("points", points.join(" "));
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = flight !== null || !light.shadow.map;
    renderer.render(scene, camera);
  }
  const events = {
    resize,
    pointerdown: (e) => {
      if (!wide && e.target === canvas) {
        drag = e;
        canvas.setPointerCapture(e.pointerId);
      }
    },
    pointerup: () => (drag = null),
    pointercancel: () => (drag = null),
    pointermove: (e) => {
      if (!drag) return;
      yaw -= (e.clientX - drag.clientX) * 0.006;
      tilt = max(
        which === 2 ? -0.045 : which === 4 ? -0.07 : 0.02,
        min(1.1, tilt + (e.clientY - drag.clientY) * 0.004),
      );
      drag = e;
      aim();
    },
    wheel: (e) => {
      if (e.target === canvas) {
        zoom = min(3.3, max(0.42, zoom + e.deltaY * 0.0008));
        aim();
      }
    },
    keydown: (e) => {
      if (wide) return;
      if (canvas.hidden || document.querySelector("dialog[open]")) return;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        zoom = max(0.53, min(3.3, zoom + (e.key === "ArrowUp" ? -0.13 : 0.13)));
        aim();
      }
    },
  };
  for (let k in events) window.addEventListener(k, events[k]);
  raf = requestAnimationFrame(frame);
  return {
    alternate(on) {
      if (which !== 2 && which !== 4) return;
      wide = false;
      if (!on) {
        let i = which;
        which = -1;
        travel(i);
        return;
      }
      yaw = which === 2 ? 0.48 : -0.18;
      zoom = which === 2 ? 1.94 : 1.34;
      tilt = which === 2 ? 0.056 : 0.34;
      flight = {
        from: eye.clone(),
        at: target.clone(),
        start: performance.now(),
      };
      aim();
    },
    overview,
    travel,
    dispose() {
      cancelAnimationFrame(raf);
      for (let k in events) window.removeEventListener(k, events[k]);
      scene.traverse((m) => {
        m.geometry?.dispose();
        m.material?.normalMap?.dispose();
        m.material?.map?.dispose();
        m.material?.dispose();
        if (m.isInstancedMesh) m.dispose();
      });
      ocean.dispose();
      light.shadow.dispose();
      renderer.dispose();
    },
  };
}
