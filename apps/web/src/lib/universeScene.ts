import * as THREE from "three";

export type PlanetKind =
  | "mercury"
  | "venus"
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune";

export interface CelestialTelemetry {
  id: string;
  kind: PlanetKind | "sun" | "blackhole";
  name: string;
  classification: string;
  diameterLabel: string;
  distanceLabel: string;
  fact: string;
  accentColor: string;
}

export interface PlanetConfig extends CelestialTelemetry {
  kind: PlanetKind;
  ratioToEarth: number;
  orbitRadius: number;
  orbitTiltX: number;
  orbitTiltZ: number;
  size: number;
  speed: number;
  spinSpeed: number;
  phase: number;
  baseColor: string;
  accentColor: string;
  rimColor: string;
  roughness: number;
  metalness: number;
  tilt: number;
  ringType?: "saturn" | "uranus";
  atmosphereColor?: string;
}

// Visual reference Earth radius for crisp silhouette while preserving strict size hierarchy:
// Jupiter > Saturn > Uranus > Neptune > Earth > Venus > Mars > Mercury
export const EARTH_RADIUS = 0.23;
export const SUN_RADIUS = 1.14;
export const OUTERMOST_ORBIT_RADIUS = 13.8;

const ASTEROID_COUNT = 360;
const GALAXY_RADIUS = 23;
const STREAM_SAMPLE_STEPS = 240;

export const SUN_TELEMETRY: CelestialTelemetry = {
  id: "sun",
  kind: "sun",
  name: "Sun",
  classification: "G-Type Main-Sequence Star",
  diameterLabel: "1,392,700 km (109× Earth)",
  distanceLabel: "System Center · 0 AU",
  fact: "Carries the entire Solar System along a 230-million-year galactic orbit around the Milky Way",
  accentColor: "#ffb86c",
};

export const BLACK_HOLE_TELEMETRY: CelestialTelemetry = {
  id: "blackhole",
  kind: "blackhole",
  name: "Sagittarius A*",
  classification: "Milky Way Galactic Core",
  diameterLabel: "4M Solar Masses",
  distanceLabel: "Deep Space · Galactic Center",
  fact: "Supermassive black hole anchoring the Milky Way spiral arms with extreme gravitational lensing",
  accentColor: "#f2c572",
};

export const PLANETS: PlanetConfig[] = [
  {
    id: "mercury",
    kind: "mercury",
    name: "Mercury",
    classification: "Terrestrial Planet",
    diameterLabel: "4,879 km (0.38× Earth)",
    distanceLabel: "57.9M km (0.39 AU)",
    fact: "Swings from 430°C in sunlight to -180°C at night without a thick atmosphere",
    ratioToEarth: 0.38,
    orbitRadius: 2.04,
    orbitTiltX: 0.082,
    orbitTiltZ: -0.042,
    size: 0.12,
    speed: 0.92,
    spinSpeed: 0.08,
    phase: 3.18,
    baseColor: "#dad3c8",
    accentColor: "#8c847a",
    rimColor: "#e6dfd5",
    roughness: 0.74,
    metalness: 0.12,
    tilt: 0.03,
    atmosphereColor: "#e2dbd0",
  },
  {
    id: "venus",
    kind: "venus",
    name: "Venus",
    classification: "Terrestrial Planet",
    diameterLabel: "12,104 km (0.95× Earth)",
    distanceLabel: "108.2M km (0.72 AU)",
    fact: "Spins backward under a dense CO₂ atmosphere hotter than Mercury",
    ratioToEarth: 0.95,
    orbitRadius: 2.74,
    orbitTiltX: -0.044,
    orbitTiltZ: 0.048,
    size: 0.2,
    speed: 0.68,
    spinSpeed: -0.07,
    phase: 5.75,
    baseColor: "#f6d799",
    accentColor: "#cd8b42",
    rimColor: "#f9cf7f",
    roughness: 0.46,
    metalness: 0.06,
    tilt: 0.05,
    atmosphereColor: "#fbd68b",
  },
  {
    id: "earth",
    kind: "earth",
    name: "Earth",
    classification: "Terrestrial Planet",
    diameterLabel: "12,742 km (1.00× Earth)",
    distanceLabel: "149.6M km (1.00 AU)",
    fact: "Orbits the Sun at 107,000 km/h while traveling with the Solar System through the Milky Way",
    ratioToEarth: 1.0,
    orbitRadius: 3.54,
    orbitTiltX: 0.018,
    orbitTiltZ: -0.024,
    size: EARTH_RADIUS,
    speed: 0.52,
    spinSpeed: 0.42,
    phase: 1.25,
    baseColor: "#2e84f0",
    accentColor: "#46a35e",
    rimColor: "#72c8ff",
    roughness: 0.42,
    metalness: 0.08,
    tilt: 0.41,
    atmosphereColor: "#78cbff",
  },
  {
    id: "mars",
    kind: "mars",
    name: "Mars",
    classification: "Terrestrial Planet",
    diameterLabel: "6,779 km (0.53× Earth)",
    distanceLabel: "227.9M km (1.52 AU)",
    fact: "Home to Olympus Mons, the tallest planetary volcano at 21.9 km high",
    ratioToEarth: 0.53,
    orbitRadius: 4.36,
    orbitTiltX: -0.036,
    orbitTiltZ: -0.048,
    size: 0.15,
    speed: 0.4,
    spinSpeed: 0.4,
    phase: 0.42,
    baseColor: "#ef7040",
    accentColor: "#9c3418",
    rimColor: "#f78d62",
    roughness: 0.64,
    metalness: 0.08,
    tilt: 0.44,
    atmosphereColor: "#f59069",
  },
  {
    id: "jupiter",
    kind: "jupiter",
    name: "Jupiter",
    classification: "Gas Giant",
    diameterLabel: "139,820 km (11.21× Earth)",
    distanceLabel: "778.5M km (5.20 AU)",
    fact: "Its Great Red Spot is a towering anticyclonic storm wider than Earth",
    ratioToEarth: 11.21,
    orbitRadius: 6.85,
    orbitTiltX: 0.026,
    orbitTiltZ: 0.032,
    size: 0.82,
    speed: 0.22,
    spinSpeed: 0.72,
    phase: 2.55,
    baseColor: "#ead1ab",
    accentColor: "#b86437",
    rimColor: "#e6b079",
    roughness: 0.48,
    metalness: 0.05,
    tilt: 0.055,
  },
  {
    id: "saturn",
    kind: "saturn",
    name: "Saturn",
    classification: "Gas Giant",
    diameterLabel: "116,460 km (9.45× Earth)",
    distanceLabel: "1,434M km (9.58 AU)",
    fact: "Less dense than liquid water and encircled by vast icy ring systems",
    ratioToEarth: 9.45,
    orbitRadius: 9.85,
    orbitTiltX: -0.052,
    orbitTiltZ: 0.042,
    size: 0.68,
    speed: 0.15,
    spinSpeed: 0.66,
    phase: 0.78,
    baseColor: "#f0d9a6",
    accentColor: "#b59258",
    rimColor: "#ebce8b",
    roughness: 0.48,
    metalness: 0.06,
    tilt: 0.466,
    ringType: "saturn",
  },
  {
    id: "uranus",
    kind: "uranus",
    name: "Uranus",
    classification: "Ice Giant",
    diameterLabel: "50,724 km (4.01× Earth)",
    distanceLabel: "2,871M km (19.22 AU)",
    fact: "Tilts 97.8° on its side, rolling around the Sun with 42-year polar seasons",
    ratioToEarth: 4.01,
    orbitRadius: 12.25,
    orbitTiltX: 0.042,
    orbitTiltZ: -0.052,
    size: 0.42,
    speed: 0.105,
    spinSpeed: -0.45,
    phase: 1.92,
    baseColor: "#8aeaf4",
    accentColor: "#46b1c2",
    rimColor: "#92eff8",
    roughness: 0.42,
    metalness: 0.1,
    tilt: 1.706,
    ringType: "uranus",
    atmosphereColor: "#90f2fc",
  },
  {
    id: "neptune",
    kind: "neptune",
    name: "Neptune",
    classification: "Ice Giant",
    diameterLabel: "49,244 km (3.88× Earth)",
    distanceLabel: "4,495M km (30.05 AU)",
    fact: "Generates supersonic methane winds racing faster than 2,000 km/h",
    ratioToEarth: 3.88,
    orbitRadius: 13.8,
    orbitTiltX: -0.032,
    orbitTiltZ: 0.036,
    size: 0.4,
    speed: 0.08,
    spinSpeed: 0.48,
    phase: 3.56,
    baseColor: "#366bef",
    accentColor: "#173799",
    rimColor: "#6b9aff",
    roughness: 0.4,
    metalness: 0.12,
    tilt: 0.494,
    atmosphereColor: "#669aff",
  },
];

const NOISE_GLSL = /* glsl */ `
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p = p * 2.08 + vec3(13.1, 7.4, 5.7);
      a *= 0.5;
    }
    return v * 0.5 + 0.5;
  }
`;

