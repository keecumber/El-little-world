import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CharacterBundle, createRoomCharacters, JamirPose } from "./characters";
import { createRetroPipeline, detectSoftwareWebGL, RetroPipeline } from "./postprocess";
import { buildRetroRoom, BuiltRoom } from "./roomGeometry";
import { createRoomTextures, RoomTextureSet, SkyMode } from "./textures";

export type LightingMode = "bright" | "warm" | "night";

export interface RetroCallbacks {
  onInteract: (id: string, kind: "object" | "egg", clientX: number, clientY: number) => void;
  onHoverChange: (id: string | null, kind: "object" | "egg" | null) => void;
  onJamirPetRub: (clientX: number, clientY: number) => void;
  onWalkModeChanged?: (walking: boolean) => void;
}

export interface RetroBridge {
  ready: boolean;
  isSupported: boolean;
  resize: () => void;
  setLighting: (mode: LightingMode) => void;
  setSky: (mode: SkyMode) => void;
  setPosterImage: (url: string) => void;
  updateClock: (hours: number, minutes: number) => void;
  setJukeboxPlaying: (playing: boolean) => void;
  triggerObjectFx: (id: string, type: "bounce" | "wiggle") => void;
  getTargetScreenPercent: (id: string) => { left: number; top: number } | null;
  jamir: {
    setPose: (pose: JamirPose) => void;
    walkToSpot: (spotId: string, preferPose?: JamirPose) => void;
    walkToStagePoint: (clientX: number, clientY: number) => void;
    wagTail: (durationMs?: number) => void;
    jumpHappy: () => void;
  };
  michaela: {
    speak: (excited: boolean) => void;
    tilt: () => void;
  };
  marjorie: {
    react: (action: "bite" | "open" | "shake" | "wobble") => void;
  };
  setWalkMode: (enabled: boolean) => void;
  isWalkMode: () => boolean;
  resetCamera: () => void;
  setDpadInput: (dx: number, dz: number) => void;
  focusTarget: (id: string) => void;
  syncLabels: () => void;
}

declare global {
  interface Window {
    __EL_RETRO_3D__?: RetroBridge;
  }
}

const DEFAULT_CAM_POS = new THREE.Vector3(4.25, 3.75, 5.85);
const DEFAULT_CAM_TARGET = new THREE.Vector3(-0.15, 1.0, -0.4);

const JAMIR_3D_SPOTS: Record<string, { x: number; y: number; z: number; preferPose?: JamirPose }> = {
  centerRug: { x: 0.05, y: 0.025, z: 0.45, preferPose: "sit" },
  nearWindow: { x: -0.45, y: 0.025, z: -1.65, preferPose: "look" },
  byComputer: { x: 0.85, y: 0.025, z: -0.95, preferPose: "sit" },
  sunlitRug: { x: 0.65, y: 0.025, z: 0.82, preferPose: "stretch" },
  onBed: { x: -2.42, y: 0.68, z: -0.48, preferPose: "sleep" },
  nearMichaela: { x: -2.62, y: 0.68, z: 0.12, preferPose: "sleep" },
  nearMarjorie: { x: -1.48, y: 0.025, z: 1.42, preferPose: "sleep" }
};

class RetroBedroomController {
  private mountEl: HTMLElement | null = null;
  private stageEl: HTMLElement | null = null;
  private fallbackEl: HTMLElement | null = null;

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private pipeline: RetroPipeline | null = null;
  private textures: RoomTextureSet | null = null;
  private room: BuiltRoom | null = null;
  private chars: CharacterBundle | null = null;

  private hemiLight!: THREE.HemisphereLight;
  private keyLight!: THREE.DirectionalLight;
  private lampLight!: THREE.PointLight;
  private crtLight!: THREE.PointLight;

  private lightingMode: LightingMode = "bright";
  private skyMode: SkyMode = "day";
  private jukeboxPlaying = false;
  private walkMode = false;
  private callbacks: RetroCallbacks | null = null;

  private hoveredId: string | null = null;
  private hoveredKind: "object" | "egg" | null = null;
  private pointerDown = false;
  private pointerDownX = 0;
  private pointerDownY = 0;
  private lastRubAt = 0;

