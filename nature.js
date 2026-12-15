import * as T from "three";
// World-space texture projection keeps the texel scale consistent between instances.
export function materials() {
  const maps = new Map(),
    loader = new T.TextureLoader();
  function get(name, type) {
    const key = name + "_" + type;
    if (!maps.has(key)) {
      let tex = loader.load("/materials/" + key + ".jpg");
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      tex.anisotropy = 4;
      if (type === "diff") tex.colorSpace = T.SRGBColorSpace;
      maps.set(key, tex);
    }
    return maps.get(key);
  }
  return function coat(name, scale, amount, vertexColors = false) {
    let mat = new T.MeshStandardMaterial({
      vertexColors,
      roughness: 0.89,
      map: get(name, "diff"),
      normalMap: get(name, "nor_gl"),
      normalScale: new T.Vector2(0.66, 0.66),
    });
    mat.customProgramCacheKey = () => name;
    mat.onBeforeCompile = (s) => {
      s.uniforms.tile = { value: scale };
      s.uniforms.powerTint = { value: amount };
      s.vertexShader =
        "uniform float tile;\n" +
        s.vertexShader.replace(
          "#include <uv_vertex>",
          `
#include <uv_vertex>
vec4 point=vec4(position,1.);
vec3 dir=normal;
#ifdef USE_INSTANCING
point=instanceMatrix*point;
dir=normalize(mat3(instanceMatrix)*normal);
#endif
vec3 w=(modelMatrix*point).xyz;
vec3 a=abs(dir);
vec2 tx=a.y>.65?w.xz:(a.x>a.z?w.zy:w.xy);
vMapUv=tx/tile;vNormalMapUv=vMapUv;
`,
        );
      s.fragmentShader =
        "uniform float powerTint;\n" +
        s.fragmentShader.replace(
          "#include <map_fragment>",
          `
vec3 albedo=texture2D(map,vMapUv).rgb;
diffuseColor.rgb*=mix(vec3(1.),albedo*powerTint,.88);
`,
        );
    };
    return mat;
  };
}