const SUN_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;

  void main() {
    vPos = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SUN_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uHighlight;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;

  ${NOISE_GLSL}

  void main() {
    vec3 p = normalize(vPos) * 4.2;
    float n1 = fbm(p + vec3(uTime * 0.07, -uTime * 0.04, uTime * 0.05));
    float n2 = fbm(p * 2.15 + vec3(-uTime * 0.1, uTime * 0.06, -uTime * 0.04) + n1 * 1.3);
    float granules = fbm(p * 6.5 + vec3(uTime * 0.04));
    float spots = smoothstep(0.24, 0.08, fbm(p * 1.45 + vec3(4.2, -1.7, 2.9)));

    float heat = clamp(n2 * 0.72 + n1 * 0.34 + granules * 0.18 - spots * 0.45 - 0.06, 0.0, 1.0);

    vec3 deepEmber = vec3(0.42, 0.04, 0.003);
    vec3 orangePlasma = vec3(1.38, 0.24, 0.014);
    vec3 goldCore = vec3(1.92, 0.68, 0.09);
    vec3 whiteHot = vec3(2.42, 1.48, 0.56);

    vec3 col = mix(deepEmber, orangePlasma, smoothstep(0.08, 0.42, heat));
    col = mix(col, goldCore, smoothstep(0.36, 0.68, heat));
    col = mix(col, whiteHot, smoothstep(0.66, 0.94, heat));

    float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
    float rim = pow(1.0 - ndotv, 2.05);
    col += vec3(1.75, 0.48, 0.06) * rim * (0.9 + uHighlight * 0.45);
    col *= mix(0.86, 1.25, pow(ndotv, 0.38));

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Grand Milky Way Volumetric Spiral Arm + Dust Rift + Galactic Core Shader
const GALAXY_DISC_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GALAXY_DISC_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm2(vec2 p) {
    float v = 0.0;
    v += 0.55 * vnoise(p);
    v += 0.3 * vnoise(p * 2.13 + vec2(7.3, 11.7));
    v += 0.15 * vnoise(p * 4.41 + vec2(19.1, 3.9));
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r >= 1.0) discard;

    // Leave crisp dark room inside core so galactic Black Hole shadow & tilted disk pop cleanly
    float holeMask = smoothstep(0.04, 0.125, r);
    if (holeMask <= 0.002) discard;

    float radialEnvelope = smoothstep(1.0, 0.28, r);
    float ang = atan(p.y, p.x);

    float warp = fbm2(p * 3.4 + vec2(uTime * 0.008)) * 0.85 - 0.42;
    float spiralLog = log(1.0 + r * 6.8) * 3.7;

    float armA = pow(0.5 + 0.5 * cos(2.0 * (ang - spiralLog) + warp), 2.35);
    float armB = pow(0.5 + 0.5 * cos(4.0 * (ang - spiralLog * 0.92 + 0.54) + warp * 1.2), 3.0) * 0.52;
    float fineCloud = fbm2(vec2(cos(ang - spiralLog) * 3.8, sin(ang - spiralLog) * 3.8) + r * 4.6);
    float dustLane = smoothstep(0.24, 0.78, fbm2(p * 7.6 + vec2(warp * 0.6)));

    float coreBulge = exp(-pow(max(0.0, r - 0.085) * 5.2, 2.0)) * 0.62;
    float midGlow = exp(-r * 3.8) * 0.34;
    float spiralBody = (armA + armB) * (0.48 + 0.72 * fineCloud) * smoothstep(0.065, 0.24, r);
    spiralBody *= (0.64 + 0.36 * dustLane);

    vec3 warmCreamGold = vec3(1.12, 0.88, 0.54);
    vec3 warmGold = vec3(0.98, 0.62, 0.22);
    vec3 champagneSilver = vec3(0.76, 0.78, 0.88);
    vec3 outerBlue = vec3(0.32, 0.58, 1.08);

    vec3 armColor = mix(warmGold, champagneSilver, smoothstep(0.16, 0.46, r));
    armColor = mix(armColor, outerBlue, smoothstep(0.42, 0.84, r));
    vec3 bulgeColor = mix(warmGold, warmCreamGold, smoothstep(0.18, 0.06, r));

    vec3 col = armColor * (spiralBody * 0.76 + midGlow * 0.38) + bulgeColor * coreBulge;
    float alpha = clamp((spiralBody * 0.5 + midGlow * 0.3 + coreBulge * 0.52) * radialEnvelope * holeMask, 0.0, 0.72);

    if (alpha <= 0.003) discard;
    gl_FragColor = vec4(col, alpha * uOpacity);
  }
`;

// Black hole lensing + camera-aligned Einstein arches + relativistic photon sphere
const BH_LENSING_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BH_LENSING_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uHighlight;
  uniform float uRoll;
  varying vec2 vUv;

  ${NOISE_GLSL}

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Match 3D bhShadowMesh radius (0.68 / 3.6 = 0.189)
    float shadowR = 0.189;
    if (r < shadowR * 0.96) discard;

    float c = cos(-uRoll);
    float s = sin(-uRoll);
    vec2 pt = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
    float ang = atan(pt.y, pt.x);

    float photonDist = abs(r - shadowR * 1.018);
    float photonRing = exp(-photonDist * photonDist * 4200.0) * 2.25;
    float innerEinstein = exp(-pow((r - shadowR * 1.075) / 0.024, 2.0)) * 0.95;

    float doppler = clamp(0.78 - pt.x / max(r, 0.001) * 0.42, 0.38, 1.34);

    float northMask = smoothstep(0.02, 0.52, pt.y / max(r, 0.001));
    float southMask = smoothstep(0.04, 0.58, -pt.y / max(r, 0.001));
    float upperArch = exp(-pow((r - shadowR * 1.34) / 0.138, 2.0)) * northMask * 1.18;
    float lowerArch = exp(-pow((r - shadowR * 1.2) / 0.088, 2.0)) * southMask * 0.74;

    float arcSwirlA = fbm(vec3(ang * 2.8 - uTime * 0.38, r * 16.0, uTime * 0.1));
    float arcSwirlB = fbm(vec3(ang * 5.2 - uTime * 0.55, r * 28.0, 2.4 - uTime * 0.08));
    float filaments = 0.44 + 0.78 * arcSwirlA * (0.65 + 0.55 * arcSwirlB);
    float lensedDisk = (upperArch + lowerArch) * filaments;

    float distCorona = exp(-max(0.0, r - shadowR) * 4.2) * 0.46;
    float einsteinGlow = exp(-pow((r - shadowR * 1.92) / 0.14, 2.0)) * 0.12;
    float outerFade = smoothstep(1.0, 0.5, r);

    vec3 whiteHot = vec3(1.54, 1.4, 1.18);
    vec3 goldPlasma = vec3(1.36, 0.92, 0.42);
    vec3 copperOuter = vec3(0.84, 0.48, 0.22);
    vec3 spaceSilver = vec3(0.54, 0.7, 0.96);

    vec3 col = mix(copperOuter, goldPlasma, clamp(lensedDisk * 0.92, 0.0, 1.0));
    col = mix(col, whiteHot, clamp((photonRing + innerEinstein) * 0.55, 0.0, 1.0));
    col += spaceSilver * (distCorona * 0.35 + einsteinGlow * 0.75);

    float boost = 1.0 + uHighlight * 0.55;
    float alpha = (photonRing + innerEinstein + lensedDisk + distCorona + einsteinGlow) * doppler * outerFade * boost;
    alpha *= smoothstep(shadowR * 0.96, shadowR * 1.01, r);

    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col * doppler * boost, clamp(alpha, 0.0, 1.0));
  }
`;

// 3D Keplerian Accretion Disk Shader inside Milky Way core
const BH_DISK_VERTEX_SHADER = /* glsl */ `
  varying vec2 vLocalPos;
  void main() {
    vLocalPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BH_DISK_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uInnerR;
  uniform float uOuterR;
  uniform float uHighlight;
  varying vec2 vLocalPos;

  ${NOISE_GLSL}

  void main() {
    float r = length(vLocalPos);
    float t = clamp((r - uInnerR) / (uOuterR - uInnerR), 0.0, 1.0);
    if (t <= 0.0 || t >= 1.0) discard;

    float ang = atan(vLocalPos.y, vLocalPos.x);
    float shear = uTime * (1.35 / pow(t + 0.2, 1.4));
    float pAng = ang + shear;

    float rings = 0.5 + 0.5 * sin(t * 58.0 + snoise(vec3(cos(pAng) * 2.4, sin(pAng) * 2.4, t * 9.0)) * 3.1);
    float plasma = fbm(vec3(cos(pAng) * (3.2 - t * 1.5), sin(pAng) * (3.2 - t * 1.5), t * 6.5));
    float gaps = smoothstep(0.18, 0.52, fbm(vec3(t * 14.0, sin(pAng), cos(pAng))));

    float innerPeak = smoothstep(0.0, 0.1, t) * pow(1.0 - t, 1.4);
    float iscoRim = exp(-pow(t - 0.06, 2.0) * 210.0) * 1.15;
    float doppler = clamp(0.82 - cos(ang - 0.35) * 0.4, 0.38, 1.38);

    vec3 whiteHot = vec3(1.78, 1.58, 1.24);
    vec3 goldAmber = vec3(1.36, 0.88, 0.36);
    vec3 rustDust = vec3(0.72, 0.38, 0.2);
    vec3 silverOuter = vec3(0.56, 0.68, 0.92);

    vec3 col = mix(whiteHot, goldAmber, smoothstep(0.05, 0.34, t));
    col = mix(col, rustDust, smoothstep(0.32, 0.72, t));
    col = mix(col, silverOuter, smoothstep(0.68, 1.0, t));

    float density = innerPeak * (0.58 + 0.74 * rings * plasma * (0.55 + 0.45 * gaps)) + iscoRim * 0.78;
    float alpha = clamp(density * doppler * 1.5 * (1.0 + uHighlight * 0.45), 0.0, 0.96);
    if (alpha <= 0.005) discard;

    gl_FragColor = vec4(col * doppler * 1.25 * (1.0 + uHighlight * 0.42), alpha);
  }
`;

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.8);
    gl_FragColor = vec4(uColor, fresnel * uIntensity);
  }
