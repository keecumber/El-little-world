import * as THREE from "three";
import { ObstacleRect } from "./roomGeometry";
import { RoomTextureSet } from "./textures";

export type JamirPose = "sit" | "walk" | "sleep" | "stretch" | "look" | "happy";

export interface CharacterBundle {
  jamir: {
    group: THREE.Group;
    head: THREE.Group;
    tail: THREE.Group;
    eyes: THREE.Mesh[];
    legs: THREE.Mesh[];
    bodyPivot: THREE.Group;
    proxy: THREE.Mesh;
    setPose: (pose: JamirPose) => void;
    walkTo: (x: number, y: number, z: number, preferPose?: JamirPose) => void;
    wagTail: (durationMs: number) => void;
    jumpHappy: () => void;
    getPose: () => JamirPose;
    isWalking: () => boolean;
    getHeadWorldPos: (out: THREE.Vector3) => THREE.Vector3;
    update: (dt: number, elapsed: number) => void;
  };
  michaela: {
    group: THREE.Group;
    head: THREE.Group;
    eyes: THREE.Mesh[];
    proxy: THREE.Mesh;
    triggerSpeak: (excited: boolean) => void;
    triggerTilt: () => void;
    getHeadWorldPos: (out: THREE.Vector3) => THREE.Vector3;
    update: (dt: number, elapsed: number) => void;
  };
  marjorie: {
    group: THREE.Group;
    head: THREE.Group;
    upperJaw: THREE.Group;
    lowerJaw: THREE.Group;
    proxy: THREE.Mesh;
    triggerAction: (action: "bite" | "open" | "shake" | "wobble") => void;
    getHeadWorldPos: (out: THREE.Vector3) => THREE.Vector3;
    update: (dt: number, elapsed: number) => void;
  };
  walker: {
    group: THREE.Group;
    legL: THREE.Mesh;
    legR: THREE.Mesh;
    armL: THREE.Mesh;
    armR: THREE.Mesh;
    setActive: (active: boolean) => void;
    move: (dx: number, dz: number, dt: number, obstacles: ObstacleRect[]) => void;
    getPosition: (out: THREE.Vector3) => THREE.Vector3;
    resetPosition: () => void;
  };
  proxyMeshes: THREE.Mesh[];
  dispose: () => void;
}

const CHAR_HITBOX_MAT = new THREE.MeshBasicMaterial({
  transparent: true,
  opacity: 0,
  depthWrite: false,
  colorWrite: false
});

