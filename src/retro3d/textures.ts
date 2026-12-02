import * as THREE from "three";

export type SkyMode = "day" | "sunset" | "night" | "rain";

function createPixelCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  return [canvas, ctx];
}

function finalizePixelTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  srgb = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export interface RoomTextureSet {
  wallPlaster: THREE.CanvasTexture;
  wainscot: THREE.CanvasTexture;
  floorPlanks: THREE.CanvasTexture;
  oakWood: THREE.CanvasTexture;
  walnutWood: THREE.CanvasTexture;
  rug: THREE.CanvasTexture;
  quilt: THREE.CanvasTexture;
  pillow: THREE.CanvasTexture;
  curtain: THREE.CanvasTexture;
  bookshelfBack: THREE.CanvasTexture;
  crtScreen: THREE.CanvasTexture;
  easelCanvas: THREE.CanvasTexture;
  paintingArt: THREE.CanvasTexture;
  doorWood: THREE.CanvasTexture;
  doorSignNo: THREE.CanvasTexture;
  jukeboxFront: THREE.CanvasTexture;
  skyTextures: Record<SkyMode, THREE.CanvasTexture>;
  contactShadow: THREE.CanvasTexture;
  posterPlaceholder: THREE.CanvasTexture;
  dispose: () => void;
}

