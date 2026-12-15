import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
const noise = `
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){float h=0.,a=.52;for(int i=0;i<6;i++){h+=a*n(p);p=mat2(1.65,-1.23,1.23,1.65)*p;a*=.49;}return h;}
vec3 sun=normalize(vec3(-.58,.61,-1.));
`;
export function weather(scene) {
  const time = { value: 0 };
  const sky = new T.Mesh(
    new T.SphereGeometry(1150, 48, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { time },
      vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,
      fragmentShader:
        noise +
        `
varying vec3 dir;uniform float time;
void main(){
vec3 d=normalize(dir);float h=max(.001,d.y),s=distance(d,sun);
float glare=exp(-s*3.);
vec3 c=mix(vec3(.62,.84,.95),vec3(.035,.33,.78),smoothstep(.0,.39,h));
c+=glare*vec3(.45,.28,.11);
vec2 uv=d.xz/(h+.095)*vec2(.86,1.8)+time*.002;
float cloud=fb(uv+fb(uv*.75));
float edge=fb(uv+vec2(0.,.07));
vec3 col=mix(vec3(1.,1.,.98),vec3(.77,.9,1.),smoothstep(.05,.5,h));
col+=vec3(1.,.55,.24)*(glare+max(0.,edge-cloud)*4.);
c=mix(c,col,smoothstep(.52,.69,cloud)*smoothstep(.02,.16,h));
c+=vec3(1.,.65,.28)*(.024/(s+.006)+4.*(1.-smoothstep(.023,.025,s)));
c+=hash(gl_FragCoord.xy)*.01;
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);
  const r = Reflector.ReflectorShader;
  const ocean = new Reflector(new T.PlaneGeometry(3400, 3400), {
    textureWidth: 768,
    textureHeight: 512,
    multisample: 0,
    shader: {
      ...r,
      vertexShader:
        "varying vec3 pos;" +
        r.vertexShader.replace(
          "vUv =",
          "pos=(modelMatrix*vec4(position,1.)).xyz; vUv =",
        ),
      fragmentShader:
        noise +
        `varying vec3 pos;varying vec4 vUv;uniform float time;uniform sampler2D tDiffuse;
void main(){
vec3 ray=normalize(pos-cameraPosition);
vec2 q=pos.xz*vec2(.8,3.);
float a=n(q+time*.56)+.5*n(2.6*q-time*.65)+.25*n(6.*q+time);
float b=n(q*.5-time*.36);
vec2 uv=vUv.xy/vUv.w+vec2(b-.5,a-.86)*vec2(.024,.065);
vec3 ref=texture2D(tDiffuse,uv).rgb;
float glint=pow(max(0.,dot(normalize(vec3(ray.x+(b-.5)*.18,-ray.y+(a-.86)*.27,ray.z)),sun)),1500.);
vec3 c=mix(vec3(.019,.235,.295)*(.5+a*.45),ref,clamp(.54+ray.y*.98,.18,.62));
c+=glint*vec3(3.,1.85,.77); c=mix(c,vec3(.42,.72,.87),smoothstep(110.,295.,length(pos-cameraPosition)));c=mix(c,vec3(.045,.19,.21)*(.88+.16*a),smoothstep(80.,310.,cameraPosition.y));
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
    },
  });
  ocean.material.uniforms.time = time;
  ocean.rotation.x = -Math.PI / 2;
  scene.add(ocean);
  scene.fog = new T.FogExp2(0xc7e6f1, 0.0048);
  return { time, ocean };
}