`;

// Planetary orbit ring with directional golden comet trail behind each planet
const ORBIT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vLocalPos;

  void main() {
    vLocalPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ORBIT_FRAGMENT_SHADER = /* glsl */ `
  uniform float uInnerR;
  uniform float uOuterR;
  uniform float uOpacity;
  uniform float uPlanetAngle;
  uniform float uTrailStrength;
  uniform vec3 uColor;
  uniform vec3 uTrailColor;
  varying vec2 vLocalPos;

  void main() {
    float dist = length(vLocalPos);
    float mid = (uInnerR + uOuterR) * 0.5;
    float halfW = (uOuterR - uInnerR) * 0.5;
    float d = abs(dist - mid);

    float coreLine = 1.0 - smoothstep(halfW * 0.06, halfW * 0.34, d);
    float haloEdge = 1.0 - smoothstep(0.0, halfW, d);

    // For RingGeometry rotated -PI/2 around X, local (x, y) corresponds to (cos(a)*r, -sin(a)*r)
    float ringAngle = atan(-vLocalPos.y, vLocalPos.x);
    float diff = mod(uPlanetAngle - ringAngle, 6.28318530718);
    float arcTrail = pow(smoothstep(2.25, 0.0, diff), 1.95) * smoothstep(0.0, 0.035, diff);
    float leadHead = exp(-pow(min(diff, 6.28318530718 - diff) / 0.055, 2.0)) * 0.42;

    float alpha = coreLine * uOpacity + haloEdge * (arcTrail * 0.78 + leadHead) * uTrailStrength;
    if (alpha <= 0.005) discard;

    vec3 col = mix(uColor, uTrailColor, clamp(arcTrail * 1.15 + leadHead, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

// Merged GPU Particle Shader for Golden Orbital Trails behind all 8 planets (single draw call)
const ORBIT_TRAIL_VERTEX_SHADER = /* glsl */ `
  attribute float aPlanetIdx;
  attribute float aLagAngle;
  attribute float aRadialOffset;
  attribute float aVertOffset;
  attribute float aSize;
  attribute float aPhase;
  attribute float aDecay;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uOrbitScale;
  uniform float uPlanetAngles[8];
  uniform float uOrbitRadii[8];
  uniform vec4 uOrbitQuats[8];

  varying vec3 vColor;
  varying float vAlpha;

  void fetchPlanetParams(int idx, out float angle, out float radius, out vec4 quat) {
    if (idx == 0) { angle = uPlanetAngles[0]; radius = uOrbitRadii[0]; quat = uOrbitQuats[0]; }
    else if (idx == 1) { angle = uPlanetAngles[1]; radius = uOrbitRadii[1]; quat = uOrbitQuats[1]; }
    else if (idx == 2) { angle = uPlanetAngles[2]; radius = uOrbitRadii[2]; quat = uOrbitQuats[2]; }
    else if (idx == 3) { angle = uPlanetAngles[3]; radius = uOrbitRadii[3]; quat = uOrbitQuats[3]; }
    else if (idx == 4) { angle = uPlanetAngles[4]; radius = uOrbitRadii[4]; quat = uOrbitQuats[4]; }
    else if (idx == 5) { angle = uPlanetAngles[5]; radius = uOrbitRadii[5]; quat = uOrbitQuats[5]; }
    else if (idx == 6) { angle = uPlanetAngles[6]; radius = uOrbitRadii[6]; quat = uOrbitQuats[6]; }
    else { angle = uPlanetAngles[7]; radius = uOrbitRadii[7]; quat = uOrbitQuats[7]; }
  }

  vec3 rotateByQuat(vec3 v, vec4 q) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
  }

  void main() {
    int idx = int(aPlanetIdx + 0.5);
    float baseAng;
    float baseRad;
    vec4 q;
    fetchPlanetParams(idx, baseAng, baseRad, q);

    float theta = baseAng - aLagAngle;
    float shimmer = sin(uTime * 1.65 + aPhase) * 0.015;
    float r = (baseRad + aRadialOffset + shimmer) * uOrbitScale;
    vec3 localPos = vec3(cos(theta) * r, aVertOffset * uOrbitScale, sin(theta) * r);
    vec3 worldPos = rotateByQuat(localPos, q);

    vec4 mvPos = modelViewMatrix * vec4(worldPos, 1.0);
    vColor = aColor;
    vAlpha = aDecay * (0.68 + 0.32 * sin(uTime * 2.1 + aPhase));

    float distScale = 98.0 / max(18.0, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * distScale, 1.1, 8.5);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ORBIT_TRAIL_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float core = exp(-d * d * 20.0);
    float halo = smoothstep(0.5, 0.05, d) * 0.45;
    gl_FragColor = vec4(vColor, clamp((core + halo) * vAlpha, 0.0, 1.0));
  }
`;

// Golden Galactic Stream Filament Shader connecting Solar System & Milky Way
const GALACTIC_STREAM_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const GALACTIC_STREAM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  uniform vec3 uPulseColor;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float edgeFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
    float coreMask = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.65);

    float waveA = 0.5 + 0.5 * sin(vUv.x * 26.0 - uTime * 1.15);
    float waveB = 0.5 + 0.5 * sin(vUv.x * 11.0 - uTime * 0.65 + 1.4);
    float pulse = pow(waveA, 3.0) * 0.65 + waveB * 0.35;

    vec3 col = mix(uColor, uPulseColor, pulse * 0.85);
    float alpha = edgeFade * coreMask * uOpacity * (0.62 + 0.68 * pulse);
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

const STAR_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uBaseOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointSize;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.65 + 0.35 * sin(uTime * aSpeed + aPhase);
    vAlpha = uBaseOpacity * twinkle;
    float distScale = 112.0 / max(18.0, -mvPosition.z);
    vPointSize = clamp(aSize * uPixelRatio * distScale, 1.05, 13.5);
    gl_PointSize = vPointSize;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointSize;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    float halo = smoothstep(0.5, 0.04, d) * 0.5;

    float spikeMask = clamp((vPointSize - 4.5) / 5.2, 0.0, 1.0);
    float spikeH = exp(-abs(uv.y) * 22.0) * exp(-abs(uv.x) * 4.4);
    float spikeV = exp(-abs(uv.x) * 22.0) * exp(-abs(uv.y) * 4.4);
    float spikes = (spikeH + spikeV) * spikeMask * 0.72;

    gl_FragColor = vec4(vColor, clamp((core + halo + spikes) * vAlpha, 0.0, 1.0));
  }
`;

function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createRadialGlowTexture(stops: Array<[number, string]>): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAnamorphicFlareTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    const hGrad = ctx.createLinearGradient(0, 0, w, 0);
    hGrad.addColorStop(0.0, "rgba(255, 165, 66, 0.0)");
    hGrad.addColorStop(0.24, "rgba(255, 178, 84, 0.16)");
    hGrad.addColorStop(0.42, "rgba(255, 224, 152, 0.62)");
    hGrad.addColorStop(0.5, "rgba(255, 246, 224, 0.92)");
    hGrad.addColorStop(0.58, "rgba(255, 224, 152, 0.62)");
    hGrad.addColorStop(0.76, "rgba(255, 178, 84, 0.16)");
    hGrad.addColorStop(1.0, "rgba(255, 165, 66, 0.0)");

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, 0.16);
    ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, -h * 2, w, h * 5);
    ctx.restore();

    const vMask = ctx.createLinearGradient(0, 0, 0, h);
    vMask.addColorStop(0, "rgba(0,0,0,0)");
    vMask.addColorStop(0.35, "rgba(255,255,255,0.65)");
    vMask.addColorStop(0.5, "rgba(255,255,255,1)");
    vMask.addColorStop(0.65, "rgba(255,255,255,0.65)");
    vMask.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = vMask;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createNebulaTexture(seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = createMulberry32(seed);
  if (ctx) {
    for (let i = 0; i < 32; i++) {
      const cx = size * (0.22 + rand() * 0.56);
      const cy = size * (0.22 + rand() * 0.56);
      const rx = size * (0.1 + rand() * 0.24);
      const ry = rx * (0.35 + rand() * 0.55);
      const rot = rand() * Math.PI;
      const alpha = 0.045 + rand() * 0.075;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      g.addColorStop(0.45, `rgba(205, 224, 255, ${alpha * 0.42})`);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpiralGalaxyTexture(
  seed: number,
  coreColorHex: string,
  armColorHex: string
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = createMulberry32(seed);

  if (ctx) {
    const c = size / 2;
    const coreCol = new THREE.Color(coreColorHex);
    const armCol = new THREE.Color(armColorHex);
    const toRgba = (col: THREE.Color, a: number) =>
      `rgba(${Math.round(col.r * 255)}, ${Math.round(col.g * 255)}, ${Math.round(col.b * 255)}, ${a})`;

    const halo = ctx.createRadialGradient(c, c, 0, c, c, c * 0.94);
    halo.addColorStop(0, toRgba(coreCol, 0.56));
    halo.addColorStop(0.22, toRgba(coreCol, 0.24));
    halo.addColorStop(0.55, toRgba(armCol, 0.1));
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, size, size);

    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(0.45);
    ctx.scale(1.45, 0.78);
    const bulge = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.17);
    bulge.addColorStop(0, "rgba(255, 248, 236, 0.62)");
    bulge.addColorStop(0.5, toRgba(coreCol, 0.28));
    bulge.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = bulge;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.17, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    for (let arm = 0; arm < 2; arm++) {
      const baseAngle = arm * Math.PI;
      for (let step = 0; step < 52; step++) {
        const t = step / 52;
        const r = size * (0.05 + t * 0.41);
        const theta = baseAngle + t * 3.3;
        const x = c + Math.cos(theta) * r;
        const y = c + Math.sin(theta) * r;
        const puffR = size * (0.055 + t * 0.068);
        const col = coreCol.clone().lerp(armCol, Math.min(1, t * 1.4));
        const a = (1 - t) * 0.085 + 0.014;

        const g = ctx.createRadialGradient(x, y, 0, x, y, puffR);
        g.addColorStop(0, toRgba(col, a));
        g.addColorStop(0.55, toRgba(armCol, a * 0.38));
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, puffR, 0, Math.PI * 2);
        ctx.fill();

        if (step % 4 === 0) {
          const kx = x + (rand() - 0.5) * puffR * 0.65;
          const ky = y + (rand() - 0.5) * puffR * 0.65;
          const kr = 3 + rand() * 5;
          const kg = ctx.createRadialGradient(kx, ky, 0, kx, ky, kr);
          kg.addColorStop(0, `rgba(218, 234, 255, ${(1 - t) * 0.24})`);
          kg.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = kg;
          ctx.beginPath();
          ctx.arc(kx, ky, kr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEarthCloudTexture(seed: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const rand = createMulberry32(seed);

  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) {
      const cx = rand() * w;
      const cy = 28 + rand() * (h - 56);
      const rx = 22 + rand() * 68;
      const ry = 5 + rand() * 14;
      const tilt = (rand() - 0.5) * 0.35;
      const alpha = 0.22 + rand() * 0.42;

      const drawPatch = (ox: number) => {
        ctx.save();
        ctx.translate(ox, cy);
        ctx.rotate(tilt);
        const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        grad.addColorStop(0.65, `rgba(240, 247, 255, ${alpha * 0.45})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = grad;
        ctx.scale(1, ry / rx);
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      drawPatch(cx);
      if (cx + rx > w) drawPatch(cx - w);
      if (cx - rx < 0) drawPatch(cx + w);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createMoonTexture(seed: number): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const rand = createMulberry32(seed);

  if (ctx) {
    ctx.fillStyle = "#bcc0c8";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 14; i++) {
      const cx = rand() * w;
      const cy = 35 + rand() * (h - 70);
      const rx = 18 + rand() * 44;
      const ry = 12 + rand() * 28;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(88, 92, 102, 0.44)";
      ctx.fill();
    }

    for (let i = 0; i < 85; i++) {
      const cx = rand() * w;
      const cy = rand() * h;
      const r = 2 + rand() * 9;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? "rgba(70, 74, 82, 0.4)" : "rgba(228, 232, 238, 0.28)";
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

interface PlanetMaps {
  map: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
}

function createPlanetMaps(
  cfg: PlanetConfig,
  seed: number,
  track: <T extends { dispose: () => void }>(item: T) => T
): PlanetMaps {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext("2d");

  let roughCanvas: HTMLCanvasElement | null = null;
  let rctx: CanvasRenderingContext2D | null = null;
  if (cfg.kind === "earth") {
    roughCanvas = document.createElement("canvas");
    roughCanvas.width = w;
    roughCanvas.height = h;
    rctx = roughCanvas.getContext("2d");
  }

  const rand = createMulberry32(seed * 911 + 17);

  if (ctx) {
    const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0, cfg.accentColor);
    baseGrad.addColorStop(0.26, cfg.baseColor);
    baseGrad.addColorStop(0.5, cfg.baseColor);
    baseGrad.addColorStop(0.74, cfg.baseColor);
    baseGrad.addColorStop(1, cfg.accentColor);
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    if (bctx) {
      bctx.fillStyle = "#808080";
      bctx.fillRect(0, 0, w, h);
    }

    if (cfg.kind === "earth") {
      const oceanGrad = ctx.createLinearGradient(0, 0, w, h);
      oceanGrad.addColorStop(0, "#0f4294");
      oceanGrad.addColorStop(0.35, "#1967c2");
      oceanGrad.addColorStop(0.7, "#1355ab");
      oceanGrad.addColorStop(1, "#0f4294");
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, w, h);

      if (rctx) {
        rctx.fillStyle = "#363636";
        rctx.fillRect(0, 0, w, h);
      }

      const continentalMasses = [
        [185, 165, 96, 62],
        [255, 232, 68, 86],
        [470, 146, 134, 72],
        [525, 250, 82, 98],
        [720, 178, 144, 82],
        [810, 314, 78, 54],
      ];

      continentalMasses.forEach(([cx, cy, rx, ry], idx) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * 1.12, ry * 1.12, idx * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(32, 132, 188, 0.38)";
        ctx.fill();

        for (let j = 0; j < 7; j++) {
          const ox = cx + (rand() - 0.5) * rx * 0.9;
          const oy = cy + (rand() - 0.5) * ry * 0.85;
          const crx = rx * (0.28 + rand() * 0.38);
          const cry = ry * (0.28 + rand() * 0.38);
          const rot = rand() * Math.PI;
          ctx.beginPath();
          ctx.ellipse(ox, oy, crx, cry, rot, 0, Math.PI * 2);
          ctx.fillStyle = j % 3 === 0 ? "#62ad68" : "#3f9054";
          ctx.fill();

          if (bctx) {
            bctx.beginPath();
            bctx.ellipse(ox, oy, crx, cry, rot, 0, Math.PI * 2);
            bctx.fillStyle = "#b8b8b8";
            bctx.fill();
          }

          if (rctx) {
            rctx.beginPath();
            rctx.ellipse(ox, oy, crx, cry, rot, 0, Math.PI * 2);
            rctx.fillStyle = "#cfcfcf";
            rctx.fill();
          }
        }

        ctx.beginPath();
        ctx.ellipse(cx + rx * 0.14, cy + ry * 0.08, rx * 0.44, ry * 0.34, idx * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(176, 152, 96, 0.62)";
        ctx.fill();
      });

      ctx.fillStyle = "rgba(238, 247, 255, 0.92)";
      ctx.fillRect(0, 0, w, 30);
      ctx.fillRect(0, h - 34, w, 34);
      if (rctx) {
        rctx.fillStyle = "#989898";
        rctx.fillRect(0, 0, w, 30);
        rctx.fillRect(0, h - 34, w, 34);
      }
    } else if (cfg.kind === "jupiter") {
      const belts = [
        { stop: 0.0, color: "#7f6c5a" },
        { stop: 0.12, color: "#c49464" },
        { stop: 0.22, color: "#f2e1c4" },
        { stop: 0.33, color: "#a4532c" },
        { stop: 0.44, color: "#f6ebd4" },
        { stop: 0.5, color: "#efd7b0" },
        { stop: 0.6, color: "#b66135" },
        { stop: 0.72, color: "#f2dec0" },
        { stop: 0.84, color: "#9c6b48" },
        { stop: 1.0, color: "#736355" },
      ];
      const beltGrad = ctx.createLinearGradient(0, 0, 0, h);
      belts.forEach((b) => beltGrad.addColorStop(b.stop, b.color));
      ctx.fillStyle = beltGrad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 64; i++) {
        const y = rand() * h;
        const bh = 2 + rand() * 8;
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(255, 246, 232, 0.18)" : "rgba(104, 46, 20, 0.2)";
        ctx.fillRect(0, y, w, bh);
      }

      for (let i = 0; i < 55; i++) {
        const cx = rand() * w;
        const cy = 44 + rand() * (h - 88);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 24 + rand() * 44, 4 + rand() * 7, 0, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? "rgba(255, 246, 232, 0.22)" : "rgba(128, 56, 24, 0.18)";
        ctx.fill();
      }

      const grsX = w * 0.62;
      const grsY = h * 0.63;
      ctx.beginPath();
      ctx.ellipse(grsX, grsY, 64, 34, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244, 214, 184, 0.45)";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(grsX, grsY, 52, 27, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#c44525";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(grsX, grsY, 34, 17, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#e26e45";
      ctx.fill();
    } else if (cfg.kind === "saturn") {
      const saturnBelts = [
        { stop: 0.0, color: "#9f8e6d" },
        { stop: 0.16, color: "#cfb078" },
        { stop: 0.34, color: "#f3e2b8" },
        { stop: 0.5, color: "#f7eccb" },
        { stop: 0.66, color: "#dfc086" },
        { stop: 0.85, color: "#c29f64" },
        { stop: 1.0, color: "#8e7f63" },
      ];
      const beltGrad = ctx.createLinearGradient(0, 0, 0, h);
      saturnBelts.forEach((b) => beltGrad.addColorStop(b.stop, b.color));
      ctx.fillStyle = beltGrad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 36; i++) {
        const y = rand() * h;
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(255, 248, 224, 0.15)" : "rgba(148, 114, 62, 0.14)";
        ctx.fillRect(0, y, w, 3 + rand() * 8);
      }
    } else if (cfg.kind === "mars") {
      ctx.fillStyle = "#c9532b";
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 85; i++) {
        const cx = rand() * w;
        const cy = 24 + rand() * (h - 48);
        const rx = 20 + rand() * 58;
        const ry = 10 + rand() * 28;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, rand() * 0.7, 0, Math.PI * 2);
        ctx.fillStyle =
          i % 3 === 0 ? "rgba(96, 26, 12, 0.45)" : "rgba(232, 122, 70, 0.32)";
        ctx.fill();

        if (bctx) {
          bctx.beginPath();
          bctx.ellipse(cx, cy, rx * 0.7, ry * 0.7, 0, 0, Math.PI * 2);
          bctx.fillStyle = i % 2 === 0 ? "#666666" : "#a4a4a4";
          bctx.fill();
        }
      }

      ctx.strokeStyle = "rgba(84, 22, 10, 0.56)";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(w * 0.32, h * 0.54);
      ctx.quadraticCurveTo(w * 0.42, h * 0.51, w * 0.54, h * 0.55);
      ctx.stroke();

      ctx.fillStyle = "rgba(248, 236, 230, 0.85)";
      ctx.fillRect(0, 0, w, 22);
      ctx.fillRect(0, h - 20, w, 20);
    } else if (cfg.kind === "venus") {
      for (let i = 0; i < 34; i++) {
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(255, 236, 188, 0.32)" : "rgba(182, 114, 42, 0.25)";
        ctx.fillRect(0, (i / 34) * h, w, h / 28);
      }
      for (let i = 0; i < 30; i++) {
        const cx = rand() * w;
        const cy = 40 + rand() * (h - 80);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 48 + rand() * 76, 8 + rand() * 14, (rand() - 0.5) * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 240, 204, 0.18)";
        ctx.fill();
      }
    } else if (cfg.kind === "neptune") {
      const nepGrad = ctx.createLinearGradient(0, 0, 0, h);
      nepGrad.addColorStop(0, "#193aa0");
      nepGrad.addColorStop(0.5, "#2b62ea");
      nepGrad.addColorStop(1, "#163494");
      ctx.fillStyle = nepGrad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 24; i++) {
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(16, 42, 128, 0.38)" : "rgba(162, 208, 255, 0.28)";
        ctx.fillRect(0, rand() * h, w, 3 + rand() * 9);
      }

      ctx.beginPath();
      ctx.ellipse(w * 0.44, h * 0.56, 44, 22, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(12, 30, 96, 0.72)";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w * 0.45, h * 0.61, 36, 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(210, 232, 255, 0.52)";
      ctx.fill();
    } else if (cfg.kind === "uranus") {
      const urGrad = ctx.createLinearGradient(0, 0, 0, h);
      urGrad.addColorStop(0, "#64cddb");
      urGrad.addColorStop(0.5, "#92eef7");
      urGrad.addColorStop(1, "#4cb8c7");
      ctx.fillStyle = urGrad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 18; i++) {
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(220, 252, 255, 0.22)" : "rgba(48, 148, 168, 0.2)";
        ctx.fillRect(0, (i / 18) * h, w, h / 20);
      }
    } else {
      ctx.fillStyle = "#989189";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 190; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 4 + rand() * 18;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle =
          i % 2 === 0 ? "rgba(62, 58, 54, 0.46)" : "rgba(214, 208, 198, 0.26)";
        ctx.fill();

        if (bctx) {
          bctx.beginPath();
          bctx.arc(x, y, r, 0, Math.PI * 2);
          bctx.fillStyle = i % 2 === 0 ? "#4e4e4e" : "#aeaeae";
          bctx.fill();
        }
      }
    }
  }

  const map = track(new THREE.CanvasTexture(canvas));
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;

  const hasBump =
    cfg.kind === "mercury" || cfg.kind === "mars" || cfg.kind === "earth";
  let bumpMap: THREE.CanvasTexture | undefined;
  if (hasBump) {
    bumpMap = track(new THREE.CanvasTexture(bumpCanvas));
    bumpMap.wrapS = THREE.RepeatWrapping;
  }

  let roughnessMap: THREE.CanvasTexture | undefined;
  if (roughCanvas) {
    roughnessMap = track(new THREE.CanvasTexture(roughCanvas));
    roughnessMap.wrapS = THREE.RepeatWrapping;
  }

  return { map, bumpMap, roughnessMap };
}

