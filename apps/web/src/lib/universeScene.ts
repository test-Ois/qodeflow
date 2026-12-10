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

// Visual reference Earth radius for clear visibility while maintaining strict planetary size hierarchy:
// Jupiter > Saturn > Uranus > Neptune > Earth > Venus > Mars > Mercury
export const EARTH_RADIUS = 0.22;
// Sun is scaled cleanly inside Mercury's orbit for viewport fit while displaying true 109x ratio in telemetry
export const SUN_RADIUS = 1.12;
export const OUTERMOST_ORBIT_RADIUS = 13.8;

const ASTEROID_COUNT = 340;

export const SUN_TELEMETRY: CelestialTelemetry = {
  id: "sun",
  kind: "sun",
  name: "Sun",
  classification: "G-Type Main-Sequence Star",
  diameterLabel: "1,392,700 km (109× Earth)",
  distanceLabel: "System Center · 0 AU",
  fact: "Contains 99.86% of the entire mass of our Solar System",
  accentColor: "#ffb86c",
};

export const BLACK_HOLE_TELEMETRY: CelestialTelemetry = {
  id: "blackhole",
  kind: "blackhole",
  name: "Black Hole",
  classification: "Deep-Space Singularity",
  diameterLabel: "Relativistic Event Horizon",
  distanceLabel: "Deep Space · Outside Solar System",
  fact: "Extreme gravity warps spacetime and bends starlight into a luminous photon ring",
  accentColor: "#d9c2a3",
};

