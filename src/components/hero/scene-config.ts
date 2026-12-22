import * as THREE from 'three';

export type HeroTheme = 'dark' | 'light';
export type HeroLayout = 'desktop' | 'mobile';
export type HeroShot = 'plates' | 'bench' | 'trainer' | 'entrance' | 'ceiling';

/** Fixed editorial cameras for the still renders. */
export const SHOTS: Record<HeroShot, { fov: number; pos: THREE.Vector3; look: THREE.Vector3 }> = {
  plates: { fov: 30, pos: new THREE.Vector3(2.0, 1.62, 0.9), look: new THREE.Vector3(0.62, 1.42, -0.5) },
  bench: { fov: 34, pos: new THREE.Vector3(3.7, 1.15, 2.8), look: new THREE.Vector3(2.0, 0.45, 0.6) },
  trainer: { fov: 44, pos: new THREE.Vector3(-1.7, 1.45, 1.8), look: new THREE.Vector3(-4.4, 1.15, -2.5) },
  entrance: { fov: 46, pos: new THREE.Vector3(0.9, 1.55, 6.6), look: new THREE.Vector3(0.4, 1.35, -1.6) },
  ceiling: { fov: 44, pos: new THREE.Vector3(1.6, 1.6, 2.4), look: new THREE.Vector3(-1.2, 3.1, -3.8) },
};

export interface ThemeLook {
  background: string; fog: [number, number];
  floor: string; floorBase: string; wall: string; slat: string; ceiling: string; outside: string;
  env: number; exposure: number;
  hemiSky: string; hemiGround: string; hemi: [number, number];
  key: [number, number, number]; keyColor: string;
  rim: number; rimColor: string;
  sun: number; window: number; windowColor: string;
  bar: number; barColor: string; barEmissive: number;
  cove: number; brand: number; bloom: number;
}

export const LOOKS: Record<HeroTheme, ThemeLook> = {
  dark: {
    background: '#0b100e', fog: [14, 34],
    floor: '#6a6d69', floorBase: '#0c0d0d', wall: '#3a3f3c', slat: '#7a624a', ceiling: '#161a19', outside: '#3a3d3a',
    env: 0.22, exposure: 1.05,
    hemiSky: '#8fa3b0', hemiGround: '#14110d', hemi: [0.05, 0.22],
    key: [24, 30, 42], keyColor: '#ffdcb0',
    rim: 34, rimColor: '#a9c5d8',
    sun: 0, window: 1.4, windowColor: '#7d9db4',
    bar: 13, barColor: '#ffd8a6', barEmissive: 7,
    cove: 2.4, brand: 3.2, bloom: 0.176,
  },
  light: {
    background: '#e7e2d7', fog: [16, 40],
    floor: '#c4c2bb', floorBase: '#8e8c86', wall: '#ece7dc', slat: '#efe3d0', ceiling: '#f0ece3', outside: '#d8d3c6',
    env: 0.42, exposure: 0.92,
    hemiSky: '#fbf6ec', hemiGround: '#7a7266', hemi: [0.25, 0.55],
    key: [10, 12, 14], keyColor: '#fff2df',
    rim: 10, rimColor: '#fff6e6',
    sun: 6.2, window: 3.2, windowColor: '#eef3f5',
    bar: 3.2, barColor: '#fff1dc', barEmissive: 2.4,
    cove: 0.9, brand: 1.3, bloom: 0.032,
  },
};

export interface CameraPath { fov: number; from: THREE.Vector3; via: THREE.Vector3; to: THREE.Vector3; lookFrom: THREE.Vector3; look: THREE.Vector3; shift: [number, number] }
export const CAMERAS: Record<HeroLayout, CameraPath> = {
  desktop: {
    fov: 33,
    from: new THREE.Vector3(1.55, 1.42, 2.75), via: new THREE.Vector3(3.2, 1.5, 4.9), to: new THREE.Vector3(4.05, 1.52, 7.7),
    lookFrom: new THREE.Vector3(-0.1, 1.32, -1.15), look: new THREE.Vector3(0.55, 1.52, -1.6),
    shift: [-0.2, 0.14],
  },
  mobile: {
    fov: 50,
    from: new THREE.Vector3(1.2, 1.5, 4.3), via: new THREE.Vector3(2.0, 1.58, 6.4), to: new THREE.Vector3(2.4, 1.6, 8.9),
    lookFrom: new THREE.Vector3(0.0, 1.35, -1.15), look: new THREE.Vector3(0.35, 1.62, -1.3),
    shift: [0.02, -0.21],
  },
};

export const GradeShader = {
  uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(1, 1) }, vignette: { value: 0.22 }, grain: { value: 0.022 }, shadowTint: { value: new THREE.Color('#e9f1ef') }, highTint: { value: new THREE.Color('#fff7ea') } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 res; uniform float vignette; uniform float grain; uniform vec3 shadowTint; uniform vec3 highTint;
    varying vec2 vUv;
    float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    void main(){
      vec2 d = vUv - 0.5;
      vec2 off = d * dot(d, d) * 0.004;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c *= mix(shadowTint, highTint, smoothstep(0.05, 0.75, l));
      c *= 1.0 - vignette * smoothstep(0.35, 1.05, length(d * vec2(1.25, 1.0)) * 1.25);
      c += (hash(vUv * res) - 0.5) * grain;
      gl_FragColor = vec4(c, 1.0);
    }`,
};

/** Planar world-space UVs, so maps stay continuous and at true scale across tiles, slats and walls. */
export function worldMapped<T extends THREE.MeshStandardMaterial>(m: T): T {
  m.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <uv_vertex>', `
      vec4 aurW = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        aurW = instanceMatrix * aurW;
      #endif
      aurW = modelMatrix * aurW;
      vec3 aurN = abs(normalize(mat3(modelMatrix) * normal));
      vec2 uv = aurN.y > 0.5 ? aurW.xz : (aurN.x > 0.5 ? aurW.zy : aurW.xy);
      #include <uv_vertex>`);
  };
  m.customProgramCacheKey = () => 'aureon-world-uv';
  return m;
}