function createRingTexture(type: "saturn" | "uranus"): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, size, 0);
    if (type === "saturn") {
      grad.addColorStop(0.0, "rgba(182, 168, 142, 0.0)");
      grad.addColorStop(0.08, "rgba(196, 180, 148, 0.28)");
      grad.addColorStop(0.18, "rgba(222, 204, 170, 0.62)");
      grad.addColorStop(0.32, "rgba(248, 232, 198, 0.94)");
      grad.addColorStop(0.52, "rgba(234, 216, 184, 0.84)");
      grad.addColorStop(0.58, "rgba(54, 48, 40, 0.08)");
      grad.addColorStop(0.63, "rgba(54, 48, 40, 0.08)");
      grad.addColorStop(0.66, "rgba(238, 224, 192, 0.82)");
      grad.addColorStop(0.84, "rgba(218, 202, 174, 0.68)");
      grad.addColorStop(0.88, "rgba(95, 88, 76, 0.22)");
      grad.addColorStop(0.92, "rgba(224, 210, 186, 0.52)");
      grad.addColorStop(0.97, "rgba(210, 198, 174, 0.2)");
      grad.addColorStop(1.0, "rgba(176, 168, 154, 0.0)");
    } else {
      grad.addColorStop(0.0, "rgba(150, 232, 242, 0.0)");
      grad.addColorStop(0.34, "rgba(168, 236, 245, 0.32)");
      grad.addColorStop(0.54, "rgba(202, 245, 250, 0.48)");
      grad.addColorStop(0.78, "rgba(160, 230, 240, 0.28)");
      grad.addColorStop(1.0, "rgba(140, 220, 232, 0.0)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, 16);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildStarField(
  count: number,
  minRadius: number,
  maxRadius: number,
  minSize: number,
  maxSize: number,
  baseOpacity: number,
  seed: number,
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T,
  paletteHex?: string[]
) {
  const rand = createMulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const palette = (
    paletteHex ?? [
      "#dce9ff",
      "#9ec0f8",
      "#ffffff",
      "#ffe7be",
      "#ffcf87",
      "#b4c4de",
    ]
  ).map((hex) => new THREE.Color(hex));

  for (let i = 0; i < count; i++) {
    const u = rand();
    const v = rand();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = minRadius + Math.pow(rand(), 0.72) * (maxRadius - minRadius);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const c = palette[Math.floor(rand() * palette.length)];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    const mag = rand();
    sizes[i] =
      mag > 0.985
        ? maxSize * (1.25 + rand() * 0.55)
        : minSize + Math.pow(rand(), 2.3) * (maxSize - minSize);
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = 0.5 + rand() * 1.85;
  }

  const geo = track(new THREE.BufferGeometry());
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uBaseOpacity: { value: baseOpacity },
  };

  const mat = track(
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );

  return { points: new THREE.Points(geo, mat), uniforms };
}

