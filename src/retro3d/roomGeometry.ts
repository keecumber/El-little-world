import * as THREE from "three";
import { RoomTextureSet, SkyMode } from "./textures";

export interface InteractiveTarget {
  id: string;
  kind: "object" | "egg";
  group: THREE.Group;
  focusOffset: THREE.Vector3;
  labelWorldPos: THREE.Vector3;
  baseScale: THREE.Vector3;
  basePos: THREE.Vector3;
  baseRotY: number;
  bouncePhase: number;
  wigglePhase: number;
}

export interface ObstacleRect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface BuiltRoom {
  root: THREE.Group;
  targets: Map<string, InteractiveTarget>;
  proxyMeshes: THREE.Mesh[];
  obstacles: ObstacleRect[];
  clockHourHand: THREE.Object3D;
  clockMinuteHand: THREE.Object3D;
  skyBackdropMat: THREE.MeshBasicMaterial;
  skyParticles: THREE.Group;
  sunbeamMesh: THREE.Mesh;
  lampBulbMat: THREE.MeshStandardMaterial;
  lampShadeMat: THREE.MeshStandardMaterial;
  jukeboxNotesGroup: THREE.Group;
  jukeboxGlowMat: THREE.MeshStandardMaterial;
  posterMat: THREE.MeshStandardMaterial;
  posterMesh: THREE.Mesh;
  curtainLeft: THREE.Group;
  curtainRight: THREE.Group;
  plant1Group: THREE.Group;
  plant2Group: THREE.Group;
  setPosterImage: (url: string) => void;
  setSkyTexture: (mode: SkyMode) => void;
  dispose: () => void;
}

const HITBOX_MAT = new THREE.MeshBasicMaterial({
  transparent: true,
  opacity: 0,
  depthWrite: false,
  colorWrite: false
});

function addProxyHitbox(
  group: THREE.Group,
  id: string,
  kind: "object" | "egg",
  size: [number, number, number],
  center: [number, number, number],
  proxyMeshes: THREE.Mesh[],
  geosToDispose: THREE.BufferGeometry[]
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
  geosToDispose.push(geo);
  const mesh = new THREE.Mesh(geo, HITBOX_MAT);
  mesh.position.set(center[0], center[1], center[2]);
  mesh.layers.set(1);
  mesh.userData = { targetId: id, targetKind: kind };
  group.add(mesh);
  proxyMeshes.push(mesh);
  return mesh;
}