// Planet radii use visual scaling (~ratio^0.52 around Earth_RADIUS = 0.22) so inner rocky worlds
// remain clearly distinguishable near the Sun while preserving strict size hierarchy (Jupiter > Saturn > Uranus > Neptune > Earth > Venus > Mars > Mercury).
// Orbital radii use compressed AU ordering with clear separation for every body, Moon, and Saturn's rings.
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
    orbitRadius: 2.02,
    size: 0.115,
    speed: 0.92,
    spinSpeed: 0.08,
    phase: 3.18,
    baseColor: "#d6cfc5",
    accentColor: "#8a8279",
    rimColor: "#dfd8ce",
    roughness: 0.72,
    metalness: 0.12,
    tilt: 0.03,
    atmosphereColor: "#d8d1c7",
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
    orbitRadius: 2.72,
    size: 0.195,
    speed: 0.68,
    spinSpeed: -0.07,
    phase: 5.75,
    baseColor: "#f5d393",
    accentColor: "#cc8940",
    rimColor: "#f5c774",
    roughness: 0.48,
    metalness: 0.06,
    tilt: 0.05,
    atmosphereColor: "#fad082",
  },
  {
    id: "earth",
    kind: "earth",
    name: "Earth",
    classification: "Terrestrial Planet",
    diameterLabel: "12,742 km (1.00× Earth)",
    distanceLabel: "149.6M km (1.00 AU)",
    fact: "The only known world with liquid surface oceans and active plate tectonics",
    ratioToEarth: 1.0,
    orbitRadius: 3.52,
    size: EARTH_RADIUS,
    speed: 0.52,
    spinSpeed: 0.42,
    phase: 1.38,
    baseColor: "#2e84f0",
    accentColor: "#46a35e",
    rimColor: "#6bc2ff",
    roughness: 0.38,
    metalness: 0.08,
    tilt: 0.41,
    atmosphereColor: "#75c6ff",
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
    orbitRadius: 4.34,
    size: 0.145,
    speed: 0.4,
    spinSpeed: 0.4,
    phase: 0.42,
    baseColor: "#ec6c3c",
    accentColor: "#9c3418",
    rimColor: "#f5885c",
    roughness: 0.62,
    metalness: 0.08,
    tilt: 0.44,
    atmosphereColor: "#f28a63",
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
    size: 0.82,
    speed: 0.22,
    spinSpeed: 0.72,
    phase: 2.55,
    baseColor: "#e8cfa9",
    accentColor: "#b86437",
    rimColor: "#e2aa73",
    roughness: 0.46,
    metalness: 0.06,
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
    size: 0.68,
    speed: 0.15,
    spinSpeed: 0.66,
    phase: 0.82,
    baseColor: "#eed7a2",
    accentColor: "#b59258",
    rimColor: "#e9ca85",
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
    size: 0.42,
    speed: 0.105,
    spinSpeed: -0.45,
    phase: 5.58,
    baseColor: "#87e8f2",
    accentColor: "#46b1c2",
    rimColor: "#89ebf5",
    roughness: 0.42,
    metalness: 0.1,
    tilt: 1.706,
    ringType: "uranus",
    atmosphereColor: "#8cf0fa",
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
    size: 0.4,
    speed: 0.08,
    spinSpeed: 0.48,
    phase: 3.56,
    baseColor: "#3367ec",
    accentColor: "#173799",
    rimColor: "#6394ff",
    roughness: 0.4,
    metalness: 0.12,
    tilt: 0.494,
    atmosphereColor: "#6196ff",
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

    float heat = clamp(n2 * 0.72 + n1 * 0.34 + granules * 0.18 - spots * 0.48 - 0.08, 0.0, 1.0);

    vec3 deepEmber = vec3(0.46, 0.05, 0.005);
    vec3 orangePlasma = vec3(1.42, 0.28, 0.024);
    vec3 goldCore = vec3(2.12, 0.86, 0.18);
    vec3 whiteHot = vec3(2.75, 2.0, 1.28);

    vec3 col = mix(deepEmber, orangePlasma, smoothstep(0.08, 0.42, heat));
    col = mix(col, goldCore, smoothstep(0.36, 0.68, heat));
    col = mix(col, whiteHot, smoothstep(0.65, 0.94, heat));

    float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
    float rim = pow(1.0 - ndotv, 2.15);
    col += vec3(1.75, 0.44, 0.07) * rim * (0.85 + uHighlight * 0.45);
    col *= mix(0.84, 1.24, pow(ndotv, 0.4));

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Black hole lensing + aligned Gargantua double arches + relativistic photon sphere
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
  varying vec2 vUv;

  ${NOISE_GLSL}

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Match 3D bhShadowMesh radius (0.68 / 3.6 = 0.189) so photon sphere hugs the black horizon seamlessly
    float shadowR = 0.189;
    if (r < shadowR * 0.96) discard;

    // Rotate coordinates by -0.22 rad to lock lensing lobes & Doppler axis to the 3D accretion disk tilt
    float c = 0.9759;
    float s = -0.2182;
    vec2 pt = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
    float ang = atan(pt.y, pt.x);

    // Razored photon sphere + secondary Einstein ring hugging the event horizon limb
    float photonDist = abs(r - shadowR * 1.018);
    float photonRing = exp(-photonDist * photonDist * 4200.0) * 2.15;
    float innerEinstein = exp(-pow((r - shadowR * 1.07) / 0.022, 2.0)) * 0.88;

    // Strong relativistic Doppler beaming: approaching left side hot bright ivory, receding right side deep copper
    float doppler = clamp(0.76 - pt.x / max(r, 0.001) * 0.44, 0.34, 1.32);

    // Gravitationally bent far-side disk images warping over top pole and thinner bottom pole
    float northMask = smoothstep(0.02, 0.52, pt.y / max(r, 0.001));
    float southMask = smoothstep(0.04, 0.58, -pt.y / max(r, 0.001));
    float upperArch = exp(-pow((r - shadowR * 1.34) / 0.135, 2.0)) * northMask * 1.15;
    float lowerArch = exp(-pow((r - shadowR * 1.2) / 0.085, 2.0)) * southMask * 0.72;

    float arcSwirlA = fbm(vec3(ang * 2.8 - uTime * 0.38, r * 16.0, uTime * 0.1));
    float arcSwirlB = fbm(vec3(ang * 5.2 - uTime * 0.55, r * 28.0, 2.4 - uTime * 0.08));
    float filaments = 0.42 + 0.78 * arcSwirlA * (0.65 + 0.55 * arcSwirlB);
    float lensedDisk = (upperArch + lowerArch) * filaments;

    // Subtle outer gravitational starlight distortion / spacetime halo fading cleanly to 0 before rim
    float distCorona = exp(-max(0.0, r - shadowR) * 4.4) * 0.44;
    float einsteinGlow = exp(-pow((r - shadowR * 1.95) / 0.14, 2.0)) * 0.11;
    float outerFade = smoothstep(1.0, 0.52, r);

    vec3 whiteHot = vec3(1.42, 1.34, 1.24);
    vec3 goldPlasma = vec3(1.18, 0.82, 0.46);
    vec3 copperOuter = vec3(0.76, 0.44, 0.22);
    vec3 spaceSilver = vec3(0.46, 0.62, 0.88);

    vec3 col = mix(copperOuter, goldPlasma, clamp(lensedDisk * 0.9, 0.0, 1.0));
    col = mix(col, whiteHot, clamp((photonRing + innerEinstein) * 0.52, 0.0, 1.0));
    col += spaceSilver * (distCorona * 0.45 + einsteinGlow * 0.85);

    float boost = 1.0 + uHighlight * 0.55;
    float alpha = (photonRing + innerEinstein + lensedDisk + distCorona + einsteinGlow) * doppler * outerFade * boost;
    alpha *= smoothstep(shadowR * 0.96, shadowR * 1.01, r);

    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col * doppler * boost, clamp(alpha, 0.0, 1.0));
  }