export function createRoomCharacters(scene: THREE.Scene, textures: RoomTextureSet): CharacterBundle {
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const proxyMeshes: THREE.Mesh[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geos.push(g);
    return g;
  };
  const makeMat = (color: number, roughness = 0.88, metalness = 0.03) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness });
    mats.push(m);
    return m;
  };

  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    opacity: 0.55,
    depthWrite: false
  });
  mats.push(shadowMat);

  const addShadow = (parent: THREE.Object3D, w: number, d: number, y = 0.01) => {
    const m = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(w, d)), shadowMat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    parent.add(m);
  };

  const addHitbox = (
    parent: THREE.Group,
    id: string,
    size: [number, number, number],
    center: [number, number, number]
  ): THREE.Mesh => {
    const box = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(...size)), CHAR_HITBOX_MAT);
    box.position.set(...center);
    box.layers.set(1);
    box.userData = { targetId: id, targetKind: "object" };
    parent.add(box);
    proxyMeshes.push(box);
    return box;
  };

  // =========================================================================
  // 1. JAMIR THE CHUBBY CAT
  // =========================================================================
  const jamirGroup = new THREE.Group();
  jamirGroup.position.set(0.05, 0.025, 0.45);
  addShadow(jamirGroup, 0.68, 0.58, 0.006);

  const jamirBodyPivot = new THREE.Group();
  jamirGroup.add(jamirBodyPivot);

  const catOrange = makeMat(0xc87f47, 0.9);
  const catCream = makeMat(0xe5d9bd, 0.92);
  const catDark = makeMat(0x28211c, 0.9);
  const catCollar = makeMat(0x7c2d38, 0.82);
  const catBell = makeMat(0xd5b064, 0.42, 0.35);
  const catTealEye = makeMat(0x419a95, 0.4);

  // Chunky wide torso + round cream belly
  const torso = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.28, 0.34)), catOrange);
  torso.position.set(0, 0.22, 0);
  torso.castShadow = true;
  const belly = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.2, 0.355)), catCream);
  belly.position.set(0.01, 0.2, 0);
  const collar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.06, 0.27)), catCollar);
  collar.position.set(0.11, 0.32, 0);
  const bell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.06, 0.06)), catBell);
  bell.position.set(0.24, 0.29, 0);

  // Stubby paws / legs
  const legPositions: [number, number, number][] = [
    [0.13, 0.06, 0.11],
    [0.13, 0.06, -0.11],
    [-0.13, 0.06, 0.11],
    [-0.13, 0.06, -0.11]
  ];
  const jamirLegs: THREE.Mesh[] = legPositions.map(([lx, ly, lz], i) => {
    const leg = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.1, 0.12, 0.1)),
      i < 2 ? catCream : catOrange
    );
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    jamirBodyPivot.add(leg);
    return leg;
  });

  // Head group (facing +X inside local coordinates so rotation.y aligns neatly)
  const jamirHead = new THREE.Group();
  jamirHead.position.set(0.19, 0.4, 0);
  const headBox = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.23, 0.28)), catOrange);
  headBox.castShadow = true;
  const muzzle = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.09, 0.18)), catCream);
  muzzle.position.set(0.11, -0.04, 0);
  const nose = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.035, 0.05)), catCollar);
  nose.position.set(0.15, -0.01, 0);
  const earL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.09, 0.07)), catOrange);
  earL.position.set(-0.02, 0.15, 0.09);
  const earR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.09, 0.07)), catOrange);
  earR.position.set(-0.02, 0.15, -0.09);
  const eyeL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.055, 0.055)), catTealEye);
  eyeL.position.set(0.125, 0.02, 0.075);
  const eyeR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.055, 0.055)), catTealEye);
  eyeR.position.set(0.125, 0.02, -0.075);
  jamirHead.add(headBox, muzzle, nose, earL, earR, eyeL, eyeR);

  // Thick tail
  const jamirTail = new THREE.Group();
  jamirTail.position.set(-0.2, 0.24, 0);
  const tailBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.09, 0.09)), catOrange);
  tailBase.position.set(-0.08, 0.04, 0);
  tailBase.rotation.z = -0.35;
  const tailTip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.09, 0.09)), catCream);
  tailTip.position.set(-0.18, 0.11, 0);
  tailTip.rotation.z = -0.6;
  jamirTail.add(tailBase, tailTip);

  jamirBodyPivot.add(torso, belly, collar, bell, jamirHead, jamirTail);
  const jamirProxy = addHitbox(jamirGroup, "jamir", [0.74, 0.72, 0.64], [0, 0.34, 0]);
  scene.add(jamirGroup);

  let jamirPose: JamirPose = "sit";
  let jamirWalking = false;
  const jamirTargetPos = new THREE.Vector3().copy(jamirGroup.position);
  const jamirStartPos = new THREE.Vector3().copy(jamirGroup.position);
  let jamirWalkProgress = 1;
  let jamirWalkDuration = 1.6;
  let jamirPreferPose: JamirPose = "sit";
  let jamirJumpArc = false;
  let jamirTailWagUntil = 0;
  let jamirHappyBounce = 0;

  // =========================================================================
  // 2. MICHAELA — TALKING PLUSHIE (Sitting on Bed beside Pillow)
  // =========================================================================
  const michaelaGroup = new THREE.Group();
  michaelaGroup.position.set(-3.1, 0.67, 0.16);
  michaelaGroup.rotation.y = 0.62;
  addShadow(michaelaGroup, 0.4, 0.36, 0.008);

  const mCream = makeMat(0xe7dfd0, 0.92);
  const mBurgundy = makeMat(0x7c2a3a, 0.9);
  const mTealBow = makeMat(0x37767a, 0.85);
  const mEye = makeMat(0x1e2124, 0.6);
  const mBlush = makeMat(0xb65a63, 0.9);

  const mBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.22, 0.19)), mBurgundy);
  mBody.position.y = 0.12;
  mBody.castShadow = true;
  const mApron = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.14, 0.2)), mCream);
  mApron.position.set(0, 0.12, 0.005);
  const mArmL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.11, 0.09)), mCream);
  mArmL.position.set(-0.15, 0.13, 0.04);
  const mArmR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.11, 0.09)), mCream);
  mArmR.position.set(0.15, 0.13, 0.04);
  const mFootL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.06, 0.12)), mCream);
  mFootL.position.set(-0.08, 0.03, 0.11);
  const mFootR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.06, 0.12)), mCream);
  mFootR.position.set(0.08, 0.03, 0.11);

  const michaelaHead = new THREE.Group();
  michaelaHead.position.set(0, 0.27, 0);
  const mHeadMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.24, 0.24)), mCream);
  mHeadMesh.position.y = 0.1;
  mHeadMesh.castShadow = true;
  const mEarL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.13, 0.06)), mBurgundy);
  mEarL.position.set(-0.09, 0.27, 0);
  const mEarR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.13, 0.06)), mBurgundy);
  mEarR.position.set(0.09, 0.27, 0);
  const mBow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.06, 0.07)), mTealBow);
  mBow.position.set(0.09, 0.22, 0.04);
  const mEyeL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.045, 0.055, 0.025)), mEye);
  mEyeL.position.set(-0.065, 0.1, 0.12);
  const mEyeR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.045, 0.055, 0.025)), mEye);
  mEyeR.position.set(0.065, 0.1, 0.12);
  const mBlushL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.045, 0.025, 0.02)), mBlush);
  mBlushL.position.set(-0.09, 0.05, 0.122);
  const mBlushR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.045, 0.025, 0.02)), mBlush);
  mBlushR.position.set(0.09, 0.05, 0.122);

  michaelaHead.add(mHeadMesh, mEarL, mEarR, mBow, mEyeL, mEyeR, mBlushL, mBlushR);
  michaelaGroup.add(mBody, mApron, mArmL, mArmR, mFootL, mFootR, michaelaHead);
  const michaelaProxy = addHitbox(michaelaGroup, "plushie1", [0.46, 0.65, 0.44], [0, 0.3, 0]);
  scene.add(michaelaGroup);

  let michaelaSpeakTimer = 0;
  let michaelaExcited = false;
  let michaelaTiltTimer = 0;

  // =========================================================================
  // 3. MARJORIE — BITING PLUSHIE (Sitting on Burgundy Cushion near Jukebox)
  // =========================================================================
  const marjorieGroup = new THREE.Group();
  marjorieGroup.position.set(-2.22, 0, 1.56);
  marjorieGroup.rotation.y = 0.72;
  addShadow(marjorieGroup, 0.6, 0.56, 0.008);

  const jTeal = makeMat(0x2a666a, 0.88);
  const jOliveBelly = makeMat(0x9ca45d, 0.92);
  const jCushion = makeMat(0x6b2833, 0.94);
  const jMouthInside = makeMat(0x882438, 0.85);
  const jFang = makeMat(0xe8dec8, 0.85);

  const cushion = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.52, 0.12, 0.48)), jCushion);
  cushion.position.y = 0.06;
  cushion.castShadow = true;
  cushion.receiveShadow = true;
  marjorieGroup.add(cushion);

  const jBodyGroup = new THREE.Group();
  jBodyGroup.position.y = 0.12;
  marjorieGroup.add(jBodyGroup);

  const jTorso = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.24, 0.24)), jTeal);
  jTorso.position.y = 0.12;
  jTorso.castShadow = true;
  const jPatch = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.16, 0.25)), jOliveBelly);
  jPatch.position.y = 0.12;
  const jArmL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.12, 0.09)), jTeal);
  jArmL.position.set(-0.19, 0.14, 0.03);
  const jArmR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.12, 0.09)), jTeal);
  jArmR.position.set(0.19, 0.14, 0.03);
  jBodyGroup.add(jTorso, jPatch, jArmL, jArmR);

  const marjorieHead = new THREE.Group();
  marjorieHead.position.set(0, 0.26, 0);
  jBodyGroup.add(marjorieHead);

  const jUpperJaw = new THREE.Group();
  jUpperJaw.position.set(0, 0.08, 0);
  const jHeadTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.34, 0.18, 0.28)), jTeal);
  jHeadTop.position.y = 0.09;
  jHeadTop.castShadow = true;
  const jHornL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.1, 0.07)), jOliveBelly);
  jHornL.position.set(-0.12, 0.21, 0);
  const jHornR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.1, 0.07)), jOliveBelly);
  jHornR.position.set(0.12, 0.21, 0);
  const jEyeL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.05, 0.03)), jFang);
  jEyeL.position.set(-0.08, 0.1, 0.14);
  const jEyeR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.05, 0.03)), jFang);
  jEyeR.position.set(0.08, 0.1, 0.14);
  const jPupilL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.04, 0.035)), mEye);
  jPupilL.position.set(-0.075, 0.1, 0.143);
  const jPupilR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.04, 0.035)), mEye);
  jPupilR.position.set(0.075, 0.1, 0.143);
  const jFangUL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.035, 0.04, 0.03)), jFang);
  jFangUL.position.set(-0.08, -0.01, 0.13);
  const jFangUR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.035, 0.04, 0.03)), jFang);
  jFangUR.position.set(0.08, -0.01, 0.13);
  jUpperJaw.add(jHeadTop, jHornL, jHornR, jEyeL, jEyeR, jPupilL, jPupilR, jFangUL, jFangUR);

  const jLowerJaw = new THREE.Group();
  jLowerJaw.position.set(0, 0.06, 0);
  const jJawMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.07, 0.26)), jTeal);
  jJawMesh.position.y = -0.02;
  const jTongue = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.04, 0.18)), jMouthInside);
  jTongue.position.set(0, 0.01, 0.03);
  jLowerJaw.add(jJawMesh, jTongue);

  marjorieHead.add(jUpperJaw, jLowerJaw);
  const marjorieProxy = addHitbox(marjorieGroup, "plushie2", [0.6, 0.72, 0.56], [0, 0.36, 0]);
  scene.add(marjorieGroup);

  let marjorieActionTimer = 0;
  let marjorieAction: "idle" | "bite" | "open" | "shake" | "wobble" = "idle";
  let marjorieJawTarget = 0;

  // =========================================================================
  // 4. OPTIONAL WALK MODE EXPLORER AVATAR
  // =========================================================================
  const walkerGroup = new THREE.Group();
  walkerGroup.position.set(0.3, 0, 1.5);
  walkerGroup.visible = false;
  addShadow(walkerGroup, 0.52, 0.48, 0.01);

  const wJacket = makeMat(0x526542, 0.9);
  const wPants = makeMat(0x36464c, 0.9);
  const wSkin = makeMat(0xd9b898, 0.88);
  const wHair = makeMat(0x3b271b, 0.92);
  const wScarf = makeMat(0x7c2d38, 0.9);

  const legL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.34, 0.12)), wPants);
  legL.position.set(-0.08, 0.17, 0);
  legL.castShadow = true;
  const legR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.34, 0.12)), wPants);
  legR.position.set(0.08, 0.17, 0);
  legR.castShadow = true;

  const wTorso = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.3, 0.36, 0.18)), wJacket);
  wTorso.position.set(0, 0.52, 0);
  wTorso.castShadow = true;
  const wScarfMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.08, 0.21)), wScarf);
  wScarfMesh.position.set(0, 0.69, 0);

  const armL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.32, 0.1)), wJacket);
  armL.position.set(-0.21, 0.52, 0);
  armL.castShadow = true;
  const armR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.32, 0.1)), wJacket);
  armR.position.set(0.21, 0.52, 0);
  armR.castShadow = true;

  const wHead = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.25, 0.24)), wSkin);
  wHead.position.set(0, 0.86, 0);
  wHead.castShadow = true;
  const wHairCap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.11, 0.26)), wHair);
  wHairCap.position.set(0, 0.96, -0.01);
  const wEyeL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.04, 0.02)), mEye);
  wEyeL.position.set(-0.06, 0.85, 0.122);
  const wEyeR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.04, 0.02)), mEye);
  wEyeR.position.set(0.06, 0.85, 0.122);

  walkerGroup.add(legL, legR, wTorso, wScarfMesh, armL, armR, wHead, wHairCap, wEyeL, wEyeR);
  scene.add(walkerGroup);

  let walkStride = 0;

  const canOccupy = (x: number, z: number, obstacles: ObstacleRect[], pad = 0.24): boolean => {
    if (x < -3.8 || x > 3.85 || z < -3.05 || z > 3.05) return false;
    for (let i = 0; i < obstacles.length; i++) {
      const ob = obstacles[i];
      if (x > ob.minX - pad && x < ob.maxX + pad && z > ob.minZ - pad && z < ob.maxZ + pad) {
        return false;
      }
    }
    return true;
  };

  // Pre-allocated helpers (zero GC in loop)
  const tmpVec = new THREE.Vector3();

  return {
    proxyMeshes,
    jamir: {
      group: jamirGroup,
      head: jamirHead,
      tail: jamirTail,
      eyes: [eyeL, eyeR],
      legs: jamirLegs,
      bodyPivot: jamirBodyPivot,
      proxy: jamirProxy,
      setPose: (pose) => {
        jamirPose = pose;
        if (pose !== "walk") jamirWalking = false;
      },
      walkTo: (x, y, z, preferPose = "sit") => {
        jamirStartPos.copy(jamirGroup.position);
        jamirTargetPos.set(x, y, z);
        const dist = jamirStartPos.distanceTo(jamirTargetPos);
        jamirWalkDuration = Math.max(0.75, Math.min(2.2, dist * 0.55));
        jamirWalkProgress = 0;
        jamirWalking = true;
        jamirPose = "walk";
        jamirPreferPose = preferPose;
        jamirJumpArc = Math.abs(y - jamirStartPos.y) > 0.25;
        const dx = x - jamirStartPos.x;
        const dz = z - jamirStartPos.z;
        if (Math.abs(dx) + Math.abs(dz) > 0.02) {
          jamirGroup.rotation.y = Math.atan2(-dz, dx);
        }
      },
      wagTail: (durationMs) => {
        jamirTailWagUntil = performance.now() + durationMs;
      },
      jumpHappy: () => {
        jamirHappyBounce = 1.0;
      },
      getPose: () => jamirPose,
      isWalking: () => jamirWalking,
      getHeadWorldPos: (out) => {
        jamirHead.getWorldPosition(out);
        out.y += 0.24;
        return out;
      },
      update: (dt, elapsed) => {
        // Walking interpolation
        if (jamirWalking && jamirWalkProgress < 1) {
          jamirWalkProgress = Math.min(1, jamirWalkProgress + dt / jamirWalkDuration);
          const ease = jamirWalkProgress < 0.5
            ? 2 * jamirWalkProgress * jamirWalkProgress
            : 1 - Math.pow(-2 * jamirWalkProgress + 2, 2) / 2;
          tmpVec.lerpVectors(jamirStartPos, jamirTargetPos, ease);
          if (jamirJumpArc) {
            tmpVec.y += Math.sin(jamirWalkProgress * Math.PI) * 0.55;
          }
          jamirGroup.position.copy(tmpVec);

          // Waddle leg animation
          const stride = Math.sin(elapsed * 14);
          jamirLegs[0].position.y = 0.06 + Math.max(0, stride) * 0.04;
          jamirLegs[1].position.y = 0.06 + Math.max(0, -stride) * 0.04;
          jamirLegs[2].position.y = 0.06 + Math.max(0, -stride) * 0.04;
          jamirLegs[3].position.y = 0.06 + Math.max(0, stride) * 0.04;
          jamirBodyPivot.rotation.z = stride * 0.05;

          if (jamirWalkProgress >= 1) {
            jamirWalking = false;
            jamirPose = jamirPreferPose;
            jamirBodyPivot.rotation.z = 0;
            jamirLegs.forEach((l) => (l.position.y = 0.06));
          }
        }

        // Happy pet bounce
        if (jamirHappyBounce > 0) {
          jamirHappyBounce = Math.max(0, jamirHappyBounce - dt * 2.4);
          jamirBodyPivot.position.y = Math.sin(jamirHappyBounce * Math.PI) * 0.14;
        } else {
          jamirBodyPivot.position.y = 0;
        }

        // Pose shaping
        const isSleep = jamirPose === "sleep";
        const isStretch = jamirPose === "stretch";
        const isLook = jamirPose === "look";
        const targetScaleX = isStretch ? 1.24 : isSleep ? 1.08 : 1.0;
        const targetScaleY = isSleep ? 0.76 : isStretch ? 0.85 : 1.0;
        jamirBodyPivot.scale.x = THREE.MathUtils.damp(jamirBodyPivot.scale.x, targetScaleX, 8, dt);
        jamirBodyPivot.scale.y = THREE.MathUtils.damp(
          jamirBodyPivot.scale.y,
          isSleep ? targetScaleY + Math.sin(elapsed * 2.2) * 0.03 : targetScaleY,
          8,
          dt
        );

        const headPitch = isStretch ? -0.25 : isSleep ? 0.24 : 0;
        const headYaw = isLook ? Math.sin(elapsed * 2.1) * 0.36 : 0;
        jamirHead.rotation.z = THREE.MathUtils.damp(jamirHead.rotation.z, headPitch, 8, dt);
        jamirHead.rotation.y = THREE.MathUtils.damp(jamirHead.rotation.y, headYaw, 8, dt);

        // Periodic blink
        const blinkCycle = elapsed % 4.3;
        const blinking = !isSleep && blinkCycle > 4.14;
        const eyeScaleY = isSleep || jamirPose === "happy" ? 0.22 : blinking ? 0.2 : 1.0;
        eyeL.scale.y = eyeScaleY;
        eyeR.scale.y = eyeScaleY;

        // Tail sway / wag
        const wagFast = performance.now() < jamirTailWagUntil;
        const tailSpeed = wagFast ? 14 : 2.3;
        const tailAmp = wagFast ? 0.42 : 0.14;
        jamirTail.rotation.y = Math.sin(elapsed * tailSpeed) * tailAmp;
        jamirTail.rotation.z = wagFast ? 0.18 : 0;
      }
    },
    michaela: {
      group: michaelaGroup,
      head: michaelaHead,
      eyes: [mEyeL, mEyeR],
      proxy: michaelaProxy,
      triggerSpeak: (excited) => {
        michaelaSpeakTimer = 0.55;
        michaelaExcited = excited;
      },
      triggerTilt: () => {
        michaelaTiltTimer = 0.85;
      },
      getHeadWorldPos: (out) => {
        michaelaHead.getWorldPosition(out);
        out.y += 0.34;
        return out;
      },
      update: (dt, elapsed) => {
        // Gentle idle bob
        let bobY = Math.sin(elapsed * 1.9) * 0.012;
        let wiggleZ = 0;
        if (michaelaSpeakTimer > 0) {
          michaelaSpeakTimer = Math.max(0, michaelaSpeakTimer - dt);
          const speed = michaelaExcited ? 34 : 22;
          wiggleZ = Math.sin(elapsed * speed) * (michaelaExcited ? 0.16 : 0.11);
          bobY += Math.abs(Math.sin(elapsed * 14)) * 0.045;
        }
        michaelaGroup.position.y = 0.67 + bobY;
        michaelaGroup.rotation.z = wiggleZ;

        // Occasional head tilt
        let targetTilt = 0;
        if (michaelaTiltTimer > 0) {
          michaelaTiltTimer = Math.max(0, michaelaTiltTimer - dt);
          targetTilt = 0.16;
        } else if (elapsed % 7.1 > 5.9) {
          targetTilt = -0.1;
        }
        michaelaHead.rotation.z = THREE.MathUtils.damp(michaelaHead.rotation.z, targetTilt, 8, dt);

        // Occasional eye blink
        const blink = elapsed % 3.9 > 3.76;
        mEyeL.scale.y = blink ? 0.2 : 1.0;
        mEyeR.scale.y = blink ? 0.2 : 1.0;
      }
    },
    marjorie: {
      group: marjorieGroup,
      head: marjorieHead,
      upperJaw: jUpperJaw,
      lowerJaw: jLowerJaw,
      proxy: marjorieProxy,
      triggerAction: (action) => {
        marjorieAction = action;
        marjorieActionTimer = action === "bite" ? 0.45 : action === "open" ? 0.65 : 0.55;
        marjorieJawTarget = action === "bite" || action === "open" || action === "shake" ? 1 : 0;
      },
      getHeadWorldPos: (out) => {
        marjorieHead.getWorldPosition(out);
        out.y += 0.38;
        return out;
      },
      update: (dt, elapsed) => {
        if (marjorieActionTimer > 0) {
          marjorieActionTimer = Math.max(0, marjorieActionTimer - dt);
          if (marjorieActionTimer === 0) {
            marjorieAction = "idle";
            marjorieJawTarget = 0;
          }
        }

        // Open/close biting jaw smoothly
        const jawAmt = marjorieAction === "bite"
          ? Math.sin((1 - marjorieActionTimer / 0.45) * Math.PI)
          : marjorieJawTarget;
        jUpperJaw.rotation.x = THREE.MathUtils.damp(jUpperJaw.rotation.x, -jawAmt * 0.36, 18, dt);
        jLowerJaw.rotation.x = THREE.MathUtils.damp(jLowerJaw.rotation.x, jawAmt * 0.42, 18, dt);

        // Body lunge / shake / wobble
        if (marjorieAction === "bite") {
          jBodyGroup.position.z = Math.sin((1 - marjorieActionTimer / 0.45) * Math.PI) * 0.14;
          jBodyGroup.rotation.z = 0;
        } else if (marjorieAction === "shake") {
          jBodyGroup.position.z = 0;
          jBodyGroup.rotation.z = Math.sin(elapsed * 38) * 0.18;
        } else if (marjorieAction === "wobble") {
          jBodyGroup.position.z = 0;
          jBodyGroup.rotation.z = Math.sin(elapsed * 16) * 0.12;
        } else {
          jBodyGroup.position.z = THREE.MathUtils.damp(jBodyGroup.position.z, 0, 10, dt);
          const idleWobble = elapsed % 6.3 > 5.7 ? Math.sin(elapsed * 12) * 0.05 : 0;
          jBodyGroup.rotation.z = THREE.MathUtils.damp(jBodyGroup.rotation.z, idleWobble, 10, dt);
        }
      }
    },
    walker: {
      group: walkerGroup,
      legL,
      legR,
      armL,
      armR,
      setActive: (active) => {
        walkerGroup.visible = active;
      },
      resetPosition: () => {
        walkerGroup.position.set(0.3, 0, 1.5);
        walkerGroup.rotation.y = Math.PI;
      },
      getPosition: (out) => out.copy(walkerGroup.position),
      move: (dx, dz, dt, obstacles) => {
        const len = Math.hypot(dx, dz);
        if (len > 0.001) {
          const speed = 2.35;
          const stepX = (dx / len) * speed * dt;
          const stepZ = (dz / len) * speed * dt;

          const curX = walkerGroup.position.x;
          const curZ = walkerGroup.position.z;
          if (canOccupy(curX + stepX, curZ, obstacles)) {
            walkerGroup.position.x = curX + stepX;
          }
          if (canOccupy(walkerGroup.position.x, curZ + stepZ, obstacles)) {
            walkerGroup.position.z = curZ + stepZ;
          }

          const targetYaw = Math.atan2(dx, dz);
          let diff = targetYaw - walkerGroup.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          walkerGroup.rotation.y += diff * Math.min(1, dt * 12);

          walkStride += dt * 11;
          const swing = Math.sin(walkStride) * 0.45;
          legL.rotation.x = swing;
          legR.rotation.x = -swing;
          armL.rotation.x = -swing * 0.8;
          armR.rotation.x = swing * 0.8;
          walkerGroup.position.y = Math.abs(Math.sin(walkStride)) * 0.03;
        } else {
          legL.rotation.x = THREE.MathUtils.damp(legL.rotation.x, 0, 10, dt);
          legR.rotation.x = THREE.MathUtils.damp(legR.rotation.x, 0, 10, dt);
          armL.rotation.x = THREE.MathUtils.damp(armL.rotation.x, 0, 10, dt);
          armR.rotation.x = THREE.MathUtils.damp(armR.rotation.x, 0, 10, dt);
          walkerGroup.position.y = THREE.MathUtils.damp(walkerGroup.position.y, 0, 10, dt);
        }
      }
    },
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      CHAR_HITBOX_MAT.dispose();
    }
  };
}
