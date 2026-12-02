import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean; rendererLabel: string } {
  try {
    const probe = document.createElement("canvas");
    const gl2 = probe.getContext("webgl2");
    const gl = gl2 || probe.getContext("webgl") || probe.getContext("experimental-webgl");
    if (!gl) {
      return { supported: false, isSoftwareGl: false, rendererLabel: "none" };
    }
    const dbg = (gl as WebGLRenderingContext).getExtension("WEBGL_debug_renderer_info");
    const label = dbg
      ? String((gl as WebGLRenderingContext).getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "")
      : String((gl as WebGLRenderingContext).getParameter((gl as WebGLRenderingContext).RENDERER) || "");
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(label);
    return { supported: true, isSoftwareGl, rendererLabel: label };
  } catch {
    return { supported: false, isSoftwareGl: false, rendererLabel: "error" };
  }
}

export interface RetroPipeline {
  renderer: THREE.WebGLRenderer;
  isSoftwareGl: boolean;
  envMap: THREE.Texture;
  render: (scene: THREE.Scene, camera: THREE.Camera, elapsedSeconds: number) => void;
  resize: (width: number, height: number) => void;
  afterDraw: (scheduleNext: () => void) => number;
  setPixelScaleWidth: (targetWidth: number) => void;
  dispose: () => void;
}

