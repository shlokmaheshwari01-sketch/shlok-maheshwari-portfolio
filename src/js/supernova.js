import * as THREE from 'three';

/**
 * Standardized Supernova Color Palette (Dark Blue, Purple, Dark Orange)
 * Mirrors the CSS tokens defined in src/styles/design-system.css.
 */
export const SUPERNOVA_PALETTE = {
  dark: {
    blue: 0x3b82f6,
    purple: 0xa855f7,
    orange: 0xf97316,
    opacity: 0.9,
  },
  light: {
    blue: 0x1e3a8a,
    purple: 0x7e22ce,
    orange: 0xc2410c,
    opacity: 0.92,
  },
};

export function getSupernovaThemeColors(theme = 'dark') {
  return SUPERNOVA_PALETTE[theme] || SUPERNOVA_PALETTE.dark;
}

const VERTEX_SHADER = `
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Precision-safe, bounded 3D Gyroid FBM + domain-warped supernova color mix
const FRAGMENT_SHADER = `
  precision highp float;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uBlue;
  uniform vec3 uPurple;
  uniform vec3 uOrange;
  varying vec3 vLocalPos;

  float gyroid(vec3 p) {
    return dot(sin(p), cos(p.yzx));
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * gyroid(p);
      p = p.yzx * 1.93 + vec3(1.7, -2.3, 1.3) + vec3(0.45 * v);
      a *= 0.52;
    }
    return v;
  }

  void main() {
    float t = mod(uTime, 1000.0);
    vec3 p = vLocalPos * 2.1;

    vec3 warp = vec3(
      fbm(p + vec3(t * 0.35, -t * 0.25, t * 0.20)),
      fbm(p.yzx + vec3(-t * 0.28, t * 0.38, -t * 0.22) + vec3(4.2, -1.5, 2.7)),
      fbm(p.zxy + vec3(t * 0.22, t * 0.31, -t * 0.34) + vec3(-3.1, 5.4, -2.2))
    );
    vec3 q = p + warp * 0.85;

    float n1 = fbm(q + vec3(t * 0.22, 0.0, -t * 0.16));
    float n2 = fbm(q.yzx + vec3(3.4, -2.1, 1.9) - vec3(0.0, t * 0.24, t * 0.18));
    float n3 = fbm(q.zxy + vec3(-2.7, 3.8, -4.1) + vec3(-t * 0.19, t * 0.15, 0.0));

    float wB = pow(0.5 + 0.5 * sin(n1 * 2.3 + 0.4), 2.1) + 0.02;
    float wP = pow(0.5 + 0.5 * sin(n2 * 2.3 + 2.5), 2.1) + 0.02;
    float wO = pow(0.5 + 0.5 * sin(n3 * 2.3 + 4.6), 2.1) + 0.02;
    float wSum = wB + wP + wO;

    vec3 color = (uBlue * wB + uPurple * wP + uOrange * wO) / wSum;
    gl_FragColor = vec4(color, uOpacity);
    #include <colorspace_fragment>
  }
`;

/**
 * Create a Three.js ShaderMaterial that renders an organic, domain-warped
 * supernova mix of dark blue, purple, and dark orange across every line segment.
 */
export function createSupernovaWireframeMaterial(theme = 'dark') {
  const palette = getSupernovaThemeColors(theme);
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: palette.opacity },
      uBlue: { value: new THREE.Color(palette.blue) },
      uPurple: { value: new THREE.Color(palette.purple) },
      uOrange: { value: new THREE.Color(palette.orange) },
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
}

export function updateSupernovaMaterialTheme(material, theme = 'dark') {
  if (!material?.uniforms) return;
  const palette = getSupernovaThemeColors(theme);
  material.uniforms.uBlue.value.setHex(palette.blue);
  material.uniforms.uPurple.value.setHex(palette.purple);
  material.uniforms.uOrange.value.setHex(palette.orange);
  material.uniforms.uOpacity.value = palette.opacity;
}