  private camGoalPos = new THREE.Vector3().copy(DEFAULT_CAM_POS);
  private camGoalTarget = new THREE.Vector3().copy(DEFAULT_CAM_TARGET);
  private camTweenActive = false;

  private keysDown = new Set<string>();
  private dpadVec = new THREE.Vector2(0, 0);

  // Pre-allocated math helpers (zero per-frame heap allocation)
  private raycaster = new THREE.Raycaster();
  private ndc = new THREE.Vector2();
  private projVec = new THREE.Vector3();
  private headVec = new THREE.Vector3();
  private walkDelta = new THREE.Vector3();
  private camForward = new THREE.Vector3();
  private camRight = new THREE.Vector3();
  private floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.025);
  private floorHit = new THREE.Vector3();

  private lastFrameMs = 0;
  private elapsedSeconds = 0;
  private disposed = false;
  private paused = false;
  private resizeObserver: ResizeObserver | null = null;
  private pendingUrlPoster = "";

  init(callbacks: RetroCallbacks): boolean {
    this.callbacks = callbacks;
    this.mountEl = document.getElementById("room-3d-mount");
    this.stageEl = document.getElementById("room-stage");
    this.fallbackEl = document.getElementById("room-3d-fallback");

    if (!this.mountEl || !this.stageEl) return false;

    const probe = detectSoftwareWebGL();
    if (!probe.supported) {
      this.showFallback("WebGL is unavailable on this browser. You can still browse all portfolio sections below.");
      return false;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1f1b18);
    this.scene.fog = new THREE.FogExp2(0x211c19, 0.032);

    const w = this.mountEl.clientWidth;
    const h = this.mountEl.clientHeight;
    const initialAspect = w > 10 && h > 10 ? w / h : 1.6;
    this.camera = new THREE.PerspectiveCamera(40, initialAspect, 0.2, 42);
    this.camera.position.copy(DEFAULT_CAM_POS);

    try {
      this.pipeline = createRetroPipeline(
        this.mountEl,
        this.scene,
        () => this.handleContextLost(),
        () => this.handleContextRestored()
      );
    } catch {
      this.showFallback("Could not initialize 3D view. Please reload or use a WebGL-capable browser.");
      return false;
    }

    // Raycaster checks layer 1 invisible proxy hitboxes only
    this.raycaster.layers.set(1);

    this.setupLights();
    this.textures = createRoomTextures();
    this.room = buildRetroRoom(this.textures);
    this.scene.add(this.room.root);
    if (this.pendingUrlPoster) {
      this.room.setPosterImage(this.pendingUrlPoster);
    }

    this.chars = createRoomCharacters(this.scene, this.textures);

    this.setupControls();
    this.bindEvents();
    this.applyLightingAndSky(0);

    this.lastFrameMs = performance.now();
    this.loop();
    return true;
  }

  private showFallback(msg: string) {
    if (this.fallbackEl) {
      const p = this.fallbackEl.querySelector("p");
      if (p) p.textContent = msg;
      this.fallbackEl.classList.remove("is-hidden");
    }
  }

  private handleContextLost() {
    this.paused = true;
    this.showFallback("3D graphics paused because the browser freed WebGL memory.");
  }

  private handleContextRestored() {
    if (this.fallbackEl) this.fallbackEl.classList.add("is-hidden");
    this.paused = false;
    this.lastFrameMs = performance.now();
    this.loop();
  }

  private setupLights() {
    this.hemiLight = new THREE.HemisphereLight(0xd9ccb2, 0x3b2b22, 0.88);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffe9c8, 1.35);
    this.keyLight.position.set(3.2, 6.2, 3.8);
    this.keyLight.castShadow = !this.pipeline?.isSoftwareGl;
    if (this.keyLight.castShadow) {
      this.keyLight.shadow.mapSize.set(512, 512);
      this.keyLight.shadow.camera.near = 1.0;
      this.keyLight.shadow.camera.far = 16;
      this.keyLight.shadow.camera.left = -5.5;
      this.keyLight.shadow.camera.right = 5.5;
      this.keyLight.shadow.camera.top = 5.5;
      this.keyLight.shadow.camera.bottom = -5.5;
      this.keyLight.shadow.bias = -0.0015;
    }
    this.scene.add(this.keyLight);

    this.lampLight = new THREE.PointLight(0xffb869, 0.65, 6.8, 1.45);
    this.lampLight.position.set(-1.72, 1.24, -2.65);
    this.scene.add(this.lampLight);

    this.crtLight = new THREE.PointLight(0x5f9c9a, 0.42, 2.8, 1.6);
    this.crtLight.position.set(1.75, 1.38, -2.0);
    this.scene.add(this.crtLight);
  }

  private setupControls() {
    if (!this.pipeline) return;
    this.controls = new OrbitControls(this.camera, this.pipeline.renderer.domElement);
    this.controls.target.copy(DEFAULT_CAM_TARGET);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.09;
    this.controls.enablePan = false;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.78;
    // Keep camera inside cutaway viewing arc so back/left walls never obscure room
    this.controls.minAzimuthAngle = -0.14;
    this.controls.maxAzimuthAngle = 1.42;
    this.controls.minPolarAngle = 0.42;
    this.controls.maxPolarAngle = 1.32;
    this.controls.minDistance = 3.6;
    this.controls.maxDistance = 10.2;
    this.controls.update();

    this.controls.addEventListener("start", () => {
      // User manual drag always cancels any camera focus tween
      this.camTweenActive = false;
    });
  }

  private bindEvents() {
    if (!this.pipeline || !this.mountEl) return;
    const dom = this.pipeline.renderer.domElement;

    const toNdc = (clientX: number, clientY: number) => {
      const rect = dom.getBoundingClientRect();
      this.ndc.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      this.ndc.y = -(((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    };

    const raycastAt = (clientX: number, clientY: number): { id: string; kind: "object" | "egg" } | null => {
      if (!this.room || !this.chars) return null;
      toNdc(clientX, clientY);
      this.raycaster.setFromCamera(this.ndc, this.camera);
      const targets = [...this.room.proxyMeshes, ...this.chars.proxyMeshes];
      const hits = this.raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        const ud = hits[0].object.userData;
        if (ud?.targetId) {
          return { id: String(ud.targetId), kind: ud.targetKind === "egg" ? "egg" : "object" };
        }
      }
      return null;
    };

    dom.addEventListener("pointerdown", (e) => {
      this.pointerDown = true;
      this.pointerDownX = e.clientX;
      this.pointerDownY = e.clientY;
    });

    dom.addEventListener("pointermove", (e) => {
      const hit = raycastAt(e.clientX, e.clientY);
      const nextId = hit ? hit.id : null;
      const nextKind = hit ? hit.kind : null;

      // Support petting Jamir by rubbing mouse/finger across him
      if (nextId === "jamir" && (e.pointerType !== "mouse" || e.buttons > 0)) {
        const now = performance.now();
        if (now - this.lastRubAt > 950) {
          this.lastRubAt = now;
          this.callbacks?.onJamirPetRub(e.clientX, e.clientY);
        }
      }

      if (nextId !== this.hoveredId || nextKind !== this.hoveredKind) {
        this.hoveredId = nextId;
        this.hoveredKind = nextKind;
        dom.style.cursor = nextId ? "pointer" : "grab";
        this.callbacks?.onHoverChange(nextId, nextKind);
      }
    });

    dom.addEventListener("pointerleave", () => {
      if (this.hoveredId !== null) {
        this.hoveredId = null;
        this.hoveredKind = null;
        dom.style.cursor = "grab";
        this.callbacks?.onHoverChange(null, null);
      }
    });

    dom.addEventListener("pointerup", (e) => {
      if (!this.pointerDown) return;
      this.pointerDown = false;
      const dist = Math.hypot(e.clientX - this.pointerDownX, e.clientY - this.pointerDownY);
      // Only treat as object tap/click if user did not drag to orbit
      if (dist > 9) return;

      const hit = raycastAt(e.clientX, e.clientY);
      if (hit) {
        this.callbacks?.onInteract(hit.id, hit.kind, e.clientX, e.clientY);
      }
    });

    this.resizeObserver = new ResizeObserver(() => {
      if (!this.mountEl || !this.pipeline) return;
      const w = Math.max(1, this.mountEl.clientWidth);
      const h = Math.max(1, this.mountEl.clientHeight);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.pipeline.resize(w, h);
    });
    this.resizeObserver.observe(this.mountEl);

    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    document.addEventListener("visibilitychange", this.onVisibilityChange);
  }

  private onKeyDown = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const key = e.key.toLowerCase();
    if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
      this.keysDown.add(key);
    }
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keysDown.delete(e.key.toLowerCase());
  };

  private onVisibilityChange = () => {
    this.paused = document.hidden;
    if (!this.paused) {
      this.lastFrameMs = performance.now();
    }
  };

  setLighting(mode: LightingMode) {
    this.lightingMode = mode;
    this.applyLightingAndSky(0.4);
  }

  setSky(mode: SkyMode) {
    this.skyMode = mode;
    this.room?.setSkyTexture(mode);
    this.applyLightingAndSky(0.4);
  }

  private applyLightingAndSky(_fade: number) {
    if (!this.room || !this.scene) return;
    // Ambient & key color shift based on sky + lamp lighting
    let bgHex = 0x1f1b18;
    let keyCol = 0xffe6c2;
    let keyInt = 1.3;
    let hemiInt = 0.85;
    let lampInt = 0.7;
    let lampEmissive = 0.3;

    if (this.skyMode === "sunset") {
      keyCol = 0xe89a70;
      keyInt = 1.05;
      hemiInt = 0.68;
      bgHex = 0x221819;
    } else if (this.skyMode === "night") {
      keyCol = 0x7690ad;
      keyInt = 0.55;
      hemiInt = 0.45;
      bgHex = 0x13171e;
    } else if (this.skyMode === "rain") {
      keyCol = 0x9aa9b2;
      keyInt = 0.78;
      hemiInt = 0.65;
      bgHex = 0x191e22;
    }

    if (this.lightingMode === "warm") {
      keyInt *= 0.68;
      hemiInt *= 0.72;
      lampInt = 2.05;
      lampEmissive = 0.95;
    } else if (this.lightingMode === "night") {
      keyInt *= 0.28;
      hemiInt *= 0.42;
      lampInt = 2.65;
      lampEmissive = 1.3;
      bgHex = 0x111318;
    }

    this.scene.background = new THREE.Color(bgHex);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.setHex(bgHex);
    }
    this.keyLight.color.setHex(keyCol);
    this.keyLight.intensity = keyInt;
    this.hemiLight.intensity = hemiInt;
    this.lampLight.intensity = lampInt;
    this.room.lampShadeMat.emissiveIntensity = lampEmissive;
    this.room.lampBulbMat.emissiveIntensity = lampEmissive * 1.25;

    const beamMat = this.room.sunbeamMesh.material as THREE.MeshBasicMaterial;
    beamMat.opacity =
      this.lightingMode === "night" || this.skyMode === "rain"
        ? 0.02
        : this.skyMode === "night"
        ? 0.035
        : 0.075;
  }

  setPosterImage(url: string) {
    this.pendingUrlPoster = url || "";
    this.room?.setPosterImage(this.pendingUrlPoster);
  }

  updateClock(hours: number, minutes: number) {
    if (!this.room) return;
    const hourRad = -(((hours % 12) + minutes / 60) * 30 * Math.PI) / 180;
    const minRad = -(minutes * 6 * Math.PI) / 180;
    this.room.clockHourHand.rotation.z = hourRad;
    this.room.clockMinuteHand.rotation.z = minRad;
  }

  setJukeboxPlaying(playing: boolean) {
    this.jukeboxPlaying = playing;
    if (!this.room) return;
    this.room.jukeboxNotesGroup.visible = playing;
    this.room.jukeboxGlowMat.emissiveIntensity = playing ? 0.65 : 0.12;
  }

  triggerObjectFx(id: string, type: "bounce" | "wiggle") {
    const t = this.room?.targets.get(id);
    if (!t) return;
    if (type === "bounce") t.bouncePhase = 1.0;
    else t.wigglePhase = 1.0;
  }

  getTargetScreenPercent(id: string): { left: number; top: number } | null {
    if (!this.stageEl || !this.camera) return null;
    if (id === "jamir" && this.chars) {
      this.chars.jamir.getHeadWorldPos(this.headVec);
    } else if (id === "plushie1" && this.chars) {
      this.chars.michaela.getHeadWorldPos(this.headVec);
    } else if (id === "plushie2" && this.chars) {
      this.chars.marjorie.getHeadWorldPos(this.headVec);
    } else {
      const t = this.room?.targets.get(id);
      if (!t) return null;
      this.headVec.copy(t.labelWorldPos);
    }

    this.projVec.copy(this.headVec).project(this.camera);
    const left = ((this.projVec.x + 1) * 0.5) * 100;
    const top = ((-this.projVec.y + 1) * 0.5) * 100;
    return {
      left: Math.min(92, Math.max(8, left)),
      top: Math.min(90, Math.max(8, top))
    };
  }

  syncLabels() {
    if (!this.stageEl) return;
    const tags = this.stageEl.querySelectorAll<HTMLElement>(".room-tag[data-label-id]");
    tags.forEach((el) => {
      const id = el.dataset.labelId;
      if (!id) return;
      const pos = this.getTargetScreenPercent(id);
      if (pos) {
        el.style.left = `${pos.left.toFixed(2)}%`;
        el.style.top = `${pos.top.toFixed(2)}%`;
      }
    });

    const jamirTag = document.getElementById("jamir-name-tag");
    if (jamirTag) {
      const jPos = this.getTargetScreenPercent("jamir");
      if (jPos) {
        jamirTag.style.left = `${jPos.left.toFixed(2)}%`;
        jamirTag.style.top = `${jPos.top.toFixed(2)}%`;
      }
    }
  }

  focusTarget(id: string) {
    if (this.walkMode) return;
    const t = this.room?.targets.get(id);
    if (!t) return;
    this.camGoalTarget.copy(t.basePos).add(new THREE.Vector3(0, 0.45, 0));
    this.camGoalPos.copy(t.basePos).add(t.focusOffset);
    // Keep camera inside cutaway viewing quadrant
    this.camGoalPos.x = Math.max(-2.2, Math.min(5.8, this.camGoalPos.x));
    this.camGoalPos.y = Math.max(1.4, Math.min(5.4, this.camGoalPos.y));
    this.camGoalPos.z = Math.max(0.2, Math.min(6.4, this.camGoalPos.z));
    this.camTweenActive = true;
  }

  resetCamera() {
    this.camGoalPos.copy(DEFAULT_CAM_POS);
    this.camGoalTarget.copy(DEFAULT_CAM_TARGET);
    this.camTweenActive = true;
  }

  setWalkMode(enabled: boolean) {
    this.walkMode = enabled;
    this.chars?.walker.setActive(enabled);
    if (enabled && this.chars) {
      this.chars.walker.resetPosition();
      this.camTweenActive = false;
    } else {
      this.resetCamera();
    }
    this.callbacks?.onWalkModeChanged?.(enabled);
  }

  isWalkMode() {
    return this.walkMode;
  }

  setDpadInput(dx: number, dz: number) {
    this.dpadVec.set(dx, dz);
  }

  walkJamirToSpot(spotId: string, preferPose?: JamirPose) {
    const s = JAMIR_3D_SPOTS[spotId] || JAMIR_3D_SPOTS.centerRug;
    this.chars?.jamir.walkTo(s.x, s.y, s.z, preferPose || s.preferPose || "sit");
  }

  resize() {
    if (!this.mountEl || !this.pipeline || !this.camera) return;
    const w = Math.max(1, this.mountEl.clientWidth);
    const h = Math.max(1, this.mountEl.clientHeight);
    if (w <= 1 || h <= 1) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.pipeline.resize(w, h);
  }

  setJamirPose(pose: JamirPose) {
    this.chars?.jamir.setPose(pose);
  }

  wagJamirTail(durationMs = 1500) {
    this.chars?.jamir.wagTail(durationMs);
  }

  jumpJamirHappy() {
    this.chars?.jamir.jumpHappy();
  }

  speakMichaela(excited: boolean) {
    this.chars?.michaela.triggerSpeak(excited);
  }

  tiltMichaela() {
    this.chars?.michaela.triggerTilt();
  }

  reactMarjorie(action: "bite" | "open" | "shake" | "wobble") {
    this.chars?.marjorie.triggerAction(action);
  }

  walkJamirToStagePoint(clientX: number, clientY: number) {
    if (!this.pipeline || !this.chars) return;
    const dom = this.pipeline.renderer.domElement;
    const rect = dom.getBoundingClientRect();
    this.ndc.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    this.ndc.y = -(((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    if (this.raycaster.ray.intersectPlane(this.floorPlane, this.floorHit)) {
      const cx = Math.max(-1.2, Math.min(2.2, this.floorHit.x));
      const cz = Math.max(-1.4, Math.min(2.1, this.floorHit.z));
      this.chars.jamir.walkTo(cx, 0.025, cz, "sit");
    }
  }

  private updateAnimations(dt: number, elapsed: number) {
    if (!this.room || !this.chars) return;

    // 1. Subtle room life (curtains, plants, window particles, jukebox notes)
    this.room.curtainLeft.rotation.z = Math.sin(elapsed * 1.1) * 0.025;
    this.room.curtainRight.rotation.z = -Math.sin(elapsed * 1.1 + 0.5) * 0.025;
    this.room.plant1Group.rotation.z = Math.sin(elapsed * 1.35) * 0.03;
    this.room.plant2Group.rotation.z = Math.sin(elapsed * 1.2 + 1.4) * 0.025;

    this.room.skyParticles.children.forEach((p, idx) => {
      p.position.x = -0.65 + (((elapsed * 0.08 + idx * 0.38) % 1.4));
    });

    if (this.jukeboxPlaying) {
      this.room.jukeboxNotesGroup.position.y = 1.52 + Math.sin(elapsed * 3.8) * 0.08;
      this.room.jukeboxNotesGroup.rotation.y = elapsed * 1.2;
    }

    // 2. Hover lift + interaction bounce/wiggle on 3D targets
    this.room.targets.forEach((t) => {
      const isHovered = this.hoveredId === t.id;
      let yOffset = isHovered ? 0.045 : 0;
      let rotZ = 0;

      if (t.bouncePhase > 0) {
        t.bouncePhase = Math.max(0, t.bouncePhase - dt * 2.5);
        yOffset += Math.sin(t.bouncePhase * Math.PI) * 0.14;
      }
      if (t.wigglePhase > 0) {
        t.wigglePhase = Math.max(0, t.wigglePhase - dt * 2.3);
        rotZ = Math.sin(t.wigglePhase * Math.PI * 4) * 0.1;
      }

      t.group.position.y = THREE.MathUtils.damp(t.group.position.y, t.basePos.y + yOffset, 12, dt);
      t.group.rotation.z = THREE.MathUtils.damp(t.group.rotation.z, rotZ, 14, dt);
    });

    // 3. Lamp warm subtle flicker when Warm or Night lighting active
    if (this.lightingMode !== "bright") {
      const baseLamp = this.lightingMode === "warm" ? 2.05 : 2.65;
      this.lampLight.intensity = baseLamp + Math.sin(elapsed * 5.2) * 0.08;
    }

    // 4. Characters
    this.chars.jamir.update(dt, elapsed);
    this.chars.michaela.update(dt, elapsed);
    this.chars.marjorie.update(dt, elapsed);

    // 5. Walk Mode avatar movement relative to camera view
    if (this.walkMode) {
      let inputX = this.dpadVec.x;
      let inputZ = this.dpadVec.y;
      if (this.keysDown.has("a") || this.keysDown.has("arrowleft")) inputX -= 1;
      if (this.keysDown.has("d") || this.keysDown.has("arrowright")) inputX += 1;
      if (this.keysDown.has("w") || this.keysDown.has("arrowup")) inputZ -= 1;
      if (this.keysDown.has("s") || this.keysDown.has("arrowdown")) inputZ += 1;

      this.camera.getWorldDirection(this.camForward);
      this.camForward.y = 0;
      if (this.camForward.lengthSq() > 0.001) this.camForward.normalize();
      this.camRight.crossVectors(this.camForward, THREE.Object3D.DEFAULT_UP).normalize();

      this.walkDelta.set(0, 0, 0);
      this.walkDelta.addScaledVector(this.camRight, inputX);
      this.walkDelta.addScaledVector(this.camForward, -inputZ);

      this.chars.walker.move(this.walkDelta.x, this.walkDelta.z, dt, this.room.obstacles);
      this.chars.walker.getPosition(this.headVec);
      this.headVec.y += 0.72;
      this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.headVec.x, 6, dt);
      this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.headVec.y, 6, dt);
      this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.headVec.z, 6, dt);
    }

    // 6. Smooth focus / reset camera tween
    if (this.camTweenActive) {
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this.camGoalPos.x, 6.5, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this.camGoalPos.y, 6.5, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this.camGoalPos.z, 6.5, dt);
      this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.camGoalTarget.x, 6.5, dt);
      this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.camGoalTarget.y, 6.5, dt);
      this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.camGoalTarget.z, 6.5, dt);

      if (
        this.camera.position.distanceToSquared(this.camGoalPos) < 0.002 &&
        this.controls.target.distanceToSquared(this.camGoalTarget) < 0.002
      ) {
        this.camTweenActive = false;
      }
    }

    this.controls.update();
    this.syncLabels();
  }

  private loop = () => {
    if (this.disposed) return;
    if (!this.paused && this.pipeline) {
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameMs) / 1000));
      this.lastFrameMs = now;
      this.elapsedSeconds += dt;

      this.updateAnimations(dt, this.elapsedSeconds);
      this.pipeline.render(this.scene, this.camera, this.elapsedSeconds);
      this.pipeline.afterDraw(this.loop);
    } else {
      requestAnimationFrame(this.loop);
    }
  };

  dispose() {
    this.disposed = true;
    this.resizeObserver?.disconnect();
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    this.controls?.dispose();
    this.chars?.dispose();
    this.room?.dispose();
    this.textures?.dispose();
    this.pipeline?.dispose();
  }
}