const RETRO_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const RETRO_FRAG = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform vec2 uLowRes;
  uniform float uTime;
  uniform float uDitherStrength;
  uniform float uGrainStrength;
  uniform float uVignette;
  varying vec2 vUv;

  float bayer4x4(vec2 p) {
    int x = int(mod(p.x, 4.0));
    int y = int(mod(p.y, 4.0));
    int idx = x + y * 4;
    if (idx == 0) return 0.0 / 16.0;
    if (idx == 1) return 8.0 / 16.0;
    if (idx == 2) return 2.0 / 16.0;
    if (idx == 3) return 10.0 / 16.0;
    if (idx == 4) return 12.0 / 16.0;
    if (idx == 5) return 4.0 / 16.0;
    if (idx == 6) return 14.0 / 16.0;
    if (idx == 7) return 6.0 / 16.0;
    if (idx == 8) return 3.0 / 16.0;
    if (idx == 9) return 11.0 / 16.0;
    if (idx == 10) return 1.0 / 16.0;
    if (idx == 11) return 9.0 / 16.0;
    if (idx == 12) return 15.0 / 16.0;
    if (idx == 13) return 7.0 / 16.0;
    if (idx == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    // Snap UV strictly to low-res texel centers
    vec2 snappedUv = (floor(vUv * uLowRes) + 0.5) / uLowRes;
    vec3 col = texture2D(tDiffuse, snappedUv).rgb;

    // Subtle PS1-inspired 4x4 ordered dither + color quantization (~32 levels/channel)
    vec2 pixCoord = floor(vUv * uLowRes);
    float dither = (bayer4x4(pixCoord) - 0.5) * uDitherStrength;
    col = clamp(col + dither, 0.0, 1.0);
    col = floor(col * 34.0 + 0.5) / 34.0;

    // Gentle nostalgic analog grain
    float n = (hash12(pixCoord + floor(uTime * 10.0)) - 0.5) * uGrainStrength;
    col = clamp(col + n, 0.0, 1.0);

    // Subtle cozy edge vignette
    vec2 centered = vUv - 0.5;
    float vig = 1.0 - dot(centered, centered) * uVignette;
    col *= clamp(vig, 0.72, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createRetroPipeline(
  container: HTMLElement,
  scene: THREE.Scene,
  onContextLost: () => void,
  onContextRestored: () => void
): RetroPipeline {
  const probe = detectSoftwareWebGL();
  const isSoftwareGl = probe.isSoftwareGl;

  const renderer = new THREE.WebGLRenderer({
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
    stencil: false
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = !isSoftwareGl;
  if (!isSoftwareGl) {
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  renderer.domElement.className = "retro-3d-canvas";
  renderer.domElement.setAttribute("aria-label", "Interactive low-resolution 3D bedroom");
  container.appendChild(renderer.domElement);

  const handleLost = (e: Event) => {
    e.preventDefault();
    onContextLost();
  };
  const handleRestored = () => {
    onContextRestored();
  };
  renderer.domElement.addEventListener("webglcontextlost", handleLost);
  renderer.domElement.addEventListener("webglcontextrestored", handleRestored);

  // Subtle PMREM RoomEnvironment so retro matte materials & CRT/brass have grounded lighting
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envTarget = pmrem.fromScene(envScene, 0.04);
  envScene.dispose();
  pmrem.dispose();
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.22;

  // Low-res offscreen render target for genuine retro pixelation
  let targetWidth = isSoftwareGl ? 320 : 400;
  let lowW = targetWidth;
  let lowH = Math.round((targetWidth * 10) / 16);

  const lowResTarget = new THREE.WebGLRenderTarget(lowW, lowH, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
    stencilBuffer: false,
    generateMipmaps: false
  });
  lowResTarget.texture.colorSpace = THREE.SRGBColorSpace;

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postUniforms = {
    tDiffuse: { value: lowResTarget.texture },
    uLowRes: { value: new THREE.Vector2(lowW, lowH) },
    uTime: { value: 0 },
    uDitherStrength: { value: isSoftwareGl ? 0.015 : 0.022 },
    uGrainStrength: { value: isSoftwareGl ? 0.016 : 0.028 },
    uVignette: { value: 0.28 }
  };
  const postGeo = new THREE.PlaneGeometry(2, 2);
  const postMat = new THREE.ShaderMaterial({
    uniforms: postUniforms,
    vertexShader: RETRO_VERT,
    fragmentShader: RETRO_FRAG,
    depthTest: false,
    depthWrite: false
  });
  const postQuad = new THREE.Mesh(postGeo, postMat);
  postQuad.frustumCulled = false;
  postScene.add(postQuad);

  let hostW = Math.max(1, container.clientWidth);
  let hostH = Math.max(1, container.clientHeight);

  const updateSizes = (w: number, h: number) => {
    hostW = Math.max(1, w);
    hostH = Math.max(1, h);
    renderer.setSize(hostW, hostH, false);

    const aspect = hostW / hostH;
    lowW = targetWidth;
    lowH = Math.max(140, Math.round(targetWidth / aspect));
    lowResTarget.setSize(lowW, lowH);
    postUniforms.uLowRes.value.set(lowW, lowH);
  };

  updateSizes(hostW, hostH);

  let softwareTimer: number | null = null;
  let rafId = 0;

  return {
    renderer,
    isSoftwareGl,
    envMap: envTarget.texture,
    resize: updateSizes,
    setPixelScaleWidth: (w: number) => {
      targetWidth = Math.max(240, Math.min(640, Math.round(w)));
      updateSizes(hostW, hostH);
    },
    render: (mainScene: THREE.Scene, camera: THREE.Camera, elapsedSeconds: number) => {
      postUniforms.uTime.value = elapsedSeconds;
      renderer.setRenderTarget(lowResTarget);
      renderer.clear();
      renderer.render(mainScene, camera);

      renderer.setRenderTarget(null);
      renderer.render(postScene, postCamera);
    },
    afterDraw: (scheduleNext: () => void) => {
      if (isSoftwareGl) {
        const gl = renderer.getContext();
        if (gl instanceof WebGL2RenderingContext) {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          if (sync) {
            gl.flush();
            gl.deleteSync(sync);
          }
        } else {
          gl.finish();
        }
        if (softwareTimer) window.clearTimeout(softwareTimer);
        softwareTimer = window.setTimeout(() => {
          rafId = requestAnimationFrame(scheduleNext);
        }, 72);
        return rafId;
      }
      rafId = requestAnimationFrame(scheduleNext);
      return rafId;
    },
    dispose: () => {
      if (softwareTimer) window.clearTimeout(softwareTimer);
      if (rafId) cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("webglcontextlost", handleLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleRestored);
      postGeo.dispose();
      postMat.dispose();
      lowResTarget.dispose();
      envTarget.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}