export function createRoomTextures(): RoomTextureSet {
  const created: THREE.Texture[] = [];
  const track = (t: THREE.CanvasTexture) => {
    created.push(t);
    return t;
  };

  // 1. Warm beige aged plaster wall with subtle grime & baked top/bottom AO
  const wallPlaster = (() => {
    const [c, ctx] = createPixelCanvas(48, 48);
    const rng = seededRand(101);
    const tones = ["#C7B49B", "#C0AC91", "#CEBCA4", "#B6A185", "#CAB79E"];
    for (let y = 0; y < 48; y++) {
      for (let x = 0; x < 48; x++) {
        let col = tones[Math.floor(rng() * tones.length)];
        // subtle vertical plaster smudge
        if (rng() < 0.08) col = "#AE987C";
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // Baked edge AO top & bottom
    ctx.fillStyle = "rgba(38, 26, 18, 0.22)";
    ctx.fillRect(0, 0, 48, 2);
    ctx.fillRect(0, 45, 48, 3);
    return track(finalizePixelTexture(c, 3, 2, true));
  })();

  // 2. Dark muted wainscoting / panelling strip
  const wainscot = (() => {
    const [c, ctx] = createPixelCanvas(32, 16);
    ctx.fillStyle = "#5C4330";
    ctx.fillRect(0, 0, 32, 16);
    for (let x = 0; x < 32; x += 8) {
      ctx.fillStyle = "#6B4E38";
      ctx.fillRect(x + 1, 2, 6, 12);
      ctx.fillStyle = "#412D1E";
      ctx.fillRect(x, 0, 1, 16);
      ctx.fillRect(x + 1, 13, 6, 1);
    }
    ctx.fillStyle = "#3B281A";
    ctx.fillRect(0, 0, 32, 1);
    ctx.fillRect(0, 15, 32, 1);
    return track(finalizePixelTexture(c, 4, 1, true));
  })();

  // 3. Weathered wooden plank floor
  const floorPlanks = (() => {
    const [c, ctx] = createPixelCanvas(48, 48);
    const rng = seededRand(202);
    const plankShades = ["#8B6343", "#7F593B", "#946B49", "#745034", "#865F40"];
    for (let row = 0; row < 6; row++) {
      const y = row * 8;
      const base = plankShades[row % plankShades.length];
      ctx.fillStyle = base;
      ctx.fillRect(0, y, 48, 8);
      for (let x = 0; x < 48; x++) {
        if (rng() < 0.24) {
          ctx.fillStyle = rng() < 0.5 ? "rgba(42,25,14,0.22)" : "rgba(218,184,142,0.14)";
          ctx.fillRect(x, y + 1 + Math.floor(rng() * 5), 2, 1);
        }
      }
      // Plank seam
      ctx.fillStyle = "#48301E";
      ctx.fillRect(0, y + 7, 48, 1);
      // Staggered vertical plank joints
      const joint = (row * 19 + 7) % 48;
      ctx.fillRect(joint, y, 1, 8);
      ctx.fillRect((joint + 24) % 48, y, 1, 8);
    }
    return track(finalizePixelTexture(c, 4, 4, true));
  })();

  // 4. Warm muted oak furniture wood
  const oakWood = (() => {
    const [c, ctx] = createPixelCanvas(24, 24);
    const rng = seededRand(303);
    ctx.fillStyle = "#966B47";
    ctx.fillRect(0, 0, 24, 24);
    for (let y = 0; y < 24; y++) {
      ctx.fillStyle = y % 4 === 0 ? "#7B5334" : y % 4 === 2 ? "#A57853" : "#8E6340";
      ctx.fillRect(0, y, 24, 1);
      if (rng() < 0.45) {
        ctx.fillStyle = "#6B472B";
        ctx.fillRect(Math.floor(rng() * 20), y, 3, 1);
      }
    }
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 5. Dark walnut wood (desk, door, jukebox, beams)
  const walnutWood = (() => {
    const [c, ctx] = createPixelCanvas(24, 24);
    const rng = seededRand(404);
    ctx.fillStyle = "#4E3524";
    ctx.fillRect(0, 0, 24, 24);
    for (let y = 0; y < 24; y++) {
      ctx.fillStyle = y % 3 === 0 ? "#3E291B" : "#5A3E2B";
      ctx.fillRect(0, y, 24, 1);
      if (rng() < 0.35) {
        ctx.fillStyle = "#2E1E13";
        ctx.fillRect(Math.floor(rng() * 18), y, 4, 1);
      }
    }
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 6. Cozy woven rug (burgundy, olive, deep teal, warm cream medallion)
  const rug = (() => {
    const [c, ctx] = createPixelCanvas(48, 32);
    const rng = seededRand(505);
    // Outer burgundy trim
    ctx.fillStyle = "#5F242D";
    ctx.fillRect(0, 0, 48, 32);
    // Deep teal border
    ctx.fillStyle = "#294D52";
    ctx.fillRect(3, 3, 42, 26);
    // Warm cream frame
    ctx.fillStyle = "#D4C6AA";
    ctx.fillRect(5, 5, 38, 22);
    // Dusty red body
    ctx.fillStyle = "#8C4246";
    ctx.fillRect(7, 7, 34, 18);
    // Olive geometric corners
    ctx.fillStyle = "#5E6D43";
    ctx.fillRect(9, 9, 5, 4);
    ctx.fillRect(34, 9, 5, 4);
    ctx.fillRect(9, 19, 5, 4);
    ctx.fillRect(34, 19, 5, 4);
    // Center medallion
    ctx.fillStyle = "#DFD2B7";
    ctx.fillRect(16, 10, 16, 12);
    ctx.fillStyle = "#2B5257";
    ctx.fillRect(19, 12, 10, 8);
    // Woven pixel heart / diamond motif
    ctx.fillStyle = "#9E464B";
    ctx.fillRect(22, 14, 4, 4);
    ctx.fillRect(23, 13, 2, 6);
    // Subtle woven textile grain
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 48; x++) {
        if ((x + y) % 2 === 0 && rng() < 0.35) {
          ctx.fillStyle = "rgba(25, 18, 16, 0.14)";
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 7. Olive, burgundy & warm cream patchwork bed quilt
  const quilt = (() => {
    const [c, ctx] = createPixelCanvas(32, 32);
    const colors = [
      ["#5D6C42", "#754346", "#CFC1A6", "#2B5156"],
      ["#754346", "#CFC1A6", "#4E5C38", "#8D5B47"],
      ["#2B5156", "#5D6C42", "#754346", "#D6C9B0"],
      ["#CFC1A6", "#2B5156", "#5D6C42", "#692832"]
    ];
    for (let py = 0; py < 4; py++) {
      for (let px = 0; px < 4; px++) {
        ctx.fillStyle = colors[py][px];
        ctx.fillRect(px * 8, py * 8, 8, 8);
        ctx.fillStyle = "rgba(30,22,16,0.22)";
        ctx.fillRect(px * 8, py * 8 + 7, 8, 1);
        ctx.fillRect(px * 8 + 7, py * 8, 1, 8);
      }
    }
    // Fold-over top cream sheet border
    ctx.fillStyle = "#DED3BE";
    ctx.fillRect(0, 0, 32, 5);
    ctx.fillStyle = "#5D6C42";
    ctx.fillRect(0, 5, 32, 1);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 8. Soft worn linen pillow
  const pillow = (() => {
    const [c, ctx] = createPixelCanvas(16, 16);
    ctx.fillStyle = "#DED4C1";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#C7BA9F";
    ctx.fillRect(0, 13, 16, 3);
    ctx.fillStyle = "#6B2933";
    ctx.fillRect(0, 11, 16, 1);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 9. Window curtain fabric (olive/teal woven stripe)
  const curtain = (() => {
    const [c, ctx] = createPixelCanvas(16, 32);
    ctx.fillStyle = "#4A5C45";
    ctx.fillRect(0, 0, 16, 32);
    for (let x = 0; x < 16; x += 4) {
      ctx.fillStyle = "#5B6E53";
      ctx.fillRect(x, 0, 2, 32);
      ctx.fillStyle = "#3A4835";
      ctx.fillRect(x + 3, 0, 1, 32);
    }
    ctx.fillStyle = "#CFC1A7";
    ctx.fillRect(0, 22, 16, 2);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 10. Bookshelf recessed dark interior
  const bookshelfBack = (() => {
    const [c, ctx] = createPixelCanvas(16, 16);
    ctx.fillStyle = "#2E2016";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#241810";
    ctx.fillRect(0, 0, 16, 2);
    ctx.fillRect(0, 0, 2, 16);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 11. Retro CRT desktop UI screen
  const crtScreen = (() => {
    const [c, ctx] = createPixelCanvas(32, 24);
    ctx.fillStyle = "#1D3236";
    ctx.fillRect(0, 0, 32, 24);
    // Title bar
    ctx.fillStyle = "#2F5B61";
    ctx.fillRect(1, 1, 30, 3);
    ctx.fillStyle = "#D4C8AE";
    ctx.fillRect(2, 2, 10, 1);
    // Mini retro window
    ctx.fillStyle = "#264348";
    ctx.fillRect(3, 6, 20, 14);
    ctx.fillStyle = "#C7B89B";
    ctx.fillRect(4, 7, 18, 2);
    ctx.fillStyle = "#88B09A";
    ctx.fillRect(5, 11, 12, 2);
    ctx.fillStyle = "#CE866A";
    ctx.fillRect(5, 14, 15, 1);
    ctx.fillStyle = "#D8CCA8";
    ctx.fillRect(5, 16, 9, 1);
    // Subtle phosphor scanlines
    ctx.fillStyle = "rgba(10, 16, 18, 0.28)";
    for (let y = 0; y < 24; y += 2) {
      ctx.fillRect(0, y, 32, 1);
    }
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 12. Easel canvas painting
  const easelCanvas = (() => {
    const [c, ctx] = createPixelCanvas(24, 18);
    ctx.fillStyle = "#E1D7C3";
    ctx.fillRect(0, 0, 24, 18);
    ctx.fillStyle = "#52787D";
    ctx.fillRect(2, 2, 20, 7);
    ctx.fillStyle = "#84584C";
    ctx.fillRect(2, 9, 20, 7);
    ctx.fillStyle = "#5B6D42";
    ctx.fillRect(2, 12, 20, 4);
    ctx.fillStyle = "#E6C792";
    ctx.fillRect(15, 4, 4, 4);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 13. Framed landscape painting
  const paintingArt = (() => {
    const [c, ctx] = createPixelCanvas(20, 16);
    ctx.fillStyle = "#6D8C91";
    ctx.fillRect(0, 0, 20, 8);
    ctx.fillStyle = "#485E42";
    ctx.fillRect(0, 8, 20, 8);
    ctx.fillStyle = "#8E494D";
    ctx.fillRect(5, 7, 6, 5);
    ctx.fillStyle = "#DFD1B4";
    ctx.fillRect(13, 2, 3, 3);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 14. Dark Oak bedroom door with panels
  const doorWood = (() => {
    const [c, ctx] = createPixelCanvas(24, 44);
    ctx.fillStyle = "#442D1D";
    ctx.fillRect(0, 0, 24, 44);
    // Plank lines
    ctx.fillStyle = "#311F13";
    ctx.fillRect(0, 0, 24, 1);
    ctx.fillRect(0, 0, 1, 44);
    ctx.fillRect(23, 0, 1, 44);
    ctx.fillRect(11, 1, 2, 42);
    // Upper recessed panels
    ctx.fillStyle = "#2B1B10";
    ctx.fillRect(3, 4, 7, 10);
    ctx.fillRect(14, 4, 7, 10);
    ctx.fillStyle = "#523724";
    ctx.fillRect(4, 5, 5, 8);
    ctx.fillRect(15, 5, 5, 8);
    // Lower recessed panels
    ctx.fillStyle = "#2B1B10";
    ctx.fillRect(3, 19, 7, 20);
    ctx.fillRect(14, 19, 7, 20);
    ctx.fillStyle = "#4F3421";
    ctx.fillRect(4, 20, 5, 18);
    ctx.fillRect(15, 20, 5, 18);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 15. Hanging "no" door sign
  const doorSignNo = (() => {
    const [c, ctx] = createPixelCanvas(24, 12);
    ctx.fillStyle = "#C9AF89";
    ctx.fillRect(0, 0, 24, 12);
    ctx.fillStyle = "#3B2618";
    ctx.fillRect(0, 0, 24, 1);
    ctx.fillRect(0, 11, 24, 1);
    ctx.fillRect(0, 0, 1, 12);
    ctx.fillRect(23, 0, 1, 12);
    // Pixel 'n'
    ctx.fillStyle = "#23160D";
    ctx.fillRect(6, 4, 1, 5);
    ctx.fillRect(7, 4, 2, 1);
    ctx.fillRect(9, 5, 1, 4);
    // Pixel 'o'
    ctx.fillRect(13, 4, 4, 1);
    ctx.fillRect(13, 8, 4, 1);
    ctx.fillRect(13, 5, 1, 3);
    ctx.fillRect(16, 5, 1, 3);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 16. Jukebox front grille
  const jukeboxFront = (() => {
    const [c, ctx] = createPixelCanvas(24, 28);
    ctx.fillStyle = "#3F2A1C";
    ctx.fillRect(0, 0, 24, 28);
    // Speaker slats
    ctx.fillStyle = "#23170F";
    ctx.fillRect(3, 10, 18, 14);
    ctx.fillStyle = "#A28D6C";
    ctx.fillRect(5, 12, 14, 2);
    ctx.fillStyle = "#5B746E";
    ctx.fillRect(5, 16, 14, 2);
    ctx.fillStyle = "#8D484B";
    ctx.fillRect(5, 20, 14, 2);
    // Top disc slot
    ctx.fillStyle = "#191512";
    ctx.fillRect(5, 4, 14, 2);
    ctx.fillStyle = "#7D9B84";
    ctx.fillRect(7, 4, 10, 1);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  // 17. Window Sky Modes
  const makeSky = (mode: SkyMode): THREE.CanvasTexture => {
    const [c, ctx] = createPixelCanvas(48, 36);
    if (mode === "day") {
      ctx.fillStyle = "#7EA2AE";
      ctx.fillRect(0, 0, 48, 24);
      ctx.fillStyle = "#6C909C";
      ctx.fillRect(0, 0, 48, 10);
      // Warm sun
      ctx.fillStyle = "#EFE2BF";
      ctx.fillRect(6, 4, 6, 6);
      // Drifting muted clouds
      ctx.fillStyle = "#E0D7C5";
      ctx.fillRect(18, 6, 11, 3);
      ctx.fillRect(21, 4, 6, 2);
      ctx.fillRect(34, 9, 9, 3);
      // Rolling olive hills & tree
      ctx.fillStyle = "#5B6D43";
      ctx.fillRect(0, 22, 48, 14);
      ctx.fillStyle = "#6A7C4F";
      ctx.fillRect(6, 20, 20, 5);
      ctx.fillStyle = "#483223";
      ctx.fillRect(35, 18, 3, 9);
      ctx.fillStyle = "#4B5D38";
      ctx.fillRect(31, 11, 11, 8);
    } else if (mode === "sunset") {
      ctx.fillStyle = "#4A3E4E";
      ctx.fillRect(0, 0, 48, 11);
      ctx.fillStyle = "#7D4449";
      ctx.fillRect(0, 11, 48, 8);
      ctx.fillStyle = "#C68766";
      ctx.fillRect(0, 19, 48, 7);
      ctx.fillStyle = "#EBD19E";
      ctx.fillRect(20, 16, 8, 8);
      ctx.fillStyle = "#313C36";
      ctx.fillRect(0, 26, 48, 10);
    } else if (mode === "night") {
      ctx.fillStyle = "#171E29";
      ctx.fillRect(0, 0, 48, 26);
      ctx.fillStyle = "#222E3B";
      ctx.fillRect(0, 26, 48, 10);
      ctx.fillStyle = "#E6DEC4";
      ctx.fillRect(35, 5, 6, 6);
      ctx.fillStyle = "#171E29";
      ctx.fillRect(37, 5, 4, 4);
      ctx.fillStyle = "#EFE9D6";
      const stars = [[6, 5], [14, 11], [22, 4], [28, 13], [10, 18], [41, 17], [19, 21]];
      stars.forEach(([sx, sy]) => ctx.fillRect(sx, sy, 1, 1));
    } else {
      ctx.fillStyle = "#47515C";
      ctx.fillRect(0, 0, 48, 25);
      ctx.fillStyle = "#68737E";
      ctx.fillRect(4, 4, 16, 5);
      ctx.fillRect(25, 3, 18, 6);
      ctx.fillStyle = "#3A4B40";
      ctx.fillRect(0, 25, 48, 11);
      ctx.fillStyle = "#B8C7D1";
      for (let rx = 4; rx < 46; rx += 6) {
        ctx.fillRect(rx, 11 + (rx % 5), 1, 4);
        ctx.fillRect(rx + 2, 18 + (rx % 3), 1, 4);
      }
    }
    return track(finalizePixelTexture(c, 1, 1, true));
  };

  const skyTextures: Record<SkyMode, THREE.CanvasTexture> = {
    day: makeSky("day"),
    sunset: makeSky("sunset"),
    night: makeSky("night"),
    rain: makeSky("rain")
  };

  // 18. Soft contact shadow gradient texture
  const contactShadow = (() => {
    const [c, ctx] = createPixelCanvas(32, 32);
    const grad = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
    grad.addColorStop(0, "rgba(18, 14, 11, 0.58)");
    grad.addColorStop(0.6, "rgba(18, 14, 11, 0.25)");
    grad.addColorStop(1, "rgba(18, 14, 11, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
    return track(finalizePixelTexture(c, 1, 1, false));
  })();

  // 19. Clean wall poster frame placeholder
  const posterPlaceholder = (() => {
    const [c, ctx] = createPixelCanvas(20, 28);
    ctx.fillStyle = "#CFC4AE";
    ctx.fillRect(0, 0, 20, 28);
    ctx.fillStyle = "#384E54";
    ctx.fillRect(2, 2, 16, 24);
    ctx.fillStyle = "#637B80";
    ctx.fillRect(4, 4, 12, 20);
    // Minimal silhouette placeholder
    ctx.fillStyle = "#DFD5C2";
    ctx.fillRect(8, 8, 4, 4);
    ctx.fillRect(6, 13, 8, 7);
    ctx.fillStyle = "#6B2933";
    ctx.fillRect(5, 21, 10, 2);
    return track(finalizePixelTexture(c, 1, 1, true));
  })();

  return {
    wallPlaster,
    wainscot,
    floorPlanks,
    oakWood,
    walnutWood,
    rug,
    quilt,
    pillow,
    curtain,
    bookshelfBack,
    crtScreen,
    easelCanvas,
    paintingArt,
    doorWood,
    doorSignNo,
    jukeboxFront,
    skyTextures,
    contactShadow,
    posterPlaceholder,
    dispose: () => {
      created.forEach((t) => t.dispose());
    }
  };
}