const controller = new RetroBedroomController();
let initialized = false;

export function mountRetroBedroom(callbacks: RetroCallbacks): boolean {
  if (initialized) return true;
  initialized = controller.init(callbacks);
  return initialized;
}

window.__EL_RETRO_3D__ = {
  ready: false,
  isSupported: detectSoftwareWebGL().supported,
  resize: () => controller.resize(),
  setLighting: (m) => controller.setLighting(m),
  setSky: (s) => controller.setSky(s),
  setPosterImage: (url) => controller.setPosterImage(url),
  updateClock: (h, m) => controller.updateClock(h, m),
  setJukeboxPlaying: (p) => controller.setJukeboxPlaying(p),
  triggerObjectFx: (id, type) => controller.triggerObjectFx(id, type),
  getTargetScreenPercent: (id) => controller.getTargetScreenPercent(id),
  jamir: {
    setPose: (pose) => controller.setJamirPose(pose),
    walkToSpot: (spotId, preferPose) => controller.walkJamirToSpot(spotId, preferPose),
    walkToStagePoint: (cx, cy) => controller.walkJamirToStagePoint(cx, cy),
    wagTail: (ms = 1500) => controller.wagJamirTail(ms),
    jumpHappy: () => controller.jumpJamirHappy()
  },
  michaela: {
    speak: (excited) => controller.speakMichaela(excited),
    tilt: () => controller.tiltMichaela()
  },
  marjorie: {
    react: (action) => controller.reactMarjorie(action)
  },
  setWalkMode: (enabled) => controller.setWalkMode(enabled),
  isWalkMode: () => controller.isWalkMode(),
  resetCamera: () => controller.resetCamera(),
  setDpadInput: (dx, dz) => controller.setDpadInput(dx, dz),
  focusTarget: (id) => controller.focusTarget(id),
  syncLabels: () => controller.syncLabels()
};

// Expose mount helper globally for script.js
(window as unknown as { __MOUNT_EL_RETRO_3D__?: (cb: RetroCallbacks) => boolean }).__MOUNT_EL_RETRO_3D__ = (cb) => {
  const ok = mountRetroBedroom(cb);
  if (window.__EL_RETRO_3D__) {
    window.__EL_RETRO_3D__.ready = ok;
  }
  return ok;
};