`;

// 3D Keplerian Accretion Disk Shader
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

    float innerPeak = smoothstep(0.0, 0.11, t) * pow(1.0 - t, 1.45);
    float iscoRim = exp(-pow(t - 0.06, 2.0) * 210.0) * 1.1;

    float doppler = clamp(0.8 - cos(ang - 0.45) * 0.42, 0.36, 1.38);

    vec3 whiteHot = vec3(1.68, 1.54, 1.34);
    vec3 goldAmber = vec3(1.22, 0.78, 0.36);
    vec3 rustDust = vec3(0.62, 0.32, 0.19);
    vec3 silverOuter = vec3(0.42, 0.54, 0.72);

    vec3 col = mix(whiteHot, goldAmber, smoothstep(0.05, 0.34, t));
    col = mix(col, rustDust, smoothstep(0.32, 0.72, t));
    col = mix(col, silverOuter, smoothstep(0.68, 1.0, t));

    float density = innerPeak * (0.55 + 0.75 * rings * plasma * (0.55 + 0.45 * gaps)) + iscoRim * 0.75;
    float alpha = clamp(density * doppler * 1.45 * (1.0 + uHighlight * 0.45), 0.0, 0.96);
    if (alpha <= 0.005) discard;

    gl_FragColor = vec4(col * doppler * 1.2 * (1.0 + uHighlight * 0.42), alpha);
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
    float fresnel = pow(1.0 - ndotv, 2.9);
    gl_FragColor = vec4(uColor, fresnel * uIntensity);
  }
`;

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
  uniform vec3 uColor;
  varying vec2 vLocalPos;

  void main() {
    float dist = length(vLocalPos);
    float mid = (uInnerR + uOuterR) * 0.5;
    float halfW = (uOuterR - uInnerR) * 0.5;
    float edge = 1.0 - smoothstep(halfW * 0.16, halfW, abs(dist - mid));
    if (edge <= 0.01) discard;
    gl_FragColor = vec4(uColor, edge * uOpacity);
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
    float twinkle = 0.62 + 0.38 * sin(uTime * aSpeed + aPhase);
    vAlpha = uBaseOpacity * twinkle;
    float distScale = 112.0 / max(20.0, -mvPosition.z);
    vPointSize = clamp(aSize * uPixelRatio * distScale, 1.15, 14.0);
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
    float halo = smoothstep(0.5, 0.04, d) * 0.52;

    // 4-point optical diffraction spikes on brighter magnitude stars only
    float spikeMask = clamp((vPointSize - 4.4) / 5.2, 0.0, 1.0);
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
  const size = 256;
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

function createNebulaTexture(seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = createMulberry32(seed);
  if (ctx) {
    // Organic elliptical gas filaments & layered dust clouds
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

    // Soft outer galactic halo glow
    const halo = ctx.createRadialGradient(c, c, 0, c, c, c * 0.94);
    halo.addColorStop(0, toRgba(coreCol, 0.56));
    halo.addColorStop(0.22, toRgba(coreCol, 0.24));
    halo.addColorStop(0.55, toRgba(armCol, 0.1));
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, size, size);

    // Subtle diffuse barred core bulge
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

    // Two wide, feathery logarithmic spiral arms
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
    ctx.fillStyle = "#b8bcc4";
    ctx.fillRect(0, 0, w, h);

    // Lunar maria (dark basaltic plains)
    for (let i = 0; i < 14; i++) {
      const cx = rand() * w;
      const cy = 35 + rand() * (h - 70);
      const rx = 18 + rand() * 44;
      const ry = 12 + rand() * 28;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(92, 96, 104, 0.42)";
      ctx.fill();
    }

    // Impact craters
    for (let i = 0; i < 85; i++) {
      const cx = rand() * w;
      const cy = rand() * h;
      const r = 2 + rand() * 9;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? "rgba(72, 75, 82, 0.38)" : "rgba(225, 228, 234, 0.25)";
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
      // Deep oceanic bathymetry with brighter shallow turquoise shelves for high clarity
      const oceanGrad = ctx.createLinearGradient(0, 0, w, h);
      oceanGrad.addColorStop(0, "#104596");
      oceanGrad.addColorStop(0.35, "#1967c2");
      oceanGrad.addColorStop(0.7, "#1457ad");
      oceanGrad.addColorStop(1, "#104596");
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, w, h);

      // Continents with emerald lowlands, highland ochre & shallow coastal shelves
      const continentalMasses = [
        [185, 165, 96, 62],
        [255, 232, 68, 86],
        [470, 146, 134, 72],
        [525, 250, 82, 98],
        [720, 178, 144, 82],
        [810, 314, 78, 54],
      ];

      continentalMasses.forEach(([cx, cy, rx, ry], idx) => {
        // Shallow turquoise shelf
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * 1.12, ry * 1.12, idx * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(32, 132, 188, 0.38)";
        ctx.fill();

        // Main landmass clusters for organic jagged coastlines
        for (let j = 0; j < 7; j++) {
          const ox = cx + (rand() - 0.5) * rx * 0.9;
          const oy = cy + (rand() - 0.5) * ry * 0.85;
          const crx = rx * (0.28 + rand() * 0.38);
          const cry = ry * (0.28 + rand() * 0.38);
          ctx.beginPath();
          ctx.ellipse(ox, oy, crx, cry, rand() * Math.PI, 0, Math.PI * 2);
          ctx.fillStyle = j % 3 === 0 ? "#62ad68" : "#3f9054";
          ctx.fill();

          if (bctx) {
            bctx.beginPath();
            bctx.ellipse(ox, oy, crx, cry, 0, 0, Math.PI * 2);
            bctx.fillStyle = "#b8b8b8";
            bctx.fill();
          }
        }

        // Arid belts & highlands
        ctx.beginPath();
        ctx.ellipse(cx + rx * 0.14, cy + ry * 0.08, rx * 0.44, ry * 0.34, idx * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(176, 152, 96, 0.62)";
        ctx.fill();
      });

      // Polar ice sheets
      ctx.fillStyle = "rgba(238, 247, 255, 0.9)";
      ctx.fillRect(0, 0, w, 30);
      ctx.fillRect(0, h - 34, w, 34);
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

      // Fine zonal striations & turbulent festoons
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

      // Great Red Spot with outer pale ring & warm storm core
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

      // Dark basalt regions (Syrtis Major / Meridiani) & crater basins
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

      // Valles Marineris canyon scar
      ctx.strokeStyle = "rgba(84, 22, 10, 0.56)";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(w * 0.32, h * 0.54);
      ctx.quadraticCurveTo(w * 0.42, h * 0.51, w * 0.54, h * 0.55);
      ctx.stroke();

      // Polar CO2 ice caps
      ctx.fillStyle = "rgba(248, 236, 230, 0.85)";
      ctx.fillRect(0, 0, w, 22);
      ctx.fillRect(0, h - 20, w, 20);
    } else if (cfg.kind === "venus") {
      // Thick creamy amber cloud decks & subtle chevron bands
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

      // Great Dark Spot + bright companion cirrus streak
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
      // Mercury: cratered grey silicate regolith + crater bump map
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

  return { map, bumpMap };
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
      // C Ring -> B Ring -> Cassini Division -> A Ring -> Encke Gap -> F Ring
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
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const rand = createMulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const palette = [
    new THREE.Color("#dbe8ff"),
    new THREE.Color("#9ec0f8"),
    new THREE.Color("#ffffff"),
    new THREE.Color("#ffe4c2"),
    new THREE.Color("#ffcca0"),
    new THREE.Color("#b4c4de"),
  ];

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

    // Few rare high-magnitude beacon stars + crisp veil of fine background stars
    const mag = rand();
    sizes[i] =
      mag > 0.982
        ? maxSize * (1.25 + rand() * 0.55)
        : minSize + Math.pow(rand(), 2.2) * (maxSize - minSize);
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = 0.55 + rand() * 1.9;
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

function buildMilkyWayBand(
  nebulaTex: THREE.CanvasTexture,
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const count = 3800;
  const rand = createMulberry32(9137);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const silverBlue = new THREE.Color("#9ab7eb");
  const paleSilver = new THREE.Color("#e1eafa");
  const warmDust = new THREE.Color("#e3b98e");

  for (let i = 0; i < count; i++) {
    const angle = rand() * Math.PI * 2;
    const bandRadius = 54 + rand() * 44;
    // Slight central dust lane dip + clumped galactic clouds
    const spread = (rand() + rand() + rand() - 1.5) * 5.8;
    const armMod = 0.72 + 0.28 * Math.sin(angle * 2.0 + bandRadius * 0.14);

    positions[i * 3] = Math.cos(angle) * bandRadius;
    positions[i * 3 + 1] = spread * armMod;
    positions[i * 3 + 2] = Math.sin(angle) * bandRadius;

    const mixVal = rand();
    const col =
      mixVal < 0.52
        ? silverBlue
        : mixVal < 0.84
          ? paleSilver
          : warmDust;
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;

    sizes[i] = 1.15 + Math.pow(rand(), 2.1) * 3.4;
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = 0.35 + rand() * 0.9;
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
    uBaseOpacity: { value: 0.62 },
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

  // Faint luminous dust veil tracing the galactic equator
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = 68;
    const veilMat = track(
      new THREE.SpriteMaterial({
        map: nebulaTex,
        color: i % 4 === 0 ? "#68513e" : "#2f4a7a",
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const veil = new THREE.Sprite(veilMat);
    veil.position.set(Math.cos(a) * r, (rand() - 0.5) * 3.0, Math.sin(a) * r);
    veil.scale.set(34, 18, 1);
    group.add(veil);
  }

  group.rotation.set(0.42, 0.28, -0.36);
  return { group, uniforms };
}

function buildSpiralGalaxy(
  seed: number,
  radius: number,
  coreColorHex: string,
  armColorHex: string,
  coreGlowTex: THREE.CanvasTexture,
  pixelRatio: number,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const count = 1350;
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
    const isHaloDisk = rand() < 0.24;
    const arm = i % 2;
    const branchAngle = arm * Math.PI;
    const spin = rFrac * 4.4;
    const scatter = isHaloDisk
      ? rand() * Math.PI * 2
      : (rand() + rand() - 1.0) * (0.34 + rFrac * 0.72);
    const theta = isHaloDisk ? scatter : branchAngle + spin + scatter;

    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = (rand() - 0.5) * (0.42 * (1 - rFrac * 0.72));
    positions[i * 3 + 2] = Math.sin(theta) * r;

    const mixed = coreCol.clone().lerp(armCol, Math.min(1, rFrac * 1.25));
    const dim = isHaloDisk ? 0.55 : 0.92 - rFrac * 0.25;
    colors[i * 3] = mixed.r * dim;
    colors[i * 3 + 1] = mixed.g * dim;
    colors[i * 3 + 2] = mixed.b * dim;

    sizes[i] = 0.95 + (1 - rFrac) * 1.65 + rand() * 0.85;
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
    uBaseOpacity: { value: 0.34 },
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

  // True 3D inclined luminous spiral arm disc aligned directly with the stars
  const spiralTex = track(createSpiralGalaxyTexture(seed + 13, coreColorHex, armColorHex));
  const diskGeo = track(new THREE.PlaneGeometry(radius * 2.3, radius * 2.3));
  const diskMat = track(
    new THREE.MeshBasicMaterial({
      map: spiralTex,
      transparent: true,
      opacity: 0.28,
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
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const coreSprite = new THREE.Sprite(coreMat);
  coreSprite.scale.set(radius * 1.15, radius * 1.15, 1);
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

export interface PlanetRuntime {
  config: PlanetConfig;
  orbitMesh: THREE.Mesh;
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
    uColor: { value: THREE.Color };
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
  placeBlackHoleForViewport: (camera: THREE.PerspectiveCamera, isDesktopSplit: boolean, baseDistance: number) => void;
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

export function buildUniverseScene(pixelRatio: number): UniverseContext {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const scene = new THREE.Scene();

  // Physically inspired solar key lighting + balanced fill so inner worlds stay crisp near the Sun
  const sunLight = new THREE.PointLight(0xffcb8c, 30, 95, 0.22);
  sunLight.position.set(0, 0.1, 0);
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(0xcbe0fa, 0x1d2230, 0.54);
  scene.add(hemiLight);

  const cosmicFill = new THREE.DirectionalLight(0xb2c9eb, 0.36);
  cosmicFill.position.set(-12, 12, 14);
  scene.add(cosmicFill);

  const rimLight = new THREE.DirectionalLight(0x7c9ad0, 0.46);
  rimLight.position.set(10, 5, -12);
  scene.add(rimLight);

  // Multi-depth cosmic starfield, Milky Way band, nebulae & distant galaxies
  const deepSpaceGroup = new THREE.Group();
  scene.add(deepSpaceGroup);

  const starLayers = [
    buildStarField(3600, 74, 136, 1.1, 2.9, 0.88, 101, pixelRatio, track),
    buildStarField(1800, 40, 74, 1.4, 3.6, 0.94, 202, pixelRatio, track),
  ];
  starLayers.forEach((layer) => deepSpaceGroup.add(layer.points));

  const nearDustLayer = buildStarField(420, 18, 38, 1.2, 2.7, 0.42, 303, pixelRatio, track);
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

  const milkyWay = buildMilkyWayBand(nebulaTexA, pixelRatio, track);
  deepSpaceGroup.add(milkyWay.group);

  const nebulaConfigs = [
    { pos: [-24, 10, -56], scale: 54, color: "#2d4878", opacity: 0.28, tex: nebulaTexA },
    { pos: [24, -7, -60], scale: 58, color: "#3d537a", opacity: 0.24, tex: nebulaTexB },
    { pos: [4, 16, -68], scale: 50, color: "#68422b", opacity: 0.18, tex: nebulaTexA },
    { pos: [-16, -14, -58], scale: 46, color: "#223b63", opacity: 0.24, tex: nebulaTexB },
    { pos: [14, 11, -54], scale: 42, color: "#2b5268", opacity: 0.2, tex: nebulaTexA },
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

  const spiralGalaxies = [
    {
      galaxy: buildSpiralGalaxy(501, 5.8, "#ffd9b0", "#8ab0ea", softGlowTex, pixelRatio, track),
      pos: [34, -39, -64] as const,
      rot: [0.85, 0.34, 0.42] as const,
      spin: 0.018,
    },
    {
      galaxy: buildSpiralGalaxy(602, 5.2, "#dce7ff", "#759ad4", softGlowTex, pixelRatio, track),
      pos: [-2, -7, -60] as const,
      rot: [1.05, -0.45, -0.28] as const,
      spin: -0.013,
    },
    {
      galaxy: buildSpiralGalaxy(703, 4.8, "#f5d7b8", "#9cb6d9", softGlowTex, pixelRatio, track),
      pos: [-20, -44, -64] as const,
      rot: [0.62, 0.24, -0.52] as const,
      spin: 0.015,
    },
  ];
  spiralGalaxies.forEach(({ galaxy, pos, rot }) => {
    galaxy.group.position.set(pos[0], pos[1], pos[2]);
    galaxy.group.rotation.set(rot[0], rot[1], rot[2]);
    deepSpaceGroup.add(galaxy.group);
  });

  const clusters = [
    {
      cluster: buildStarCluster(801, 3.4, "#9ebef2", softGlowTex, pixelRatio, track),
      pos: [32, -26, -56] as const,
    },
    {
      cluster: buildStarCluster(802, 3.0, "#d2dff5", softGlowTex, pixelRatio, track),
      pos: [-18, -14, -54] as const,
    },
  ];
  clusters.forEach(({ cluster, pos }) => {
    cluster.group.position.set(pos[0], pos[1], pos[2]);
    deepSpaceGroup.add(cluster.group);
  });

  // =========================================================================
  // Deep-Space Black Hole (separate background object, never orbits the Sun)
  // =========================================================================
  const blackHoleGroup = new THREE.Group();
  scene.add(blackHoleGroup);

  const bhShadowGeo = track(new THREE.SphereGeometry(0.68, 48, 48));
  const bhShadowMat = track(new THREE.MeshBasicMaterial({ color: 0x010103 }));
  const bhShadowMesh = new THREE.Mesh(bhShadowGeo, bhShadowMat);
  bhShadowMesh.renderOrder = 2;
  blackHoleGroup.add(bhShadowMesh);

  const bhLensingUniforms = {
    uTime: { value: 0 },
    uHighlight: { value: 0 },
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
  const bhDiskOuter = 3.85;
  const bhDiskGeo = track(new THREE.RingGeometry(bhDiskInner, bhDiskOuter, 160, 8));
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
  bhDiskMesh.rotation.set(Math.PI * 0.405, 0.12, -0.22);
  bhDiskMesh.renderOrder = 3;
  blackHoleGroup.add(bhDiskMesh);

  const hitGeo = track(new THREE.SphereGeometry(1, 14, 14));
  const hitMat = track(new THREE.MeshBasicMaterial({ visible: false }));

  const bhHitMesh = new THREE.Mesh(hitGeo, hitMat);
  bhHitMesh.scale.setScalar(2.55);
  bhHitMesh.userData = { targetId: BLACK_HOLE_TELEMETRY.id };
  blackHoleGroup.add(bhHitMesh);

  // =========================================================================
  // Central Sun + Granulation + Corona + Pick Target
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
      [0.0, "rgba(255, 240, 205, 1.0)"],
      [0.18, "rgba(255, 168, 72, 0.82)"],
      [0.42, "rgba(255, 96, 22, 0.28)"],
      [0.72, "rgba(205, 52, 10, 0.05)"],
      [1.0, "rgba(0, 0, 0, 0.0)"],
    ])
  );

  const innerCoronaMat = track(
    new THREE.SpriteMaterial({
      map: coronaTex,
      color: 0xffc682,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const innerCorona = new THREE.Sprite(innerCoronaMat);
  innerCorona.scale.set(SUN_RADIUS * 2.85, SUN_RADIUS * 2.85, 1);
  scene.add(innerCorona);

  const outerCoronaMat = track(
    new THREE.SpriteMaterial({
      map: coronaTex,
      color: 0xff7724,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    })
  );
  const outerCorona = new THREE.Sprite(outerCoronaMat);
  outerCorona.scale.set(SUN_RADIUS * 3.7, SUN_RADIUS * 3.7, 1);
  scene.add(outerCorona);

  // Subtle hover/tap glow sprite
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

  // Asteroid Belt between Mars & Jupiter (single InstancedMesh draw call)
  const asteroidGeo = track(new THREE.DodecahedronGeometry(0.019, 0));
  const asteroidMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x9e958d,
      emissive: 0x3b3530,
      emissiveIntensity: 0.28,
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
  // 8 Real Planets + Clouds + Rings + Moon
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

  PLANETS.forEach((cfg, index) => {
    const thickness = 0.025;
    const innerR = cfg.orbitRadius - thickness * 0.5;
    const outerR = cfg.orbitRadius + thickness * 0.5;
    const orbitGeo = track(new THREE.RingGeometry(innerR, outerR, 224));

    const restOrbitColor = new THREE.Color("#ced6e2").lerp(new THREE.Color(cfg.baseColor), 0.22);
    const activeOrbitColor = new THREE.Color(cfg.baseColor);

    const orbitUniforms = {
      uInnerR: { value: innerR },
      uOuterR: { value: outerR },
      uOpacity: { value: 0.28 },
      uColor: { value: restOrbitColor.clone() },
    };
    const orbitMat = track(
      new THREE.ShaderMaterial({
        uniforms: orbitUniforms,
        vertexShader: ORBIT_VERTEX_SHADER,
        fragmentShader: ORBIT_FRAGMENT_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
    orbitMesh.rotation.x = -Math.PI / 2;
    scene.add(orbitMesh);

    const { map, bumpMap } = createPlanetMaps(cfg, index + 1, track);
    const material = track(
      new THREE.MeshStandardMaterial({
        map,
        ...(bumpMap ? { bumpMap, bumpScale: 0.022 } : {}),
        roughness: cfg.roughness,
        metalness: cfg.metalness,
        emissive: new THREE.Color(cfg.rimColor),
        emissiveIntensity: cfg.ratioToEarth <= 1.0 ? 0.28 : 0.1,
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
                  ? 0.78
                  : cfg.ratioToEarth <= 1.0
                    ? 0.52
                    : 0.48,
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
          emissiveIntensity: 0.18,
          roughness: 0.86,
        })
      );
      moonMesh = new THREE.Mesh(moonGeo, moonMat);
      scene.add(moonMesh);

      const moonOrbitGeo = track(new THREE.RingGeometry(0.96, 1.0, 64));
      const moonOrbitMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xc0c7d1,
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
      const inner = cfg.size * (isSaturn ? 1.38 : 1.38);
      const outer = cfg.size * (isSaturn ? 2.26 : 1.85);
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
          opacity: isSaturn ? 0.94 : 0.65,
          roughness: 0.55,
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
      orbitMesh,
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

  // Add Sun & Black Hole to interactive pick targets
  pickableHits.push(sunHitMesh, bhHitMesh);
  pickTargets.push(
    {
      telemetry: SUN_TELEMETRY,
      getWorldPosition: (out) => out.set(0, 0, 0),
      visualRadius: SUN_RADIUS,
    },
    {
      telemetry: BLACK_HOLE_TELEMETRY,
      getWorldPosition: (out) => out.copy(blackHoleGroup.position),
      visualRadius: 1.85,
    }
  );

  // Place the distant black hole cleanly in empty deep-space sky behind the solar system
  const tmpNdc = new THREE.Vector3();
  const tmpDir = new THREE.Vector3();
  const placeBlackHoleForViewport = (
    camera: THREE.PerspectiveCamera,
    isDesktopSplit: boolean,
    baseDistance: number
  ) => {
    camera.updateMatrixWorld();
    const targetNdcX = isDesktopSplit ? 0.65 : 0.6;
    const targetNdcY = isDesktopSplit ? 0.54 : 0.08;
    tmpNdc.set(targetNdcX, targetNdcY, 0.5).unproject(camera);
    tmpDir.copy(tmpNdc).sub(camera.position).normalize();
    const cosmicDepth = baseDistance + 24;
    blackHoleGroup.position.copy(camera.position).addScaledVector(tmpDir, cosmicDepth);
    const scaleMult = isDesktopSplit ? 1.28 : 1.05;
    blackHoleGroup.scale.setScalar(scaleMult);
  };

  const dummyMatrix = new THREE.Matrix4();
  const dummyPos = new THREE.Vector3();
  const dummyQuat = new THREE.Quaternion();
  const dummyScale = new THREE.Vector3();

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
      SUN_RADIUS * 2.85 * pulse * sunHover,
      SUN_RADIUS * 2.85 * pulse * sunHover,
      1
    );
    outerCorona.scale.set(
      SUN_RADIUS * 3.7 * pulse * sunHover,
      SUN_RADIUS * 3.7 * pulse * sunHover,
      1
    );

    // Animate deep-space Black Hole lensing & relativistic Keplerian accretion disk
    bhLensingUniforms.uTime.value = reducedMotion ? 0 : elapsed;
    bhDiskUniforms.uTime.value = reducedMotion ? 0 : elapsed;
    bhLensingUniforms.uHighlight.value += ((isBhActive ? 1 : 0) - bhLensingUniforms.uHighlight.value) * 0.16;
    bhDiskUniforms.uHighlight.value = bhLensingUniforms.uHighlight.value;
    bhLensingMesh.quaternion.copy(camera.quaternion);

    // Subtle cosmic twinkle + multi-layer parallax drift
    starLayers.forEach((layer) => {
      layer.uniforms.uTime.value = elapsed;
    });
    nearDustLayer.uniforms.uTime.value = elapsed;
    milkyWay.uniforms.uTime.value = elapsed;
    spiralGalaxies.forEach(({ galaxy, spin }) => {
      galaxy.uniforms.uTime.value = elapsed;
      if (!reducedMotion) {
        galaxy.group.rotation.y += dt * spin;
      }
    });
    clusters.forEach(({ cluster }) => {
      cluster.uniforms.uTime.value = elapsed;
    });

    const cosmicRot = reducedMotion ? 0 : elapsed * 0.0035;
    deepSpaceGroup.rotation.y = cosmicRot + parallaxX * 0.025;
    deepSpaceGroup.rotation.x = parallaxY * 0.015;
    nearDustLayer.points.rotation.y = cosmicRot * 2.1 + parallaxX * 0.065;
    nearDustLayer.points.rotation.x = parallaxY * 0.038;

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

    let activePlanet: PlanetRuntime | null = null;

    for (let i = 0; i < planetRuntimes.length; i++) {
      const p = planetRuntimes[i];
      const isActive = p.config.id === activeTargetId;
      if (isActive) activePlanet = p;

      if (!reducedMotion) {
        p.angle += dt * p.config.speed * 0.36;
        p.mesh.rotation.y += dt * p.config.spinSpeed;
        if (p.cloudMesh) {
          p.cloudMesh.rotation.y += dt * (p.config.spinSpeed * 1.18);
        }
      }

      // Gentle hover enlargement without overwhelming gas giant scale
      const targetHoverBoost = isActive ? (p.config.ratioToEarth < 1.5 ? 1.24 : 1.07) : 1;
      p.hoverBoost += (targetHoverBoost - p.hoverBoost) * 0.16;

      const r = p.config.orbitRadius * orbitScale;
      const x = Math.cos(p.angle) * r;
      const z = Math.sin(p.angle) * r;
      const pSize = p.config.size * planetScaleMult * p.hoverBoost;

      p.mesh.position.set(x, 0, z);
      p.mesh.scale.setScalar(pSize);

      p.hitMesh.position.set(x, 0, z);
      p.hitMesh.scale.setScalar(Math.max(p.config.size * planetScaleMult * 2.1, 0.34));

      if (p.cloudMesh) {
        p.cloudMesh.position.set(x, 0, z);
        p.cloudMesh.scale.setScalar(pSize);
      }

      if (p.atmoMesh) {
        p.atmoMesh.position.set(x, 0, z);
        p.atmoMesh.scale.setScalar(pSize);
      }

      if (p.ringMesh) {
        p.ringMesh.position.set(x, 0, z);
        p.ringMesh.scale.setScalar(planetScaleMult * p.hoverBoost);
      }

      if (p.moonMesh && p.moonOrbitMesh) {
        const moonAngle = elapsed * 1.45;
        const moonDist = pSize * 2.15;
        p.moonOrbitMesh.position.set(x, 0, z);
        p.moonOrbitMesh.scale.setScalar(moonDist);
        p.moonMesh.position.set(
          x + Math.cos(moonAngle) * moonDist,
          Math.sin(moonAngle) * moonDist * 0.12,
          z + Math.sin(moonAngle) * moonDist
        );
        p.moonMesh.scale.setScalar(EARTH_RADIUS * 0.24 * planetScaleMult);
      }

      const baseRingOpacity = orbitScale < 0.85 ? 0.34 : 0.26;
      const targetOpacity = isActive ? 0.86 : baseRingOpacity;
      p.orbitUniforms.uOpacity.value += (targetOpacity - p.orbitUniforms.uOpacity.value) * 0.16;

      const baseEmissive = p.config.ratioToEarth <= 1.0 ? 0.28 : 0.1;
      const targetEmissive = isActive ? 0.45 : baseEmissive;
      p.material.emissiveIntensity += (targetEmissive - p.material.emissiveIntensity) * 0.16;

      const targetColor = isActive ? p.activeOrbitColor : p.restOrbitColor;
      p.orbitUniforms.uColor.value.lerp(targetColor, 0.16);
    }

    if (activePlanet) {
      highlightSprite.position.copy(activePlanet.mesh.position);
      const glowScale = Math.max(activePlanet.config.size * planetScaleMult * 4.5, 0.55);
      highlightSprite.scale.set(glowScale, glowScale, 1);
      highlightMat.color.set(activePlanet.config.rimColor);
      highlightMat.opacity += (0.5 - highlightMat.opacity) * 0.18;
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