function buildGrandMilkyWay(
  starCount: number,
  radius: number,
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const rand = createMulberry32(7331);
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const sizes = new Float32Array(starCount);
  const phases = new Float32Array(starCount);
  const speeds = new Float32Array(starCount);

  const whiteGold = new THREE.Color("#fff3d6");
  const richGold = new THREE.Color("#ffbe5c");
  const warmSilver = new THREE.Color("#e8ecf7");
  const armBlue = new THREE.Color("#6ca3ff");
  const deepSapphire = new THREE.Color("#3c6ed9");

  for (let i = 0; i < starCount; i++) {
    const regionRoll = rand();
    let rFrac = 0;
    let theta = 0;
    let y = 0;
    let lum = 1;

    if (regionRoll < 0.22) {
      // Dense golden central galactic bulge avoiding direct core shadow
      rFrac = 0.048 + Math.pow(rand(), 1.65) * 0.24;
      theta = rand() * Math.PI * 2;
      const bulgeHeight = (1.15 - rFrac * 2.8) * 1.45;
      y = (rand() + rand() - 1.0) * Math.max(0.28, bulgeHeight);
      lum = 0.78 + rand() * 0.32;
    } else if (regionRoll < 0.85) {
      // 2 primary sweeping logarithmic spiral arms + 2 softer inner/mid spurs
      rFrac = 0.08 + Math.pow(rand(), 1.06) * 0.92;
      const isSecondary = rand() < 0.32;
      const armIndex = i % 2;
      const baseArm = armIndex * Math.PI + (isSecondary ? 0.62 : 0);
      const logTwist = Math.log(1 + rFrac * 6.8) * 3.75;
      const gaussianScatter = (rand() + rand() + rand() - 1.5) * (0.24 + rFrac * 0.62);
      theta = baseArm + logTwist + gaussianScatter;
      y = (rand() + rand() - 1.0) * (0.26 + (1 - rFrac) * 0.65);
      lum = isSecondary ? 0.72 + rand() * 0.25 : 0.85 + rand() * 0.3;
    } else {
      // Outer diffuse star halo
      rFrac = 0.14 + Math.pow(rand(), 0.92) * 0.92;
      theta = rand() * Math.PI * 2;
      y = (rand() - 0.5) * (0.85 * (1 - rFrac * 0.45));
      lum = 0.36 + rand() * 0.3;
    }

    const r = rFrac * radius;
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * r;

    const col = new THREE.Color();
    if (rFrac < 0.22) {
      col.copy(whiteGold).lerp(richGold, Math.min(1, rFrac / 0.22));
    } else if (rFrac < 0.5) {
      const t = (rFrac - 0.22) / 0.28;
      col.copy(richGold).lerp(warmSilver, t);
    } else {
      const t = Math.min(1, (rFrac - 0.5) / 0.46);
      col.copy(warmSilver).lerp(rand() < 0.28 ? richGold : rand() < 0.7 ? armBlue : deepSapphire, t);
    }

    colors[i * 3] = col.r * lum;
    colors[i * 3 + 1] = col.g * lum;
    colors[i * 3 + 2] = col.b * lum;

    const mag = rand();
    sizes[i] =
      mag > 0.992
        ? 3.2 + rand() * 1.4
        : 0.78 + Math.pow(rand(), 2.2) * (rFrac < 0.3 ? 1.9 : 1.45);
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = 0.35 + rand() * 0.9;
  }

  const geo = track(new THREE.BufferGeometry());
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

  const starUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uBaseOpacity: { value: 0.86 },
  };
  const starMat = track(
    new THREE.ShaderMaterial({
      uniforms: starUniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const starPoints = new THREE.Points(geo, starMat);
  starPoints.renderOrder = 1;

  const discGeo = track(new THREE.PlaneGeometry(radius * 2.15, radius * 2.15));
  const discUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0.62 },
  };
  const discMat = track(
    new THREE.ShaderMaterial({
      uniforms: discUniforms,
      vertexShader: GALAXY_DISC_VERTEX_SHADER,
      fragmentShader: GALAXY_DISC_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const discMesh = new THREE.Mesh(discGeo, discMat);
  discMesh.rotation.x = -Math.PI / 2;
  discMesh.renderOrder = 1;

  const spinGroup = new THREE.Group();
  spinGroup.add(discMesh);
  spinGroup.add(starPoints);

  const rootGroup = new THREE.Group();
  rootGroup.add(spinGroup);

  return { rootGroup, spinGroup, starUniforms, discUniforms };
}

function buildDistantSpiralGalaxy(
  seed: number,
  radius: number,
  coreColorHex: string,
  armColorHex: string,
  coreGlowTex: THREE.CanvasTexture,
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const count = 900;
  const rand = createMulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const coreCol = new THREE.Color(coreColorHex);
  const armCol = new THREE.Color(armColorHex);

  for (let i = 0; i < count; i++) {
    const rFrac = Math.pow(rand(), 1.28);
    const r = rFrac * radius;
    const isHalo = rand() < 0.24;
    const arm = i % 2;
    const branchAngle = arm * Math.PI;
    const spin = rFrac * 4.4;
    const scatter = isHalo
      ? rand() * Math.PI * 2
      : (rand() + rand() - 1.0) * (0.34 + rFrac * 0.72);
    const theta = isHalo ? scatter : branchAngle + spin + scatter;

    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = (rand() - 0.5) * (0.42 * (1 - rFrac * 0.72));
    positions[i * 3 + 2] = Math.sin(theta) * r;

    const mixed = coreCol.clone().lerp(armCol, Math.min(1, rFrac * 1.25));
    const dim = isHalo ? 0.5 : 0.85 - rFrac * 0.25;
    colors[i * 3] = mixed.r * dim;
    colors[i * 3 + 1] = mixed.g * dim;
    colors[i * 3 + 2] = mixed.b * dim;

    sizes[i] = 0.85 + (1 - rFrac) * 1.45 + rand() * 0.75;
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = 0.4 + rand() * 0.6;
  }

  const geo = track(new THREE.BufferGeometry());
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uBaseOpacity: { value: 0.3 },
  };
  const mat = track(
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );

  const group = new THREE.Group();
  group.add(new THREE.Points(geo, mat));

  const spiralTex = track(createSpiralGalaxyTexture(seed + 13, coreColorHex, armColorHex));
  const diskGeo = track(new THREE.PlaneGeometry(radius * 2.3, radius * 2.3));
  const diskMat = track(
    new THREE.MeshBasicMaterial({
      map: spiralTex,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const diskMesh = new THREE.Mesh(diskGeo, diskMat);
  diskMesh.rotation.x = -Math.PI / 2;
  group.add(diskMesh);

  const coreMat = track(
    new THREE.SpriteMaterial({
      map: coreGlowTex,
      color: coreColorHex,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const coreSprite = new THREE.Sprite(coreMat);
  coreSprite.scale.set(radius * 1.1, radius * 1.1, 1);
  group.add(coreSprite);

  return { group, uniforms };
}

function buildStarCluster(
  seed: number,
  radius: number,
  tintHex: string,
  coreGlowTex: THREE.CanvasTexture,
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const count = 190;
  const rand = createMulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const tint = new THREE.Color(tintHex);
  const white = new THREE.Color("#f0f5ff");

  for (let i = 0; i < count; i++) {
    const u = rand();
    const v = rand();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = Math.pow(rand(), 1.9) * radius;

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const c = white.clone().lerp(tint, rand() * 0.8);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    sizes[i] = 0.9 + rand() * 1.6;
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = 0.8 + rand() * 1.6;
  }

  const geo = track(new THREE.BufferGeometry());
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uBaseOpacity: { value: 0.44 },
  };
  const mat = track(
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );

  const group = new THREE.Group();
  group.add(new THREE.Points(geo, mat));

  const hazeMat = track(
    new THREE.SpriteMaterial({
      map: coreGlowTex,
      color: tintHex,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const haze = new THREE.Sprite(hazeMat);
  haze.scale.set(radius * 2.4, radius * 2.4, 1);
  group.add(haze);

  return { group, uniforms };
}

function buildPlanetaryTrailParticles(
  particlesPerPlanet: number,
  orbitQuats: THREE.Quaternion[],
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const total = PLANETS.length * particlesPerPlanet;
  const positions = new Float32Array(total * 3);
  const planetIndices = new Float32Array(total);
  const lagAngles = new Float32Array(total);
  const radialOffsets = new Float32Array(total);
  const vertOffsets = new Float32Array(total);
  const sizes = new Float32Array(total);
  const phases = new Float32Array(total);
  const decays = new Float32Array(total);
  const colors = new Float32Array(total * 3);

  const rand = createMulberry32(5519);
  const brightGold = new THREE.Color("#ffe59e");
  const richGold = new THREE.Color("#f0ad46");
  const silverIce = new THREE.Color("#c9dcf7");

  let cursor = 0;
  for (let pIdx = 0; pIdx < PLANETS.length; pIdx++) {
    const cfg = PLANETS[pIdx];
    const planetTint = new THREE.Color(cfg.rimColor);
    const radialSpread = 0.045 + cfg.size * 0.22;

    for (let j = 0; j < particlesPerPlanet; j++) {
      const t = j / particlesPerPlanet;
      const lag = 0.04 + Math.pow(t, 1.18) * 2.2 + rand() * 0.04;

      planetIndices[cursor] = pIdx;
      lagAngles[cursor] = lag;
      radialOffsets[cursor] = (rand() - 0.5) * radialSpread * (0.4 + t * 1.1);
      vertOffsets[cursor] = (rand() - 0.5) * radialSpread * 0.65;
      sizes[cursor] = (0.78 + rand() * 0.95) * (1.05 - t * 0.48);
      phases[cursor] = rand() * Math.PI * 2;
      decays[cursor] = Math.pow(1 - t, 1.6) * (0.4 + rand() * 0.28);

      const c = new THREE.Color()
        .copy(brightGold)
        .lerp(richGold, Math.min(1, t * 1.35))
        .lerp(rand() < 0.16 ? silverIce : planetTint, t * 0.26);
      colors[cursor * 3] = c.r;
      colors[cursor * 3 + 1] = c.g;
      colors[cursor * 3 + 2] = c.b;
      cursor++;
    }
  }

  const geo = track(new THREE.BufferGeometry());
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aPlanetIdx", new THREE.BufferAttribute(planetIndices, 1));
  geo.setAttribute("aLagAngle", new THREE.BufferAttribute(lagAngles, 1));
  geo.setAttribute("aRadialOffset", new THREE.BufferAttribute(radialOffsets, 1));
  geo.setAttribute("aVertOffset", new THREE.BufferAttribute(vertOffsets, 1));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aDecay", new THREE.BufferAttribute(decays, 1));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 22);

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uOrbitScale: { value: 1 },
    uPlanetAngles: { value: PLANETS.map((p) => p.phase) },
    uOrbitRadii: { value: PLANETS.map((p) => p.orbitRadius) },
    uOrbitQuats: {
      value: orbitQuats.map((q) => new THREE.Vector4(q.x, q.y, q.z, q.w)),
    },
  };

  const mat = track(
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: ORBIT_TRAIL_VERTEX_SHADER,
      fragmentShader: ORBIT_TRAIL_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return { points, uniforms };
}

function buildGalacticOrbitStream(
  isCompact: boolean,
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  // Sweeping S-arc curving smoothly from lower-right foreground, through (0, 0, 0) Sun,
  // and bowing broadly into the luminous golden Milky Way spiral arm without sticking straight down
  const curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0.24, -0.02, -0.22),
      new THREE.Vector3(0.11, -0.028, -0.09),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.18, 0.06, 0.26),
      new THREE.Vector3(-0.24, 0.1, 0.58),
      new THREE.Vector3(-0.08, 0.03, 0.88),
    ],
    false,
    "centripetal",
    0.5
  );

  const streamGroup = new THREE.Group();

  // Primary luminous golden filament passing smoothly through the Sun into the Milky Way
  const coreGeo = track(new THREE.TubeGeometry(curve, 160, 0.0011, 8, false));
  const coreUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0.56 },
    uColor: { value: new THREE.Color("#eba94a") },
    uPulseColor: { value: new THREE.Color("#ffefc2") },
  };
  const coreMat = track(
    new THREE.ShaderMaterial({
      uniforms: coreUniforms,
      vertexShader: GALACTIC_STREAM_VERTEX_SHADER,
      fragmentShader: GALACTIC_STREAM_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  streamGroup.add(new THREE.Mesh(coreGeo, coreMat));

  // Secondary warm golden aura sheath
  const haloGeo = track(new THREE.TubeGeometry(curve, 140, 0.0044, 8, false));
  const haloUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0.13 },
    uColor: { value: new THREE.Color("#d98b2c") },
    uPulseColor: { value: new THREE.Color("#ffd882") },
  };
  const haloMat = track(
    new THREE.ShaderMaterial({
      uniforms: haloUniforms,
      vertexShader: GALACTIC_STREAM_VERTEX_SHADER,
      fragmentShader: GALACTIC_STREAM_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  streamGroup.add(new THREE.Mesh(haloGeo, haloMat));

  // Subtle helical ribbon curving gracefully around the Solar axis (visualizing cosmic vortex wake)
  const helixPtsA: THREE.Vector3[] = [];
  const helixPtsB: THREE.Vector3[] = [];
  for (let i = 0; i <= 96; i++) {
    const t = i / 96;
    const cPt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const side = new THREE.Vector3(0, 1, 0).cross(tangent).normalize();
    const binorm = tangent.clone().cross(side).normalize();
    const taper = Math.pow(Math.sin(t * Math.PI), 1.35);
    const r = 0.052 * taper;
    const phase = t * Math.PI * 6.5;

    helixPtsA.push(
      cPt
        .clone()
        .addScaledVector(side, Math.cos(phase) * r)
        .addScaledVector(binorm, Math.sin(phase) * r)
    );
    helixPtsB.push(
      cPt
        .clone()
        .addScaledVector(side, Math.cos(phase + Math.PI) * r * 0.78)
        .addScaledVector(binorm, Math.sin(phase + Math.PI) * r * 0.78)
    );
  }
  const helixCurveA = new THREE.CatmullRomCurve3(helixPtsA);
  const helixCurveB = new THREE.CatmullRomCurve3(helixPtsB);

  const helixUniformsA = {
    uTime: { value: 0 },
    uOpacity: { value: 0.24 },
    uColor: { value: new THREE.Color("#c9934c") },
    uPulseColor: { value: new THREE.Color("#ffe39f") },
  };
  const helixUniformsB = {
    uTime: { value: 0 },
    uOpacity: { value: 0.18 },
    uColor: { value: new THREE.Color("#6b92d1") },
    uPulseColor: { value: new THREE.Color("#d0e0fc") },
  };

  streamGroup.add(
    new THREE.Mesh(
      track(new THREE.TubeGeometry(helixCurveA, 120, 0.00075, 6, false)),
      track(
        new THREE.ShaderMaterial({
          uniforms: helixUniformsA,
          vertexShader: GALACTIC_STREAM_VERTEX_SHADER,
          fragmentShader: GALACTIC_STREAM_FRAGMENT_SHADER,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    )
  );
  streamGroup.add(
    new THREE.Mesh(
      track(new THREE.TubeGeometry(helixCurveB, 120, 0.00065, 6, false)),
      track(
        new THREE.ShaderMaterial({
          uniforms: helixUniformsB,
          vertexShader: GALACTIC_STREAM_VERTEX_SHADER,
          fragmentShader: GALACTIC_STREAM_FRAGMENT_SHADER,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    )
  );

  // Delicate harmonic dotted veil suspended gently under the golden trajectory curve
  const ribCount = isCompact ? 34 : 52;
  const dotsPerRib = isCompact ? 14 : 18;
  const veilCount = ribCount * dotsPerRib;
  const veilPositions = new Float32Array(veilCount * 3);
  const veilColors = new Float32Array(veilCount * 3);
  const veilSizes = new Float32Array(veilCount);
  const veilPhases = new Float32Array(veilCount);
  const veilSpeeds = new Float32Array(veilCount);

  const veilGold = new THREE.Color("#f3c06c");
  const veilSilver = new THREE.Color("#8fb2e6");

  let vIdx = 0;
  for (let r = 0; r < ribCount; r++) {
    const u = 0.08 + (r / (ribCount - 1)) * 0.84;
    const basePt = curve.getPointAt(u);
    const envelope = Math.sin(((u - 0.08) / 0.84) * Math.PI);
    const waveLen = (0.042 + 0.025 * Math.sin(u * 9.0)) * envelope;

    for (let d = 0; d < dotsPerRib; d++) {
      const f = d / (dotsPerRib - 1);
      veilPositions[vIdx * 3] = basePt.x + Math.sin(u * 14.0 + f * 1.4) * 0.006 * envelope;
      veilPositions[vIdx * 3 + 1] = basePt.y - f * waveLen;
      veilPositions[vIdx * 3 + 2] = basePt.z;

      const c = veilGold.clone().lerp(veilSilver, Math.pow(f, 0.72));
      const fade = (1 - f) * envelope * 0.78;
      veilColors[vIdx * 3] = c.r * fade;
      veilColors[vIdx * 3 + 1] = c.g * fade;
      veilColors[vIdx * 3 + 2] = c.b * fade;

      veilSizes[vIdx] = 0.82 + (1 - f) * 0.55;
      veilPhases[vIdx] = u * 12.0 + f * 3.0;
      veilSpeeds[vIdx] = 0.55;
      vIdx++;
    }
  }

  const veilGeo = track(new THREE.BufferGeometry());
  veilGeo.setAttribute("position", new THREE.BufferAttribute(veilPositions, 3));
  veilGeo.setAttribute("aColor", new THREE.BufferAttribute(veilColors, 3));
  veilGeo.setAttribute("aSize", new THREE.BufferAttribute(veilSizes, 1));
  veilGeo.setAttribute("aPhase", new THREE.BufferAttribute(veilPhases, 1));
  veilGeo.setAttribute("aSpeed", new THREE.BufferAttribute(veilSpeeds, 1));

  const veilUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uBaseOpacity: { value: 0.25 },
  };
  const veilMat = track(
    new THREE.ShaderMaterial({
      uniforms: veilUniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const veilPoints = new THREE.Points(veilGeo, veilMat);
  veilPoints.frustumCulled = false;
  streamGroup.add(veilPoints);

  // Flowing golden stardust cruising along the galactic stream path
  const sampleLut = curve.getSpacedPoints(STREAM_SAMPLE_STEPS);
  const flowCount = isCompact ? 300 : 580;
  const flowRand = createMulberry32(8219);
  const flowPositions = new Float32Array(flowCount * 3);
  const flowColors = new Float32Array(flowCount * 3);
  const flowSizes = new Float32Array(flowCount);
  const flowPhases = new Float32Array(flowCount);
  const flowSpeeds = new Float32Array(flowCount);

  const flowParams = Array.from({ length: flowCount }, () => ({
    t: flowRand(),
    speed: 0.018 + flowRand() * 0.032,
    ox: (flowRand() - 0.5) * 0.032,
    oy: (flowRand() - 0.5) * 0.022,
    oz: (flowRand() - 0.5) * 0.024,
  }));

  const flowGold = new THREE.Color("#ffd984");
  const flowAmber = new THREE.Color("#f0a243");
  const flowSilver = new THREE.Color("#dce8ff");

  for (let i = 0; i < flowCount; i++) {
    const c = flowRand() < 0.62 ? flowGold : flowRand() < 0.78 ? flowAmber : flowSilver;
    flowColors[i * 3] = c.r;
    flowColors[i * 3 + 1] = c.g;
    flowColors[i * 3 + 2] = c.b;
    flowSizes[i] = 0.58 + Math.pow(flowRand(), 1.9) * 1.1;
    flowPhases[i] = flowRand() * Math.PI * 2;
    flowSpeeds[i] = 0.7 + flowRand() * 1.2;
  }

  const flowGeo = track(new THREE.BufferGeometry());
  const flowPosAttr = new THREE.BufferAttribute(flowPositions, 3);
  flowGeo.setAttribute("position", flowPosAttr);
  flowGeo.setAttribute("aColor", new THREE.BufferAttribute(flowColors, 3));
  flowGeo.setAttribute("aSize", new THREE.BufferAttribute(flowSizes, 1));
  flowGeo.setAttribute("aPhase", new THREE.BufferAttribute(flowPhases, 1));
  flowGeo.setAttribute("aSpeed", new THREE.BufferAttribute(flowSpeeds, 1));

  const flowUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uBaseOpacity: { value: 0.44 },
  };
  const flowMat = track(
    new THREE.ShaderMaterial({
      uniforms: flowUniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const flowPoints = new THREE.Points(flowGeo, flowMat);
  flowPoints.frustumCulled = false;
  streamGroup.add(flowPoints);

  const updateFlowParticles = (elapsed: number) => {
    for (let i = 0; i < flowCount; i++) {
      const fp = flowParams[i];
      const u = (fp.t + elapsed * fp.speed) % 1;
      const fIdx = u * STREAM_SAMPLE_STEPS;
      const i0 = Math.floor(fIdx) % STREAM_SAMPLE_STEPS;
      const i1 = Math.min(STREAM_SAMPLE_STEPS, i0 + 1);
      const frac = fIdx - i0;
      const p0 = sampleLut[i0];
      const p1 = sampleLut[i1];

      const envelope = Math.sin(u * Math.PI);
      flowPositions[i * 3] = p0.x + (p1.x - p0.x) * frac + fp.ox * envelope;
      flowPositions[i * 3 + 1] = p0.y + (p1.y - p0.y) * frac + fp.oy * envelope;
      flowPositions[i * 3 + 2] = p0.z + (p1.z - p0.z) * frac + fp.oz * envelope;
    }
    flowPosAttr.needsUpdate = true;
  };
  updateFlowParticles(0);

  return {
    streamGroup,
    updateStream: (elapsed: number, reducedMotion: boolean) => {
      const animT = reducedMotion ? 0 : elapsed;
      coreUniforms.uTime.value = animT;
      haloUniforms.uTime.value = animT;
      helixUniformsA.uTime.value = animT;
      helixUniformsB.uTime.value = animT;
      veilUniforms.uTime.value = elapsed;
      flowUniforms.uTime.value = elapsed;
      if (!reducedMotion) {
        updateFlowParticles(elapsed);
      }
    },
  };
}

export interface PlanetRuntime {
  config: PlanetConfig;
  orbitGroup: THREE.Group;
  orbitMesh: THREE.Mesh;
  orbitQuat: THREE.Quaternion;
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  hitMesh: THREE.Mesh;
  atmoMesh?: THREE.Mesh;
  cloudMesh?: THREE.Mesh;
  ringMesh?: THREE.Mesh;
  moonMesh?: THREE.Mesh;
  moonOrbitMesh?: THREE.Mesh;
  orbitUniforms: {
    uInnerR: { value: number };
    uOuterR: { value: number };
    uOpacity: { value: number };
    uPlanetAngle: { value: number };
    uTrailStrength: { value: number };
    uColor: { value: THREE.Color };
    uTrailColor: { value: THREE.Color };
  };
  restOrbitColor: THREE.Color;
  activeOrbitColor: THREE.Color;
  hoverBoost: number;
  angle: number;
}

export interface PickTarget {
  telemetry: CelestialTelemetry;
  getWorldPosition: (out: THREE.Vector3) => THREE.Vector3;
  visualRadius: number;
}

export interface UniverseContext {
  scene: THREE.Scene;
  planetRuntimes: PlanetRuntime[];
  pickTargets: PickTarget[];
  pickableHits: THREE.Mesh[];
  blackHoleGroup: THREE.Group;
  placeBlackHoleForViewport: (
    camera: THREE.PerspectiveCamera,
    isDesktopSplit: boolean,
    baseDistance: number
  ) => void;
  dispose: () => void;
  updateFrame: (
    camera: THREE.Camera,
    elapsed: number,
    dt: number,
    reducedMotion: boolean,
    orbitScale: number,
    activeTargetId: string | null,
    parallaxX: number,
    parallaxY: number
  ) => void;
}

export function buildUniverseScene(pixelRatio: number, isCompact = false): UniverseContext {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const scene = new THREE.Scene();

  // Dramatic solar lighting + crisp cool galactic rim light
  const sunLight = new THREE.PointLight(0xffd296, 46, 108, 0.18);
  sunLight.position.set(0, 0.12, 0);
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(0xb2cdf7, 0x0f131c, 0.34);
  scene.add(hemiLight);

  const cosmicFill = new THREE.DirectionalLight(0x9cb9e8, 0.26);
  cosmicFill.position.set(-12, 12, 14);
  scene.add(cosmicFill);

  const rimLight = new THREE.DirectionalLight(0x6b93d6, 0.56);
  rimLight.position.set(10, 5, -12);
  scene.add(rimLight);

  // Deep universe multi-depth starfields, clusters & nebulae spanning the entire Hero
  const deepSpaceGroup = new THREE.Group();
  scene.add(deepSpaceGroup);

  const starLayers = [
    buildStarField(
      isCompact ? 3200 : 6200,
      82,
      156,
      0.95,
      2.75,
      0.9,
      101,
      pixelRatio,
      track
    ),
    buildStarField(
      isCompact ? 1400 : 2800,
      44,
      82,
      1.25,
      3.45,
      0.94,
      202,
      pixelRatio,
      track
    ),
  ];
  starLayers.forEach((layer) => deepSpaceGroup.add(layer.points));

  const nearDustLayer = buildStarField(
    isCompact ? 320 : 640,
    18,
    40,
    1.1,
    2.55,
    0.42,
    303,
    pixelRatio,
    track,
    ["#ffe2a3", "#dbe8ff", "#ffcf87", "#9ec0f8"]
  );
  scene.add(nearDustLayer.points);

  const softGlowTex = track(
    createRadialGlowTexture([
      [0.0, "rgba(255, 255, 255, 1.0)"],
      [0.3, "rgba(210, 224, 245, 0.45)"],
      [0.7, "rgba(120, 150, 200, 0.08)"],
      [1.0, "rgba(0, 0, 0, 0.0)"],
    ])
  );

  const nebulaTexA = track(createNebulaTexture(4401));
  const nebulaTexB = track(createNebulaTexture(7723));

  const nebulaConfigs = [
    { pos: [-28, 12, -62], scale: 58, color: "#213863", opacity: 0.22, tex: nebulaTexA },
    { pos: [26, -12, -64], scale: 62, color: "#3d537a", opacity: 0.22, tex: nebulaTexB },
    { pos: [14, 18, -72], scale: 56, color: "#734828", opacity: 0.18, tex: nebulaTexA },
    { pos: [-16, -18, -60], scale: 48, color: "#1d3257", opacity: 0.2, tex: nebulaTexB },
  ];
  nebulaConfigs.forEach((neb) => {
    const mat = track(
      new THREE.SpriteMaterial({
        map: neb.tex,
        color: neb.color,
        transparent: true,
        opacity: neb.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(neb.pos[0], neb.pos[1], neb.pos[2]);
    sprite.scale.set(neb.scale, neb.scale * 0.72, 1);
    deepSpaceGroup.add(sprite);
  });

  const distantGalaxies = [
    {
      galaxy: buildDistantSpiralGalaxy(
        501,
        5.6,
        "#ffd9b0",
        "#8ab0ea",
        softGlowTex,
        pixelRatio,
        track
      ),
      pos: [38, -40, -68] as const,
      rot: [0.85, 0.34, 0.42] as const,
      spin: 0.015,
    },
    {
      galaxy: buildDistantSpiralGalaxy(
        703,
        4.8,
        "#f5d7b8",
        "#9cb6d9",
        softGlowTex,
        pixelRatio,
        track
      ),
      pos: [-30, -34, -68] as const,
      rot: [0.62, 0.24, -0.52] as const,
      spin: 0.014,
    },
  ];
  distantGalaxies.forEach(({ galaxy, pos, rot }) => {
    galaxy.group.position.set(pos[0], pos[1], pos[2]);
    galaxy.group.rotation.set(rot[0], rot[1], rot[2]);
    deepSpaceGroup.add(galaxy.group);
  });

  const clusters = [
    {
      cluster: buildStarCluster(801, 3.6, "#9ebef2", softGlowTex, pixelRatio, track),
      pos: [-22, 24, -58] as const,
    },
    {
      cluster: buildStarCluster(802, 3.2, "#ffd9a0", softGlowTex, pixelRatio, track),
      pos: [34, -22, -56] as const,
    },
  ];
  clusters.forEach(({ cluster, pos }) => {
    cluster.group.position.set(pos[0], pos[1], pos[2]);
    deepSpaceGroup.add(cluster.group);
  });

  // =========================================================================
  // Grand Spiral Milky Way Galaxy + Integrated Supermassive Core Black Hole
  // =========================================================================
  const milkyWay = buildGrandMilkyWay(
    isCompact ? 10500 : 22000,
    GALAXY_RADIUS,
    pixelRatio,
    track
  );
  scene.add(milkyWay.rootGroup);

  const blackHoleGroup = new THREE.Group();
  blackHoleGroup.scale.setScalar(1.24);
  milkyWay.rootGroup.add(blackHoleGroup);

  const bhShadowGeo = track(new THREE.SphereGeometry(0.68, 48, 48));
  const bhShadowMat = track(new THREE.MeshBasicMaterial({ color: 0x010103 }));
  const bhShadowMesh = new THREE.Mesh(bhShadowGeo, bhShadowMat);
  bhShadowMesh.renderOrder = 2;
  blackHoleGroup.add(bhShadowMesh);

  const bhLensingUniforms = {
    uTime: { value: 0 },
    uHighlight: { value: 0 },
    uRoll: { value: 0 },
  };
  const bhLensingGeo = track(new THREE.PlaneGeometry(7.2, 7.2));
  const bhLensingMat = track(
    new THREE.ShaderMaterial({
      uniforms: bhLensingUniforms,
      vertexShader: BH_LENSING_VERTEX_SHADER,
      fragmentShader: BH_LENSING_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const bhLensingMesh = new THREE.Mesh(bhLensingGeo, bhLensingMat);
  bhLensingMesh.renderOrder = 3;
  blackHoleGroup.add(bhLensingMesh);

  const bhDiskInner = 0.71;
  const bhDiskOuter = 4.25;
  const bhDiskGeo = track(new THREE.RingGeometry(bhDiskInner, bhDiskOuter, 160, 10));
  const bhDiskUniforms = {
    uTime: { value: 0 },
    uInnerR: { value: bhDiskInner },
    uOuterR: { value: bhDiskOuter },
    uHighlight: { value: 0 },
  };
  const bhDiskMat = track(
    new THREE.ShaderMaterial({
      uniforms: bhDiskUniforms,
      vertexShader: BH_DISK_VERTEX_SHADER,
      fragmentShader: BH_DISK_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const bhDiskMesh = new THREE.Mesh(bhDiskGeo, bhDiskMat);
  bhDiskMesh.rotation.set(Math.PI * 0.385, 0.14, -0.2);
  bhDiskMesh.renderOrder = 3;
  blackHoleGroup.add(bhDiskMesh);

  const hitGeo = track(new THREE.SphereGeometry(1, 14, 14));
  const hitMat = track(new THREE.MeshBasicMaterial({ visible: false }));

  const bhHitMesh = new THREE.Mesh(hitGeo, hitMat);
  bhHitMesh.scale.setScalar(2.35);
  bhHitMesh.userData = { targetId: BLACK_HOLE_TELEMETRY.id };
  blackHoleGroup.add(bhHitMesh);

  // =========================================================================
  // Golden Galactic Orbit Trajectory & Harmonic Veil
  // =========================================================================
  const galacticStream = buildGalacticOrbitStream(isCompact, pixelRatio, track);
  scene.add(galacticStream.streamGroup);

  // =========================================================================
  // Central Sun + Convective Plasma + Corona + Horizontal Anamorphic Flare
  // =========================================================================
  const sunGeo = track(new THREE.SphereGeometry(SUN_RADIUS, 64, 64));
  const sunUniforms = {
    uTime: { value: 0 },
    uHighlight: { value: 0 },
  };
  const sunMat = track(
    new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      vertexShader: SUN_VERTEX_SHADER,
      fragmentShader: SUN_FRAGMENT_SHADER,
    })
  );
  const sunMesh = new THREE.Mesh(sunGeo, sunMat);
  scene.add(sunMesh);

  const sunHitMesh = new THREE.Mesh(hitGeo, hitMat);
  sunHitMesh.scale.setScalar(SUN_RADIUS * 1.15);
  sunHitMesh.userData = { targetId: SUN_TELEMETRY.id };
  scene.add(sunHitMesh);

  const coronaTex = track(
    createRadialGlowTexture([
      [0.0, "rgba(255, 242, 208, 1.0)"],
      [0.18, "rgba(255, 174, 72, 0.85)"],
      [0.42, "rgba(255, 102, 24, 0.3)"],
      [0.72, "rgba(205, 52, 10, 0.05)"],
      [1.0, "rgba(0, 0, 0, 0.0)"],
    ])
  );

  const innerCoronaMat = track(
    new THREE.SpriteMaterial({
      map: coronaTex,
      color: 0xffc882,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const innerCorona = new THREE.Sprite(innerCoronaMat);
  innerCorona.scale.set(SUN_RADIUS * 2.95, SUN_RADIUS * 2.95, 1);
  scene.add(innerCorona);

  const outerCoronaMat = track(
    new THREE.SpriteMaterial({
      map: coronaTex,
      color: 0xff7f26,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    })
  );
  const outerCorona = new THREE.Sprite(outerCoronaMat);
  outerCorona.scale.set(SUN_RADIUS * 3.85, SUN_RADIUS * 3.85, 1);
  scene.add(outerCorona);

  const anamorphicTex = track(createAnamorphicFlareTexture());
  const solarFlareMat = track(
    new THREE.SpriteMaterial({
      map: anamorphicTex,
      color: 0xffb352,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    })
  );
  const solarFlareSprite = new THREE.Sprite(solarFlareMat);
  solarFlareSprite.scale.set(SUN_RADIUS * 7.6, SUN_RADIUS * 0.54, 1);
  scene.add(solarFlareSprite);

  const highlightMat = track(
    new THREE.SpriteMaterial({
      map: softGlowTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const highlightSprite = new THREE.Sprite(highlightMat);
  scene.add(highlightSprite);

  // Asteroid Belt between Mars & Jupiter (single InstancedMesh)
  const asteroidGeo = track(new THREE.DodecahedronGeometry(0.019, 0));
  const asteroidMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xa4998e,
      emissive: 0x3f362c,
      emissiveIntensity: 0.24,
      roughness: 0.82,
      metalness: 0.22,
    })
  );
  const asteroidBelt = new THREE.InstancedMesh(asteroidGeo, asteroidMat, ASTEROID_COUNT);
  const asteroidData = Array.from({ length: ASTEROID_COUNT }, (_, i) => ({
    radius: 4.92 + ((i * 37) % 100) * 0.0054,
    angle: ((i * 137.5) % 360) * (Math.PI / 180),
    speed: 0.08 + ((i * 19) % 20) * 0.0016,
    y: (((i * 29) % 100) / 100 - 0.5) * 0.16,
    scale: 0.52 + ((i * 17) % 10) * 0.09,
  }));
  scene.add(asteroidBelt);

  // =========================================================================
  // 8 Real Planets + Clouds + Rings + Moon + Golden Orbital Trails
  // =========================================================================
  const planetGeo = track(new THREE.SphereGeometry(1, 52, 52));
  const cloudGeo = track(new THREE.SphereGeometry(1.024, 40, 40));
  const atmoGeo = track(new THREE.SphereGeometry(1.09, 32, 32));
  const moonGeo = track(new THREE.SphereGeometry(1, 24, 24));
  const earthCloudTex = track(createEarthCloudTexture(314));
  const moonTex = track(createMoonTexture(902));
  const saturnRingTex = track(createRingTexture("saturn"));
  const uranusRingTex = track(createRingTexture("uranus"));

  const planetRuntimes: PlanetRuntime[] = [];
  const pickTargets: PickTarget[] = [];
  const pickableHits: THREE.Mesh[] = [];
  const orbitQuats: THREE.Quaternion[] = [];

  PLANETS.forEach((cfg, index) => {
    const orbitGroup = new THREE.Group();
    const orbitEuler = new THREE.Euler(cfg.orbitTiltX, 0, cfg.orbitTiltZ);
    const orbitQuat = new THREE.Quaternion().setFromEuler(orbitEuler);
    orbitGroup.quaternion.copy(orbitQuat);
    scene.add(orbitGroup);
    orbitQuats.push(orbitQuat);

    const thickness = cfg.orbitRadius > 5.5 ? 0.056 : 0.038;
    const innerR = cfg.orbitRadius - thickness * 0.5;
    const outerR = cfg.orbitRadius + thickness * 0.5;
    const orbitGeo = track(new THREE.RingGeometry(innerR, outerR, 240));

    const restOrbitColor = new THREE.Color("#e4c385").lerp(new THREE.Color(cfg.baseColor), 0.18);
    const activeOrbitColor = new THREE.Color(cfg.rimColor);
    const trailGoldColor = new THREE.Color("#ffd984").lerp(new THREE.Color(cfg.rimColor), 0.14);

    const orbitUniforms = {
      uInnerR: { value: innerR },
      uOuterR: { value: outerR },
      uOpacity: { value: 0.28 },
      uPlanetAngle: { value: cfg.phase },
      uTrailStrength: { value: 0.72 },
      uColor: { value: restOrbitColor.clone() },
      uTrailColor: { value: trailGoldColor },
    };
    const orbitMat = track(
      new THREE.ShaderMaterial({
        uniforms: orbitUniforms,
        vertexShader: ORBIT_VERTEX_SHADER,
        fragmentShader: ORBIT_FRAGMENT_SHADER,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
    orbitMesh.rotation.x = -Math.PI / 2;
    orbitGroup.add(orbitMesh);

    const { map, bumpMap, roughnessMap } = createPlanetMaps(cfg, index + 1, track);
    const material = track(
      new THREE.MeshStandardMaterial({
        map,
        ...(bumpMap ? { bumpMap, bumpScale: 0.024 } : {}),
        ...(roughnessMap ? { roughnessMap } : {}),
        roughness: cfg.roughness,
        metalness: cfg.metalness,
        emissive: new THREE.Color(cfg.rimColor),
        emissiveIntensity: cfg.ratioToEarth <= 1.0 ? 0.14 : 0.06,
      })
    );
    const mesh = new THREE.Mesh(planetGeo, material);
    mesh.scale.setScalar(cfg.size);
    mesh.rotation.z = cfg.tilt;
    scene.add(mesh);

    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData = { targetId: cfg.id };
    scene.add(hitMesh);
    pickableHits.push(hitMesh);

    let cloudMesh: THREE.Mesh | undefined;
    if (cfg.kind === "earth") {
      const cloudMat = track(
        new THREE.MeshStandardMaterial({
          map: earthCloudTex,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
          roughness: 0.9,
          metalness: 0,
        })
      );
      cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
      cloudMesh.scale.setScalar(cfg.size);
      cloudMesh.rotation.z = cfg.tilt;
      scene.add(cloudMesh);
    }

    let atmoMesh: THREE.Mesh | undefined;
    if (cfg.atmosphereColor) {
      const atmoMat = track(
        new THREE.ShaderMaterial({
          uniforms: {
            uColor: { value: new THREE.Color(cfg.atmosphereColor) },
            uIntensity: {
              value:
                cfg.kind === "earth"
                  ? 0.84
                  : cfg.ratioToEarth <= 1.0
                    ? 0.56
                    : 0.5,
            },
          },
          vertexShader: ATMOSPHERE_VERTEX_SHADER,
          fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.BackSide,
        })
      );
      atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
      atmoMesh.scale.setScalar(cfg.size);
      scene.add(atmoMesh);
    }

    let moonMesh: THREE.Mesh | undefined;
    let moonOrbitMesh: THREE.Mesh | undefined;
    if (cfg.kind === "earth") {
      const moonMat = track(
        new THREE.MeshStandardMaterial({
          map: moonTex,
          emissive: 0x3b404c,
          emissiveIntensity: 0.16,
          roughness: 0.86,
        })
      );
      moonMesh = new THREE.Mesh(moonGeo, moonMat);
      scene.add(moonMesh);

      const moonOrbitGeo = track(new THREE.RingGeometry(0.96, 1.0, 64));
      const moonOrbitMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xd6c8a8,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      moonOrbitMesh = new THREE.Mesh(moonOrbitGeo, moonOrbitMat);
      moonOrbitMesh.rotation.x = -Math.PI / 2 + 0.12;
      scene.add(moonOrbitMesh);
    }

    let ringMesh: THREE.Mesh | undefined;
    if (cfg.ringType) {
      const isSaturn = cfg.ringType === "saturn";
      const inner = cfg.size * 1.38;
      const outer = cfg.size * (isSaturn ? 2.28 : 1.85);
      const ringGeo = track(new THREE.RingGeometry(inner, outer, 128));

      const posAttr = ringGeo.attributes.position;
      const uvAttr = ringGeo.attributes.uv;
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        uvAttr.setXY(i, (Math.hypot(x, y) - inner) / (outer - inner), 0.5);
      }
      uvAttr.needsUpdate = true;

      const ringMat = track(
        new THREE.MeshStandardMaterial({
          map: isSaturn ? saturnRingTex : uranusRingTex,
          transparent: true,
          opacity: isSaturn ? 0.96 : 0.65,
          roughness: 0.52,
          metalness: 0.08,
          emissive: new THREE.Color(cfg.baseColor),
          emissiveIntensity: 0.14,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      ringMesh = new THREE.Mesh(ringGeo, ringMat);
      if (isSaturn) {
        ringMesh.rotation.set(Math.PI / 2 - 0.34, 0.18, 0.14);
      } else {
        ringMesh.rotation.set(0.26, 0.4, 1.52);
      }
      scene.add(ringMesh);
    }

    const runtime: PlanetRuntime = {
      config: cfg,
      orbitGroup,
      orbitMesh,
      orbitQuat,
      mesh,
      material,
      hitMesh,
      atmoMesh,
      cloudMesh,
      ringMesh,
      moonMesh,
      moonOrbitMesh,
      orbitUniforms,
      restOrbitColor,
      activeOrbitColor,
      hoverBoost: 1,
      angle: cfg.phase,
    };
    planetRuntimes.push(runtime);
    pickTargets.push({
      telemetry: cfg,
      getWorldPosition: (out) => out.copy(runtime.mesh.position),
      visualRadius: cfg.size,
    });
  });

  const planetTrails = buildPlanetaryTrailParticles(
    isCompact ? 55 : 110,
    orbitQuats,
    pixelRatio,
    track
  );
  scene.add(planetTrails.points);

  // Add Sun & Milky Way Galactic Center Black Hole to pickable targets
  pickableHits.push(sunHitMesh, bhHitMesh);
  pickTargets.push(
    {
      telemetry: SUN_TELEMETRY,
      getWorldPosition: (out) => out.set(0, 0, 0),
      visualRadius: SUN_RADIUS,
    },
    {
      telemetry: BLACK_HOLE_TELEMETRY,
      getWorldPosition: (out) => blackHoleGroup.getWorldPosition(out),
      visualRadius: 2.2,
    }
  );

  // Place the Grand Milky Way Galaxy + Core Black Hole & align Galactic Orbit Stream
  const tmpNdc = new THREE.Vector3();
  const tmpDir = new THREE.Vector3();
  const streamBasis = new THREE.Matrix4();
  const streamForward = new THREE.Vector3();
  const streamRight = new THREE.Vector3();
  const streamUp = new THREE.Vector3();
  const worldUp = new THREE.Vector3(0, 1, 0);

  const placeBlackHoleForViewport = (
    camera: THREE.PerspectiveCamera,
    isDesktopSplit: boolean,
    baseDistance: number
  ) => {
    camera.updateMatrixWorld();
    const targetNdcX = isDesktopSplit ? 0.56 : 0.24;
    const targetNdcY = isDesktopSplit ? 0.46 : 0.04;
    tmpNdc.set(targetNdcX, targetNdcY, 0.5).unproject(camera);
    tmpDir.copy(tmpNdc).sub(camera.position).normalize();

    const cosmicDepth = baseDistance + 28;
    milkyWay.rootGroup.position.copy(camera.position).addScaledVector(tmpDir, cosmicDepth);

    const galaxyScale = isDesktopSplit ? 1.12 : 0.78;
    milkyWay.rootGroup.scale.setScalar(galaxyScale);
    // Incline Milky Way dramatically toward viewer so spiral arms + core Black Hole pop across sky
    milkyWay.rootGroup.rotation.set(0.72, -0.34, -0.32);

    // Orient Galactic Orbit Stream from foreground solar path through (0, 0, 0) into Milky Way arm
    const targetPos = milkyWay.rootGroup.position.clone();
    targetPos.y -= 1.6 * galaxyScale;
    streamForward.copy(targetPos).normalize();
    streamRight.crossVectors(worldUp, streamForward).normalize();
    streamUp.crossVectors(streamForward, streamRight).normalize();
    streamBasis.makeBasis(streamRight, streamUp, streamForward);
    galacticStream.streamGroup.quaternion.setFromRotationMatrix(streamBasis);
    galacticStream.streamGroup.scale.setScalar(targetPos.length());
  };

  const dummyMatrix = new THREE.Matrix4();
  const dummyPos = new THREE.Vector3();
  const dummyOrbitPos = new THREE.Vector3();
  const dummyQuat = new THREE.Quaternion();
  const dummyScale = new THREE.Vector3();
  const tmpGalWorldQuat = new THREE.Quaternion();
  const tmpGalInvQuat = new THREE.Quaternion();
  const tmpCamInvQuat = new THREE.Quaternion();
  const tmpRightAxis = new THREE.Vector3();

  const updateFrame = (
    camera: THREE.Camera,
    elapsed: number,
    dt: number,
    reducedMotion: boolean,
    orbitScale: number,
    activeTargetId: string | null,
    parallaxX: number,
    parallaxY: number
  ) => {
    const isSunActive = activeTargetId === SUN_TELEMETRY.id;
    const isBhActive = activeTargetId === BLACK_HOLE_TELEMETRY.id;

    sunUniforms.uTime.value = elapsed;
    sunUniforms.uHighlight.value += ((isSunActive ? 1 : 0) - sunUniforms.uHighlight.value) * 0.15;

    const pulse = 1 + Math.sin(elapsed * 1.25) * 0.022;
    const sunHover = 1 + sunUniforms.uHighlight.value * 0.06;
    innerCorona.scale.set(
      SUN_RADIUS * 2.95 * pulse * sunHover,
      SUN_RADIUS * 2.95 * pulse * sunHover,
      1
    );
    outerCorona.scale.set(
      SUN_RADIUS * 3.85 * pulse * sunHover,
      SUN_RADIUS * 3.85 * pulse * sunHover,
      1
    );
    solarFlareSprite.scale.set(
      SUN_RADIUS * 7.6 * pulse * sunHover,
      SUN_RADIUS * 0.54 * (1 + sunUniforms.uHighlight.value * 0.15),
      1
    );

    // Animate Milky Way spiral arms + Galactic Center Black Hole
    milkyWay.starUniforms.uTime.value = elapsed;
    milkyWay.discUniforms.uTime.value = reducedMotion ? 0 : elapsed;
    if (!reducedMotion) {
      milkyWay.spinGroup.rotation.y += dt * 0.018;
    }

    milkyWay.rootGroup.updateWorldMatrix(true, false);
    milkyWay.rootGroup.getWorldQuaternion(tmpGalWorldQuat);
    tmpGalInvQuat.copy(tmpGalWorldQuat).invert();
    bhLensingMesh.quaternion.copy(tmpGalInvQuat).multiply(camera.quaternion);

    // Align Einstein lensing arches dynamically to the tilted accretion disk plane
    bhDiskMesh.getWorldQuaternion(tmpGalWorldQuat);
    tmpCamInvQuat.copy(camera.quaternion).invert();
    tmpRightAxis.set(1, 0, 0).applyQuaternion(tmpGalWorldQuat).applyQuaternion(tmpCamInvQuat);
    bhLensingUniforms.uRoll.value = Math.atan2(tmpRightAxis.y, tmpRightAxis.x);

    bhLensingUniforms.uTime.value = reducedMotion ? 0 : elapsed;
    bhDiskUniforms.uTime.value = reducedMotion ? 0 : elapsed;
    bhLensingUniforms.uHighlight.value +=
      ((isBhActive ? 1 : 0) - bhLensingUniforms.uHighlight.value) * 0.16;
    bhDiskUniforms.uHighlight.value = bhLensingUniforms.uHighlight.value;

    // Update Galactic Orbit Stream
    galacticStream.updateStream(elapsed, reducedMotion);

    // Multi-depth starfield twinkle & gentle mouse parallax
    starLayers.forEach((layer) => {
      layer.uniforms.uTime.value = elapsed;
    });
    nearDustLayer.uniforms.uTime.value = elapsed;
    distantGalaxies.forEach(({ galaxy, spin }) => {
      galaxy.uniforms.uTime.value = elapsed;
      if (!reducedMotion) {
        galaxy.group.rotation.y += dt * spin;
      }
    });
    clusters.forEach(({ cluster }) => {
      cluster.uniforms.uTime.value = elapsed;
    });

    const cosmicRot = reducedMotion ? 0 : elapsed * 0.0032;
    deepSpaceGroup.rotation.y = cosmicRot + parallaxX * 0.025;
    deepSpaceGroup.rotation.x = parallaxY * 0.015;
    nearDustLayer.points.rotation.y = cosmicRot * 2.1 + parallaxX * 0.068;
    nearDustLayer.points.rotation.x = parallaxY * 0.04;

    // Update asteroid belt
    const planetScaleMult = orbitScale < 0.85 ? 0.88 : 1;
    for (let i = 0; i < ASTEROID_COUNT; i++) {
      const a = asteroidData[i];
      const ang = a.angle + elapsed * a.speed * (reducedMotion ? 0 : 1);
      const r = a.radius * orbitScale;
      dummyPos.set(Math.cos(ang) * r, a.y, Math.sin(ang) * r);
      dummyScale.setScalar(a.scale * planetScaleMult);
      dummyMatrix.compose(dummyPos, dummyQuat, dummyScale);
      asteroidBelt.setMatrixAt(i, dummyMatrix);
    }
    asteroidBelt.instanceMatrix.needsUpdate = true;

    planetTrails.uniforms.uTime.value = elapsed;
    planetTrails.uniforms.uOrbitScale.value = orbitScale;

    let activePlanet: PlanetRuntime | null = null;

    for (let i = 0; i < planetRuntimes.length; i++) {
      const p = planetRuntimes[i];
      const isActive = p.config.id === activeTargetId;
      if (isActive) activePlanet = p;

      if (!reducedMotion) {
        const hoverSlow = isActive ? 0.16 : 1;
        p.angle += dt * p.config.speed * 0.36 * hoverSlow;
        p.mesh.rotation.y += dt * p.config.spinSpeed;
        if (p.cloudMesh) {
          p.cloudMesh.rotation.y += dt * (p.config.spinSpeed * 1.18);
        }
      }

      planetTrails.uniforms.uPlanetAngles.value[i] = p.angle;
      p.orbitUniforms.uPlanetAngle.value = p.angle;

      const targetHoverBoost = isActive ? (p.config.ratioToEarth < 1.5 ? 1.24 : 1.07) : 1;
      p.hoverBoost += (targetHoverBoost - p.hoverBoost) * 0.16;

      const r = p.config.orbitRadius * orbitScale;
      dummyOrbitPos.set(Math.cos(p.angle) * r, 0, Math.sin(p.angle) * r).applyQuaternion(p.orbitQuat);
      const pSize = p.config.size * planetScaleMult * p.hoverBoost;

      p.mesh.position.copy(dummyOrbitPos);
      p.mesh.scale.setScalar(pSize);

      p.hitMesh.position.copy(dummyOrbitPos);
      p.hitMesh.scale.setScalar(Math.max(p.config.size * planetScaleMult * 2.1, 0.34));

      if (p.cloudMesh) {
        p.cloudMesh.position.copy(dummyOrbitPos);
        p.cloudMesh.scale.setScalar(pSize);
      }

      if (p.atmoMesh) {
        p.atmoMesh.position.copy(dummyOrbitPos);
        p.atmoMesh.scale.setScalar(pSize);
      }

      if (p.ringMesh) {
        p.ringMesh.position.copy(dummyOrbitPos);
        p.ringMesh.scale.setScalar(planetScaleMult * p.hoverBoost);
      }

      if (p.moonMesh && p.moonOrbitMesh) {
        const moonAngle = elapsed * 1.45;
        const moonDist = pSize * 2.15;
        p.moonOrbitMesh.position.copy(dummyOrbitPos);
        p.moonOrbitMesh.scale.setScalar(moonDist);
        p.moonMesh.position.set(
          dummyOrbitPos.x + Math.cos(moonAngle) * moonDist,
          dummyOrbitPos.y + Math.sin(moonAngle) * moonDist * 0.12,
          dummyOrbitPos.z + Math.sin(moonAngle) * moonDist
        );
        p.moonMesh.scale.setScalar(EARTH_RADIUS * 0.24 * planetScaleMult);
      }

      const baseRingOpacity = orbitScale < 0.85 ? 0.28 : 0.22;
      const targetOpacity = isActive ? 0.85 : baseRingOpacity;
      p.orbitUniforms.uOpacity.value += (targetOpacity - p.orbitUniforms.uOpacity.value) * 0.16;

      const targetTrail = isActive ? 1.15 : 0.72;
      p.orbitUniforms.uTrailStrength.value +=
        (targetTrail - p.orbitUniforms.uTrailStrength.value) * 0.16;

      const baseEmissive = p.config.ratioToEarth <= 1.0 ? 0.14 : 0.06;
      const targetEmissive = isActive ? 0.36 : baseEmissive;
      p.material.emissiveIntensity += (targetEmissive - p.material.emissiveIntensity) * 0.16;

      const targetColor = isActive ? p.activeOrbitColor : p.restOrbitColor;
      p.orbitUniforms.uColor.value.lerp(targetColor, 0.16);
    }

    if (activePlanet) {
      highlightSprite.position.copy(activePlanet.mesh.position);
      const glowScale = Math.max(activePlanet.config.size * planetScaleMult * 4.5, 0.55);
      highlightSprite.scale.set(glowScale, glowScale, 1);
      highlightMat.color.set(activePlanet.config.rimColor);
      highlightMat.opacity += (0.52 - highlightMat.opacity) * 0.18;
    } else {
      highlightMat.opacity += (0 - highlightMat.opacity) * 0.2;
    }
  };

  return {
    scene,
    planetRuntimes,
    pickTargets,
    pickableHits,
    blackHoleGroup,
    placeBlackHoleForViewport,
    updateFrame,
    dispose: () => {
      for (const item of disposables) {
        item.dispose();
      }
    },
  };
}