export function buildRetroRoom(textures: RoomTextureSet): BuiltRoom {
  const root = new THREE.Group();
  const targets = new Map<string, InteractiveTarget>();
  const proxyMeshes: THREE.Mesh[] = [];
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const extraTextures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    mats.push(m);
    return m;
  };

  const makeStdMat = (opts: THREE.MeshStandardMaterialParameters) =>
    trackMat(
      new THREE.MeshStandardMaterial({
        roughness: 0.88,
        metalness: 0.04,
        ...opts
      })
    );

  // Shared materials
  const wallMat = makeStdMat({ map: textures.wallPlaster, roughness: 0.94 });
  const wainscotMat = makeStdMat({ map: textures.wainscot, roughness: 0.86 });
  const floorMat = makeStdMat({ map: textures.floorPlanks, roughness: 0.85 });
  const oakMat = makeStdMat({ map: textures.oakWood, roughness: 0.82 });
  const walnutMat = makeStdMat({ map: textures.walnutWood, roughness: 0.8 });
  const trimMat = makeStdMat({ color: 0x3b2618, roughness: 0.84 });
  const brassMat = makeStdMat({ color: 0xc29e59, roughness: 0.45, metalness: 0.35 });
  const creamMat = makeStdMat({ color: 0xd9ceb8, roughness: 0.88 });
  const oliveMat = makeStdMat({ color: 0x5c6b42, roughness: 0.9 });
  const oliveDarkMat = makeStdMat({ color: 0x425130, roughness: 0.9 });
  const burgundyMat = makeStdMat({ color: 0x6b2933, roughness: 0.9 });
  const dustyRedMat = makeStdMat({ color: 0x99484b, roughness: 0.88 });
  const tealMat = makeStdMat({ color: 0x2b5257, roughness: 0.88 });
  const terracottaMat = makeStdMat({ color: 0xa16249, roughness: 0.9 });
  const slateMat = makeStdMat({ color: 0x3f494d, roughness: 0.72, metalness: 0.12 });
  const shadowPlaneMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.65,
      depthWrite: false
    })
  );

  const addShadowQuad = (parent: THREE.Object3D, w: number, d: number, x = 0, z = 0, y = 0.008) => {
    const mesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(w, d)), shadowPlaneMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    parent.add(mesh);
  };

  const registerTarget = (
    id: string,
    kind: "object" | "egg",
    group: THREE.Group,
    labelLocal: [number, number, number],
    focusOffset: [number, number, number] = [1.5, 1.0, 2.1]
  ) => {
    const labelWorldPos = new THREE.Vector3(labelLocal[0], labelLocal[1], labelLocal[2]);
    targets.set(id, {
      id,
      kind,
      group,
      focusOffset: new THREE.Vector3(...focusOffset),
      labelWorldPos,
      baseScale: group.scale.clone(),
      basePos: group.position.clone(),
      baseRotY: group.rotation.y,
      bouncePhase: 0,
      wigglePhase: 0
    });
  };

  // =========================================================================
  // 1. CUTAWAY DIORAMA FLOOR, WALLS, TRIM, BEAM & RUG
  // =========================================================================
  const floorGroup = new THREE.Group();
  const floorSlab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.6, 0.28, 6.8)), floorMat);
  floorSlab.position.set(0, -0.14, 0);
  floorSlab.receiveShadow = true;
  floorGroup.add(floorSlab);

  // Dark cutaway slab skirt edge for diorama presentation
  const floorTrim = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(8.64, 0.12, 6.84)),
    makeStdMat({ color: 0x261a12, roughness: 0.92 })
  );
  floorTrim.position.set(0, -0.22, 0);
  floorGroup.add(floorTrim);
  root.add(floorGroup);

  // Back Wall (Z = -3.4) with carved window alcove cutout using surrounding wall blocks
  // Room interior spans X: [-4.2, +4.2], Y: [0, 3.6]
  const backWallGroup = new THREE.Group();
  const addWallBox = (w: number, h: number, d: number, x: number, y: number, z: number, mat = wallMat) => {
    const m = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    m.castShadow = true;
    backWallGroup.add(m);
    return m;
  };
  // Left segment of back wall (X: -4.3 to -1.35)
  addWallBox(2.95, 3.6, 0.24, -2.825, 1.8, -3.46);
  // Right segment of back wall (X: +0.65 to +4.3)
  addWallBox(3.65, 3.6, 0.24, 2.475, 1.8, -3.46);
  // Below window (X: -1.35 to +0.65, Y: 0 to 1.25)
  addWallBox(2.0, 1.25, 0.24, -0.35, 0.625, -3.46);
  // Above window (X: -1.35 to +0.65, Y: 2.75 to 3.6)
  addWallBox(2.0, 0.85, 0.24, -0.35, 3.175, -3.46);

  // Back wall wainscot lower paneling & baseboard
  addWallBox(8.6, 0.72, 0.04, 0, 0.36, -3.33, wainscotMat);
  addWallBox(8.6, 0.12, 0.06, 0, 0.06, -3.32, trimMat);
  addWallBox(8.6, 0.08, 0.06, 0, 0.75, -3.32, trimMat);
  // Top timber beam
  addWallBox(8.64, 0.22, 0.26, 0, 3.5, -3.4, walnutMat);
  root.add(backWallGroup);

  // Left Wall (X = -4.2)
  const leftWallGroup = new THREE.Group();
  const leftPlaster = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 3.6, 6.8)), wallMat);
  leftPlaster.position.set(-4.32, 1.8, 0);
  leftPlaster.receiveShadow = true;
  leftPlaster.castShadow = true;
  leftWallGroup.add(leftPlaster);

  const leftWainscot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.72, 6.76)), wainscotMat);
  leftWainscot.position.set(-4.19, 0.36, 0);
  leftWainscot.receiveShadow = true;
  leftWallGroup.add(leftWainscot);

  const leftBaseboard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.12, 6.76)), trimMat);
  leftBaseboard.position.set(-4.18, 0.06, 0);
  leftWallGroup.add(leftBaseboard);

  const leftRail = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.08, 6.76)), trimMat);
  leftRail.position.set(-4.18, 0.75, 0);
  leftWallGroup.add(leftRail);

  const leftBeam = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.22, 6.84)), walnutMat);
  leftBeam.position.set(-4.26, 3.5, 0);
  leftWallGroup.add(leftBeam);

  // Corner post
  const cornerPost = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 3.6, 0.2)), walnutMat);
  cornerPost.position.set(-4.18, 1.8, -3.36);
  cornerPost.castShadow = true;
  leftWallGroup.add(cornerPost);
  root.add(leftWallGroup);

  // Woven Center Rug
  const rugMat = makeStdMat({ map: textures.rug, roughness: 0.96 });
  const rugMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.0, 0.024, 2.05)), rugMat);
  rugMesh.position.set(0.05, 0.012, 0.45);
  rugMesh.receiveShadow = true;
  root.add(rugMesh);

  // Decorative framed landscape painting (right of window)
  const decoFrame = new THREE.Group();
  decoFrame.position.set(1.45, 2.38, -3.31);
  const dfBorder = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.84, 0.66, 0.05)), oakMat);
  const dfArt = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.7, 0.52)),
    makeStdMat({ map: textures.paintingArt, roughness: 0.9 })
  );
  dfArt.position.z = 0.028;
  decoFrame.add(dfBorder, dfArt);
  root.add(decoFrame);

  // Dark Oak Entrance Door on Far Right Back Wall (ambient architectural detail)
  const doorGroup = new THREE.Group();
  doorGroup.position.set(3.25, 0, -3.31);
  const doorCasing = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 2.52, 0.08)), walnutMat);
  doorCasing.position.set(0, 1.26, 0);
  const doorSlab = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.0, 2.42, 0.06)),
    makeStdMat({ map: textures.doorWood, roughness: 0.85 })
  );
  doorSlab.position.set(0, 1.21, 0.03);
  const doorKnob = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.08, 0.08)), brassMat);
  doorKnob.position.set(-0.36, 1.12, 0.08);
  const doorSign = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.42, 0.21, 0.03)),
    makeStdMat({ map: textures.doorSignNo, roughness: 0.86 })
  );
  doorSign.position.set(0, 1.65, 0.075);
  doorGroup.add(doorCasing, doorSlab, doorKnob, doorSign);
  root.add(doorGroup);

  // =========================================================================
  // 2. WINDOW (Interactive: Thoughts Journal + Dynamic Sky Scenery)
  // =========================================================================
  const windowGroup = new THREE.Group();
  windowGroup.position.set(-0.35, 2.0, -3.38);

  const skyBackdropMat = trackMat(new THREE.MeshBasicMaterial({ map: textures.skyTextures.day }));
  const skyPlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(2.2, 1.6)), skyBackdropMat);
  skyPlane.position.set(0, 0, -0.32);
  windowGroup.add(skyPlane);

  // Tiny drifting pixel clouds / stars inside window recess
  const skyParticles = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const mote = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.06, 0.02)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0xe6dec8, transparent: true, opacity: 0.72 }))
    );
    mote.position.set(-0.6 + i * 0.42, 0.25 - (i % 2) * 0.22, -0.26);
    skyParticles.add(mote);
  }
  windowGroup.add(skyParticles);

  // Outer window casing & sill
  const winTopFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.14, 0.12, 0.28)), walnutMat);
  winTopFrame.position.set(0, 0.74, 0);
  const winLeftFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 1.54, 0.28)), walnutMat);
  winLeftFrame.position.set(-1.01, 0, 0);
  const winRightFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 1.54, 0.28)), walnutMat);
  winRightFrame.position.set(1.01, 0, 0);
  const winSill = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.3, 0.1, 0.36)), oakMat);
  winSill.position.set(0, -0.75, 0.06);
  winSill.castShadow = true;

  // Mullions
  const mulV = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 1.42, 0.05)), creamMat);
  mulV.position.set(0, 0, -0.04);
  const mulH = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.94, 0.06, 0.05)), creamMat);
  mulH.position.set(0, 0, -0.04);

  // Curtain rod & left/right drapes
  const curtainRod = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.45, 0.06, 0.06)), brassMat);
  curtainRod.position.set(0, 0.86, 0.15);
  const curtainMat = makeStdMat({ map: textures.curtain, roughness: 0.94 });
  const curtainLeft = new THREE.Group();
  curtainLeft.position.set(-0.84, 0.82, 0.14);
  const cLeftMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.38, 1.58, 0.07)), curtainMat);
  cLeftMesh.position.set(0, -0.79, 0);
  curtainLeft.add(cLeftMesh);

  const curtainRight = new THREE.Group();
  curtainRight.position.set(0.84, 0.82, 0.14);
  const cRightMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.38, 1.58, 0.07)), curtainMat);
  cRightMesh.position.set(0, -0.79, 0);
  curtainRight.add(cRightMesh);

  // Tiny sill potted sprout
  const sillPot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.16, 0.16)), terracottaMat);
  sillPot.position.set(0.18, -0.62, 0.14);
  const sillLeaf = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.16, 0.16)), oliveMat);
  sillLeaf.position.set(0.18, -0.49, 0.14);

  windowGroup.add(winTopFrame, winLeftFrame, winRightFrame, winSill, mulV, mulH, curtainRod, curtainLeft, curtainRight, sillPot, sillLeaf);

  // Soft translucent sunbeam pool falling onto floor
  const sunbeamGeo = trackGeo(new THREE.CylinderGeometry(0.6, 1.45, 2.35, 4, 1, true));
  const sunbeamMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xf4e3bd,
      transparent: true,
      opacity: 0.075,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  const sunbeamMesh = new THREE.Mesh(sunbeamGeo, sunbeamMat);
  sunbeamMesh.position.set(0, -1.1, 1.15);
  sunbeamMesh.rotation.set(-0.52, Math.PI / 4, 0);
  windowGroup.add(sunbeamMesh);

  addProxyHitbox(windowGroup, "window", "object", [2.35, 1.85, 0.55], [0, 0, 0.05], proxyMeshes, geos);
  root.add(windowGroup);
  registerTarget("window", "object", windowGroup, [-0.35, 3.02, -3.15], [0.2, 0.2, 3.2]);

  // =========================================================================
  // 3. WALL CLOCK (Interactive: Toggle 12h / 24h)
  // =========================================================================
  const clockGroup = new THREE.Group();
  clockGroup.position.set(-2.22, 2.65, -3.28);
  const clockCase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.56, 0.1)), walnutMat);
  const clockFace = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.04)), creamMat);
  clockFace.position.z = 0.045;

  const clockHourHand = new THREE.Group();
  clockHourHand.position.set(0, 0, 0.072);
  const hourBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.13, 0.02)), trimMat);
  hourBar.position.y = 0.055;
  clockHourHand.add(hourBar);

  const clockMinuteHand = new THREE.Group();
  clockMinuteHand.position.set(0, 0, 0.08);
  const minBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.17, 0.02)), burgundyMat);
  minBar.position.y = 0.075;
  clockMinuteHand.add(minBar);

  const clockPin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.05, 0.05, 0.03)), brassMat);
  clockPin.position.z = 0.082;

  clockGroup.add(clockCase, clockFace, clockHourHand, clockMinuteHand, clockPin);
  addProxyHitbox(clockGroup, "clock", "object", [0.75, 0.75, 0.3], [0, 0, 0.05], proxyMeshes, geos);
  root.add(clockGroup);
  registerTarget("clock", "object", clockGroup, [-2.22, 3.05, -3.18], [0.5, -0.2, 2.2]);

  // =========================================================================
  // 4. LEVI ACKERMAN WALL POSTER FRAME (Supports Custom Image Upload)
  // =========================================================================
  const posterGroup = new THREE.Group();
  posterGroup.position.set(-2.22, 1.65, -3.29);
  const pFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 1.02, 0.06)), walnutMat);
  const pMatBoard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.64, 0.9, 0.02)), creamMat);
  pMatBoard.position.z = 0.03;

  const posterMat = makeStdMat({ map: textures.posterPlaceholder, roughness: 0.86 });
  const posterMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.54, 0.78)), posterMat);
  posterMesh.position.z = 0.044;

  // Small decorative dried sprig shelf right underneath poster
  const sprigBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.66, 0.05, 0.12)), oakMat);
  sprigBar.position.set(0, -0.58, 0.04);

  posterGroup.add(pFrame, pMatBoard, posterMesh, sprigBar);
  addProxyHitbox(posterGroup, "poster", "object", [0.9, 1.2, 0.35], [0, 0, 0.08], proxyMeshes, geos);
  root.add(posterGroup);
  registerTarget("poster", "object", posterGroup, [-2.22, 2.28, -3.15], [0.5, 0.1, 2.1]);

  // =========================================================================
  // 5. BOOKSHELF + POTTED PLANT #1 (Left Wall)
  // =========================================================================
  const bookshelfGroup = new THREE.Group();
  bookshelfGroup.position.set(-3.75, 0, -2.55);
  bookshelfGroup.rotation.y = Math.PI / 2;

  addShadowQuad(bookshelfGroup, 1.45, 0.72, 0, 0, 0.01);
  const bsBack = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.26, 1.88, 0.06)),
    makeStdMat({ map: textures.bookshelfBack, roughness: 0.94 })
  );
  bsBack.position.set(0, 0.94, -0.2);
  bsBack.castShadow = true;
  bsBack.receiveShadow = true;
  bookshelfGroup.add(bsBack);

  const bsSideL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 1.9, 0.46)), oakMat);
  bsSideL.position.set(-0.59, 0.95, 0);
  bsSideL.castShadow = true;
  const bsSideR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 1.9, 0.46)), oakMat);
  bsSideR.position.set(0.59, 0.95, 0);
  bsSideR.castShadow = true;
  bookshelfGroup.add(bsSideL, bsSideR);

  const shelfHeights = [0.08, 0.65, 1.25, 1.86];
  shelfHeights.forEach((sy) => {
    const plank = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.22, 0.07, 0.46)), oakMat);
    plank.position.set(0, sy, 0);
    plank.castShadow = true;
    plank.receiveShadow = true;
    bookshelfGroup.add(plank);
  });

  // Chunky books across 3 shelves
  const bookColors = [burgundyMat, tealMat, oliveMat, dustyRedMat, creamMat, slateMat];
  const shelfYBase = [0.115, 0.685, 1.285];
  shelfYBase.forEach((by, sIdx) => {
    let bx = -0.48;
    for (let b = 0; b < 7; b++) {
      const bw = 0.09 + ((b + sIdx) % 3) * 0.025;
      const bh = 0.32 + ((b * 2 + sIdx) % 4) * 0.045;
      const book = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(bw, bh, 0.3)),
        bookColors[(b + sIdx * 2) % bookColors.length]
      );
      book.position.set(bx, by + bh / 2, 0.03);
      if (b === 5 && sIdx === 1) {
        book.rotation.z = -0.18;
        book.position.x += 0.04;
      }
      book.castShadow = true;
      bookshelfGroup.add(book);
      bx += bw + 0.022;
    }
  });

  addProxyHitbox(bookshelfGroup, "bookshelf", "object", [1.4, 1.95, 0.65], [0, 0.97, 0], proxyMeshes, geos);
  root.add(bookshelfGroup);
  registerTarget("bookshelf", "object", bookshelfGroup, [-3.65, 2.02, -2.55], [2.2, 0.3, 1.4]);

  // Plant #1 sitting on top of bookshelf
  const plant1Group = new THREE.Group();
  plant1Group.position.set(-3.72, 1.9, -2.55);
  const pot1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.12, 0.24, 8)), terracottaMat);
  pot1.position.y = 0.12;
  pot1.castShadow = true;
  const leafCluster1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.2, 0.32)), oliveMat);
  leafCluster1.position.y = 0.32;
  leafCluster1.castShadow = true;
  const leafCluster2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.16, 0.2)), oliveDarkMat);
  leafCluster2.position.y = 0.45;
  const blossom1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.09, 0.11)), dustyRedMat);
  blossom1.position.y = 0.56;
  plant1Group.add(pot1, leafCluster1, leafCluster2, blossom1);
  addProxyHitbox(plant1Group, "plant1", "object", [0.48, 0.68, 0.48], [0, 0.32, 0], proxyMeshes, geos);
  root.add(plant1Group);
  registerTarget("plant1", "object", plant1Group, [-3.72, 2.6, -2.55], [1.9, 0.1, 1.5]);

  // =========================================================================
  // 6. WARM OAK BED (Left Side, Headboard at Left Wall)
  // =========================================================================
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-2.78, 0, -0.58);

  addShadowQuad(bedGroup, 2.7, 1.65, 0, 0, 0.01);
  // Headboard (left side X = -1.24)
  const headboard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 1.25, 1.46)), oakMat);
  headboard.position.set(-1.24, 0.625, 0);
  headboard.castShadow = true;
  headboard.receiveShadow = true;
  const headCap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.1, 1.52)), trimMat);
  headCap.position.set(-1.24, 1.27, 0);
  // Footboard (right side X = +1.24)
  const footboard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.72, 1.46)), oakMat);
  footboard.position.set(1.24, 0.36, 0);
  footboard.castShadow = true;
  // Frame & legs
  const frameBox = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.44, 0.24, 1.4)), oakMat);
  frameBox.position.set(0, 0.3, 0);
  frameBox.castShadow = true;
  frameBox.receiveShadow = true;
  [
    [-1.18, -0.64],
    [-1.18, 0.64],
    [1.18, -0.64],
    [1.18, 0.64]
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.2, 0.14)), trimMat);
    leg.position.set(lx, 0.1, lz);
    bedGroup.add(leg);
  });
  // Mattress
  const mattress = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.36, 0.24, 1.32)), creamMat);
  mattress.position.set(0, 0.54, 0);
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  // Quilt over lower 75% of bed
  const quiltMat = makeStdMat({ map: textures.quilt, roughness: 0.94 });
  const quiltBox = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.76, 0.27, 1.36)), quiltMat);
  quiltBox.position.set(0.3, 0.545, 0);
  quiltBox.castShadow = true;
  quiltBox.receiveShadow = true;
  // Pillow
  const pillowMesh = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.46, 0.18, 0.88)),
    makeStdMat({ map: textures.pillow, roughness: 0.95 })
  );
  pillowMesh.position.set(-0.88, 0.72, 0);
  pillowMesh.castShadow = true;

  bedGroup.add(headboard, headCap, footboard, frameBox, mattress, quiltBox, pillowMesh);
  addProxyHitbox(bedGroup, "bed", "object", [2.65, 1.32, 1.55], [0, 0.66, 0], proxyMeshes, geos);
  root.add(bedGroup);
  registerTarget("bed", "object", bedGroup, [-2.78, 1.32, -0.58], [2.2, 0.9, 2.2]);

  // =========================================================================
  // 7. NIGHTSTAND + WARM TUNGSTEN LAMP (Back Left, beside Bed)
  // =========================================================================
  const lampGroup = new THREE.Group();
  lampGroup.position.set(-1.72, 0, -2.75);
  addShadowQuad(lampGroup, 0.85, 0.75, 0, 0, 0.01);

  const standBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.72, 0.58)), oakMat);
  standBody.position.set(0, 0.36, 0);
  standBody.castShadow = true;
  standBody.receiveShadow = true;
  const drawerFace1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.22, 0.04)), creamMat);
  drawerFace1.position.set(0, 0.52, 0.29);
  const drawerFace2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.22, 0.04)), creamMat);
  drawerFace2.position.set(0, 0.24, 0.29);
  const knob1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.05, 0.04)), brassMat);
  knob1.position.set(0, 0.52, 0.32);
  const knob2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.05, 0.04)), brassMat);
  knob2.position.set(0, 0.24, 0.32);

  // Retro Brass & Warm Cream Table Lamp
  const lampBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.17, 0.08, 8)), brassMat);
  lampBase.position.set(0, 0.76, 0);
  const lampStem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.045, 0.055, 0.24, 6)), walnutMat);
  lampStem.position.set(0, 0.91, 0);
  const lampShadeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6cfa8,
      emissive: 0xffb866,
      emissiveIntensity: 0.25,
      roughness: 0.88,
      metalness: 0.02
    })
  );
  const lampShade = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.26, 0.28, 8)), lampShadeMat);
  lampShade.position.set(0, 1.12, 0);
  lampShade.castShadow = true;
  const lampBulbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffe4b0,
      emissive: 0xffca7a,
      emissiveIntensity: 0.7,
      roughness: 0.5
    })
  );
  const lampBulb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 0.1, 0.1)), lampBulbMat);
  lampBulb.position.set(0, 1.04, 0);

  lampGroup.add(standBody, drawerFace1, drawerFace2, knob1, knob2, lampBase, lampStem, lampShade, lampBulb);
  addProxyHitbox(lampGroup, "lamp", "object", [0.8, 1.38, 0.72], [0, 0.69, 0], proxyMeshes, geos);
  root.add(lampGroup);
  registerTarget("lamp", "object", lampGroup, [-1.72, 1.44, -2.75], [1.4, 0.6, 2.0]);

  // =========================================================================
  // 8. RETRO JUKEBOX (Front-Left Corner)
  // =========================================================================
  const jukeboxGroup = new THREE.Group();
  jukeboxGroup.position.set(-3.45, 0, 1.92);
  jukeboxGroup.rotation.y = 0.52;
  addShadowQuad(jukeboxGroup, 1.12, 0.92, 0, 0, 0.01);

  const jbBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 1.15, 0.68)), walnutMat);
  jbBody.position.y = 0.575;
  jbBody.castShadow = true;
  jbBody.receiveShadow = true;
  const jbArch = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.84, 0.24, 0.62)), oakMat);
  jbArch.position.y = 1.24;
  jbArch.castShadow = true;
  const jbFace = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.76, 0.96)),
    makeStdMat({ map: textures.jukeboxFront, roughness: 0.85 })
  );
  jbFace.position.set(0, 0.58, 0.345);
  const jukeboxGlowMat = makeStdMat({
    color: 0x5c7c6d,
    emissive: 0x82b494,
    emissiveIntensity: 0.12,
    roughness: 0.5
  });
  const jbGlowBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.08, 0.04)), jukeboxGlowMat);
  jbGlowBar.position.set(0, 1.08, 0.34);

  // Floating 3D pixel music notes (hidden when paused)
  const jukeboxNotesGroup = new THREE.Group();
  jukeboxNotesGroup.position.set(0, 1.52, 0);
  jukeboxNotesGroup.visible = false;
  const noteMatA = makeStdMat({ color: 0xdfd0ae, emissive: 0xc29e59, emissiveIntensity: 0.35 });
  const noteMatB = makeStdMat({ color: 0x99484b, emissive: 0x99484b, emissiveIntensity: 0.3 });
  const n1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.18, 0.06)), noteMatA);
  n1.position.set(-0.2, 0, 0);
  const n2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.06, 0.06)), noteMatA);
  n2.position.set(-0.15, 0.09, 0);
  const n3 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.16, 0.06)), noteMatB);
  n3.position.set(0.22, 0.12, 0.05);
  jukeboxNotesGroup.add(n1, n2, n3);

  jukeboxGroup.add(jbBody, jbArch, jbFace, jbGlowBar, jukeboxNotesGroup);
  addProxyHitbox(jukeboxGroup, "jukebox", "object", [1.1, 1.5, 0.88], [0, 0.72, 0], proxyMeshes, geos);
  root.add(jukeboxGroup);
  registerTarget("jukebox", "object", jukeboxGroup, [-3.45, 1.52, 1.92], [1.9, 0.7, 2.0]);

  // =========================================================================
  // 9. WRITING DESK, RETRO CRT COMPUTER, NOTEBOOK, DRAWER & CHAIR (Back-Right)
  // =========================================================================
  const deskAnchor = new THREE.Group();
  deskAnchor.position.set(2.05, 0, -2.55);
  addShadowQuad(deskAnchor, 2.65, 1.18, 0, 0, 0.01);

  // Desk top & left leg
  const deskTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.42, 0.1, 0.96)), walnutMat);
  deskTop.position.set(0, 0.92, 0);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  const deskLeftLeg = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.87, 0.88)), walnutMat);
  deskLeftLeg.position.set(-1.12, 0.435, 0);
  deskLeftLeg.castShadow = true;
  const deskBackPanel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.26, 0.56, 0.06)), walnutMat);
  deskBackPanel.position.set(0, 0.58, -0.4);
  // Right pedestal housing the Hidden Drawer
  const deskPedestal = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.74, 0.87, 0.88)), walnutMat);
  deskPedestal.position.set(0.78, 0.435, 0);
  deskPedestal.castShadow = true;
  deskPedestal.receiveShadow = true;
  deskAnchor.add(deskTop, deskLeftLeg, deskBackPanel, deskPedestal);

  // Desk Chair tucked slightly angled
  const chairGroup = new THREE.Group();
  chairGroup.position.set(-0.22, 0, 0.72);
  chairGroup.rotation.y = -0.18;
  addShadowQuad(chairGroup, 0.76, 0.76, 0, 0, 0.012);
  const cBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.5, 0.06, 0.5)), trimMat);
  cBase.position.y = 0.03;
  const cStem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.06, 0.42, 6)), slateMat);
  cStem.position.y = 0.24;
  const cSeat = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.1, 0.54)), oakMat);
  cSeat.position.y = 0.48;
  cSeat.castShadow = true;
  const cCushion = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.48, 0.06, 0.46)), oliveMat);
  cCushion.position.y = 0.55;
  const cBack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.54, 0.46, 0.09)), oakMat);
  cBack.position.set(0, 0.78, 0.24);
  cBack.castShadow = true;
  chairGroup.add(cBase, cStem, cSeat, cCushion, cBack);
  deskAnchor.add(chairGroup);

  // Retro stray ceramic coffee mug on desk
  const deskMug = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.065, 0.06, 0.13, 8)), dustyRedMat);
  deskMug.position.set(-0.92, 1.035, 0.22);
  deskMug.castShadow = true;
  deskAnchor.add(deskMug);
  root.add(deskAnchor);

  // Retro CRT Computer on Desk
  const compGroup = new THREE.Group();
  compGroup.position.set(1.75, 0.97, -2.56);
  const crtStand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.07, 0.34)), creamMat);
  crtStand.position.set(0, 0.035, -0.05);
  const crtCase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.78, 0.64, 0.56)), creamMat);
  crtCase.position.set(0, 0.38, -0.06);
  crtCase.castShadow = true;
  const crtRear = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.54, 0.46, 0.22)), slateMat);
  crtRear.position.set(0, 0.38, -0.36);
  const crtBezel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.52, 0.04)), slateMat);
  crtBezel.position.set(0, 0.39, 0.21);
  const crtGlassMat = makeStdMat({
    map: textures.crtScreen,
    emissive: 0x3b6c6e,
    emissiveMap: textures.crtScreen,
    emissiveIntensity: 0.58,
    roughness: 0.38,
    metalness: 0.08
  });
  const crtScreen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.58, 0.42)), crtGlassMat);
  crtScreen.position.set(0, 0.39, 0.235);
  const keyboard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.04, 0.22)), creamMat);
  keyboard.position.set(-0.06, 0.02, 0.32);
  const mouse = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.04, 0.16)), slateMat);
  mouse.position.set(0.32, 0.02, 0.32);
  compGroup.add(crtStand, crtCase, crtRear, crtBezel, crtScreen, keyboard, mouse);
  addProxyHitbox(compGroup, "computer", "object", [0.95, 0.8, 0.85], [0, 0.38, 0.05], proxyMeshes, geos);
  root.add(compGroup);
  registerTarget("computer", "object", compGroup, [1.75, 1.82, -2.52], [0.4, 0.4, 2.2]);

  // Easter Egg #3: Heart Sticker on Monitor Bezel Corner
  const stickerGroup = new THREE.Group();
  stickerGroup.position.set(2.04, 1.56, -2.32);
  const stHeart = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 0.09, 0.02)), dustyRedMat);
  const stDot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.04, 0.025)), creamMat);
  stickerGroup.add(stHeart, stDot);
  addProxyHitbox(stickerGroup, "sticker", "egg", [0.24, 0.24, 0.2], [0, 0, 0.02], proxyMeshes, geos);
  root.add(stickerGroup);
  registerTarget("sticker", "egg", stickerGroup, [2.04, 1.72, -2.3], [0.4, 0.1, 1.5]);

  // Locked Notebook on Right Side of Desk
  const notebookGroup = new THREE.Group();
  notebookGroup.position.set(2.78, 0.97, -2.36);
  notebookGroup.rotation.y = -0.18;
  const nbCover = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.07, 0.46)), burgundyMat);
  nbCover.position.y = 0.035;
  nbCover.castShadow = true;
  const nbPages = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.33, 0.045, 0.42)), creamMat);
  nbPages.position.set(0.01, 0.035, 0);
  const nbLock = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.08, 0.08)), brassMat);
  nbLock.position.set(0.17, 0.045, 0);
  notebookGroup.add(nbCover, nbPages, nbLock);
  addProxyHitbox(notebookGroup, "notebook", "object", [0.5, 0.3, 0.56], [0, 0.08, 0], proxyMeshes, geos);
  root.add(notebookGroup);
  registerTarget("notebook", "object", notebookGroup, [2.78, 1.24, -2.36], [0.4, 0.7, 1.9]);

  // Hidden Drawer on Desk Pedestal
  const drawerGroup = new THREE.Group();
  drawerGroup.position.set(2.83, 0.44, -2.1);
  const dFace1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.28, 0.06)), oakMat);
  dFace1.position.y = 0.18;
  const dFace2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.28, 0.06)), oakMat);
  dFace2.position.y = -0.16;
  const dPull1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.05, 0.05)), brassMat);
  dPull1.position.set(0, 0.18, 0.04);
  const dPull2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.05, 0.05)), brassMat);
  dPull2.position.set(0, -0.16, 0.04);
  drawerGroup.add(dFace1, dFace2, dPull1, dPull2);
  addProxyHitbox(drawerGroup, "drawer", "object", [0.76, 0.78, 0.35], [0, 0, 0.05], proxyMeshes, geos);
  root.add(drawerGroup);
  registerTarget("drawer", "object", drawerGroup, [2.83, 0.85, -2.0], [0.4, 0.5, 2.0]);

  // =========================================================================
  // 10. WALL SHELF ABOVE DESK (Camera, Easter Egg Star, Hanging Ivy Plant #2)
  // =========================================================================
  const wallShelf = new THREE.Group();
  wallShelf.position.set(2.22, 2.15, -3.14);
  const shelfBoard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.56, 0.07, 0.42)), oakMat);
  shelfBoard.castShadow = true;
  const bracketL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.18, 0.32)), trimMat);
  bracketL.position.set(-0.56, -0.12, -0.02);
  const bracketR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.18, 0.32)), trimMat);
  bracketR.position.set(0.56, -0.12, -0.02);
  wallShelf.add(shelfBoard, bracketL, bracketR);
  root.add(wallShelf);

  // Vintage Camera
  const cameraGroup = new THREE.Group();
  cameraGroup.position.set(1.78, 2.185, -3.1);
  cameraGroup.rotation.y = 0.2;
  const camBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.22, 0.18)), slateMat);
  camBody.position.y = 0.11;
  camBody.castShadow = true;
  const camTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.07, 0.18)), creamMat);
  camTop.position.y = 0.245;
  const camLens = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.09, 0.11, 8)), brassMat);
  camLens.rotation.x = Math.PI / 2;
  camLens.position.set(0, 0.12, 0.12);
  const camGlass = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 8)), tealMat);
  camGlass.rotation.x = Math.PI / 2;
  camGlass.position.set(0, 0.12, 0.175);
  cameraGroup.add(camBody, camTop, camLens, camGlass);
  addProxyHitbox(cameraGroup, "camera", "object", [0.48, 0.42, 0.42], [0, 0.16, 0.05], proxyMeshes, geos);
  root.add(cameraGroup);
  registerTarget("camera", "object", cameraGroup, [1.78, 2.58, -3.05], [0.5, 0.0, 2.0]);

  // Easter Egg #1: Tiny Pixel Star on Shelf
  const starGroup = new THREE.Group();
  starGroup.position.set(2.24, 2.19, -3.08);
  const starV = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.18, 0.06)), brassMat);
  starV.position.y = 0.09;
  const starH = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.08, 0.06)), brassMat);
  starH.position.y = 0.09;
  starGroup.add(starV, starH);
  addProxyHitbox(starGroup, "star", "egg", [0.3, 0.3, 0.3], [0, 0.09, 0], proxyMeshes, geos);
  root.add(starGroup);
  registerTarget("star", "egg", starGroup, [2.24, 2.46, -3.05], [0.4, 0.0, 1.7]);

  // Plant #2: Trailing Ivy Pot on Right End of Shelf
  const plant2Group = new THREE.Group();
  plant2Group.position.set(2.68, 2.185, -3.08);
  const pot2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.22, 0.24)), creamMat);
  pot2.position.y = 0.11;
  pot2.castShadow = true;
  const ivyCrown = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.3, 0.16, 0.28)), oliveMat);
  ivyCrown.position.y = 0.26;
  const ivyTrail1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 0.34, 0.08)), oliveDarkMat);
  ivyTrail1.position.set(0.14, 0.04, 0.1);
  const ivyTrail2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.24, 0.08)), oliveMat);
  ivyTrail2.position.set(0.18, -0.22, 0.11);
  plant2Group.add(pot2, ivyCrown, ivyTrail1, ivyTrail2);
  addProxyHitbox(plant2Group, "plant2", "object", [0.45, 0.68, 0.45], [0.05, 0.08, 0.05], proxyMeshes, geos);
  root.add(plant2Group);
  registerTarget("plant2", "object", plant2Group, [2.68, 2.6, -3.05], [0.4, 0.0, 1.9]);

  // =========================================================================
  // 11. ART EASEL (Front-Right Corner, Angled Toward Room)
  // =========================================================================
  const easelGroup = new THREE.Group();
  easelGroup.position.set(3.1, 0, 1.58);
  easelGroup.rotation.y = -0.68;
  addShadowQuad(easelGroup, 1.15, 0.95, 0, 0, 0.01);

  const legFL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 1.48, 0.07)), oakMat);
  legFL.position.set(-0.32, 0.72, 0.14);
  legFL.rotation.set(-0.18, 0, -0.14);
  legFL.castShadow = true;

  const legFR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 1.48, 0.07)), oakMat);
  legFR.position.set(0.32, 0.72, 0.14);
  legFR.rotation.set(-0.18, 0, 0.14);
  legFR.castShadow = true;

  const legBack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 1.42, 0.07)), trimMat);
  legBack.position.set(0, 0.68, -0.22);
  legBack.rotation.x = 0.26;
  legBack.castShadow = true;

  const tray = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.07, 0.16)), oakMat);
  tray.position.set(0, 0.62, 0.18);
  tray.rotation.x = -0.18;

  const canvasFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.84, 0.66, 0.05)), creamMat);
  canvasFrame.position.set(0, 0.98, 0.08);
  canvasFrame.rotation.x = -0.18;
  canvasFrame.castShadow = true;

  const canvasFace = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.76, 0.58)),
    makeStdMat({ map: textures.easelCanvas, roughness: 0.9 })
  );
  canvasFace.position.set(0, 0.98, 0.11);
  canvasFace.rotation.x = -0.18;

  // Tiny paint pots on easel ledge
  const pRed = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.06, 0.07)), dustyRedMat);
  pRed.position.set(-0.26, 0.68, 0.2);
  const pTeal = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.06, 0.07)), tealMat);
  pTeal.position.set(-0.15, 0.68, 0.2);

  easelGroup.add(legFL, legFR, legBack, tray, canvasFrame, canvasFace, pRed, pTeal);
  addProxyHitbox(easelGroup, "easel", "object", [1.05, 1.5, 0.85], [0, 0.75, 0], proxyMeshes, geos);
  root.add(easelGroup);
  registerTarget("easel", "object", easelGroup, [3.1, 1.52, 1.58], [-1.7, 0.6, 2.0]);

  // =========================================================================
  // 12. WALL MAILBOX (Beside Door, Back-Right Wall)
  // =========================================================================
  const mailboxGroup = new THREE.Group();
  mailboxGroup.position.set(3.88, 1.62, -3.22);
  const mbBox = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.52, 0.24)), tealMat);
  mbBox.castShadow = true;
  const mbRoof = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.12, 0.28)), creamMat);
  mbRoof.position.y = 0.28;
  const mbSlot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.05, 0.03)), trimMat);
  mbSlot.position.set(0, 0.12, 0.125);
  const mbFlag = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.24, 0.04)), dustyRedMat);
  mbFlag.position.set(0.24, 0.16, 0.04);
  mailboxGroup.add(mbBox, mbRoof, mbSlot, mbFlag);
  addProxyHitbox(mailboxGroup, "mailbox", "object", [0.62, 0.74, 0.45], [0, 0.04, 0.05], proxyMeshes, geos);
  root.add(mailboxGroup);
  registerTarget("mailbox", "object", mailboxGroup, [3.88, 2.04, -3.15], [-0.9, 0.2, 2.1]);

  // =========================================================================
  // 13. EASTER EGG #2: TINY OLIVE/TEAL FROG BY RUG CORNER
  // =========================================================================
  const frogGroup = new THREE.Group();
  frogGroup.position.set(1.42, 0, 1.28);
  frogGroup.rotation.y = -0.6;
  const frogBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.13, 0.22)), oliveMat);
  frogBody.position.y = 0.065;
  frogBody.castShadow = true;
  const frogEyeL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.06, 0.06)), creamMat);
  frogEyeL.position.set(-0.06, 0.145, 0.05);
  const frogEyeR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.06, 0.06)), creamMat);
  frogEyeR.position.set(0.06, 0.145, 0.05);
  const frogCheekL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.03, 0.03)), dustyRedMat);
  frogCheekL.position.set(-0.07, 0.09, 0.115);
  const frogCheekR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.03, 0.03)), dustyRedMat);
  frogCheekR.position.set(0.07, 0.09, 0.115);
  frogGroup.add(frogBody, frogEyeL, frogEyeR, frogCheekL, frogCheekR);
  addProxyHitbox(frogGroup, "rug", "egg", [0.38, 0.32, 0.38], [0, 0.12, 0], proxyMeshes, geos);
  root.add(frogGroup);
  registerTarget("rug", "egg", frogGroup, [1.42, 0.3, 1.28], [0.8, 0.8, 1.7]);

  // Floor collision boxes (used by Jamir + Walk Mode avatar)
  const obstacles: ObstacleRect[] = [
    { minX: -4.15, maxX: -3.3, minZ: -3.25, maxZ: -1.8 }, // Bookshelf
    { minX: -4.15, maxX: -1.4, minZ: -1.35, maxZ: 0.2 }, // Bed
    { minX: -2.15, maxX: -1.25, minZ: -3.25, maxZ: -2.35 }, // Nightstand
    { minX: -4.05, maxX: -2.85, minZ: 1.35, maxZ: 2.5 }, // Jukebox
    { minX: 0.75, maxX: 3.35, minZ: -3.25, maxZ: -1.65 }, // Desk + chair
    { minX: 2.45, maxX: 3.75, minZ: 1.0, maxZ: 2.2 } // Easel
  ];

  // Dynamic poster image loader (aspect-ratio safe + placeholder fallback)
  let currentPosterTex: THREE.Texture | null = null;
  let currentPosterUrl = "";
  const setPosterImage = (url: string) => {
    const trimmed = (url || "").trim();
    if (trimmed === currentPosterUrl) return;
    currentPosterUrl = trimmed;

    if (!trimmed) {
      if (currentPosterTex) {
        currentPosterTex.dispose();
        currentPosterTex = null;
      }
      posterMat.map = textures.posterPlaceholder;
      posterMesh.scale.set(1, 1, 1);
      posterMat.needsUpdate = true;
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (currentPosterUrl !== trimmed) return;
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      extraTextures.push(tex);
      if (currentPosterTex) {
        currentPosterTex.dispose();
      }
      currentPosterTex = tex;
      posterMat.map = tex;

      // Fit inside 0.54 x 0.78 without distortion
      const frameAspect = 0.54 / 0.78;
      const imgAspect = img.width / Math.max(1, img.height);
      if (imgAspect > frameAspect) {
        posterMesh.scale.set(1, frameAspect / imgAspect, 1);
      } else {
        posterMesh.scale.set(imgAspect / frameAspect, 1, 1);
      }
      posterMat.needsUpdate = true;
    };
    img.onerror = () => {
      posterMat.map = textures.posterPlaceholder;
      posterMesh.scale.set(1, 1, 1);
      posterMat.needsUpdate = true;
    };
    img.src = trimmed;
  };

  const setSkyTexture = (mode: SkyMode) => {
    skyBackdropMat.map = textures.skyTextures[mode] || textures.skyTextures.day;
    skyBackdropMat.needsUpdate = true;
    skyParticles.visible = mode === "day" || mode === "sunset" || mode === "night";
  };

  return {
    root,
    targets,
    proxyMeshes,
    obstacles,
    clockHourHand,
    clockMinuteHand,
    skyBackdropMat,
    skyParticles,
    sunbeamMesh,
    lampBulbMat,
    lampShadeMat,
    jukeboxNotesGroup,
    jukeboxGlowMat,
    posterMat,
    posterMesh,
    curtainLeft,
    curtainRight,
    plant1Group,
    plant2Group,
    setPosterImage,
    setSkyTexture,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      extraTextures.forEach((t) => t.dispose());
      HITBOX_MAT.dispose();
    }
  };
}
