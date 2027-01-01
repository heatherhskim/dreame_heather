/* ---------- house styles ---------- */
const STYLES = {
  romantic: {
    name: '앤티크 로맨틱',
    facade: '#dba5a2',
    trim: '#fdf3ea',
    roof: '#6d3a47',
    metal: '#c8964a',
    wood: '#8f5f43',
    floor: '#b98763',
    fabric: '#e7aeb2',
    fabric2: '#7c2d3d',
    ink: '#1b191d',
    leaf: '#7f9a72',
    walls: {
      bedroom: ['floral', '#f6dfd9', '#d98f95'],
      closet: ['ribbonstripe', '#f4e7dc', '#d9a09d'],
      kitchen: ['stripe', '#e6ead9', '#d3dcc4'],
      bath: ['damask', '#e6dcea', '#d5c6de'],
      studio: ['plain', '#ecdccb', '#ecdccb'],
    },
    tile: ['#f8ece6', '#dfa6a6'],
    tile2: ['#f7f2f5', '#c9b6d1'],
  },
  whimsigoth: {
    name: '휨지고스',
    facade: '#4a2f45',
    trim: '#d9b978',
    roof: '#1f1a28',
    metal: '#d9a945',
    wood: '#4e3028',
    floor: '#6d4433',
    fabric: '#8c2f4a',
    fabric2: '#2a1d33',
    ink: '#131117',
    leaf: '#5c7a58',
    walls: {
      bedroom: ['stars', '#3b2748', '#d9b56a'],
      closet: ['damask', '#5d2238', '#7a3049'],
      kitchen: ['floral', '#2f3a35', '#b56a77'],
      bath: ['stars', '#27304d', '#c9b07a'],
      studio: ['damask', '#2b2130', '#40304a'],
    },
    tile: ['#e8dccb', '#2b2229'],
    tile2: ['#d9cfe0', '#33294a'],
  },
  gallery: {
    name: '하얀 갤러리',
    facade: '#e9e9ec',
    trim: '#ffffff',
    roof: '#a9abb5',
    metal: '#b9bdc8',
    wood: '#c9b39c',
    floor: '#d9cab8',
    fabric: '#f0c3c6',
    fabric2: '#2b2a30',
    ink: '#17171b',
    leaf: '#8aa383',
    walls: {
      bedroom: ['plain', '#f7f5f4', '#eee'],
      closet: ['plain', '#f3f1f4', '#eee'],
      kitchen: ['plain', '#f5f5f2', '#eee'],
      bath: ['plain', '#edf0f4', '#eee'],
      studio: ['plain', '#f4f3f5', '#eee'],
    },
    tile: ['#ffffff', '#d4d5db'],
    tile2: ['#ffffff', '#c9d2de'],
  },
  angel: {
    name: '라벤더 꿈',
    facade: '#c9bfe3',
    trim: '#ffffff',
    roof: '#8e82b8',
    metal: '#dcbf78',
    wood: '#b08f7c',
    floor: '#d6bba6',
    fabric: '#f3c9dc',
    fabric2: '#8d78b5',
    ink: '#2c2740',
    leaf: '#8db59a',
    walls: {
      bedroom: ['stars', '#eae4f7', '#f5cfe0'],
      closet: ['stripe', '#fbe9f0', '#f4d6e3'],
      kitchen: ['dots', '#e6f0f2', '#ffffff'],
      bath: ['damask', '#dde6f6', '#c7d5ee'],
      studio: ['floral', '#f3edf6', '#cbb7e0'],
    },
    tile: ['#ffffff', '#f0c6d6'],
    tile2: ['#ffffff', '#c3cfee'],
  },
};
const ROOMS = {
  bedroom: { name: '침실', x: -2.4, y: 3.16 },
  closet: { name: '옷방', x: 2.4, y: 3.16 },
  kitchen: { name: '부엌', x: -2.4, y: 0 },
  bath: { name: '욕실', x: 2.4, y: 0 },
  studio: { name: '작업실', x: 0, y: 6.32 },
};
/* the bedroom frames: x, y, width, height. Pictures from the moodboard hang in them. */
const FRAMES = [
  [-0.5, 1.72, 0.5, 0.64],
  [-1.13, 1.9, 0.4, 0.4],
  [0.12, 1.95, 0.36, 0.46],
  [0.1, 1.5, 0.32, 0.32],
];
/* places she can be: x and z inside the room, seat height, turn */
const SPOTS = {
  island: { room: 'kitchen', x: -0.8, z: -0.12, r: 0.08, out: 0.22 },
  table: { room: 'kitchen', x: 1.52, z: -0.12, r: -0.3, seat: 0.46 },
  stove: { room: 'kitchen', x: -0.55, z: -0.4, r: 0.55 },
  tub: { room: 'bath', x: -0.62, z: 0.12, r: 0.1, seat: 0.36, out: 0.62 },
  sink: { room: 'bath', x: 1.42, z: -0.35, r: -0.35 },
  bed: { room: 'bedroom', x: -0.34, z: -0.3, lie: 1.06 },
  bedside: { room: 'bedroom', x: -0.75, z: 0.32, r: 0.12, seat: 0.6 },
  bench: { room: 'bedroom', x: 1.35, z: -0.62, r: -0.28, seat: 0.47 },
  rug: { room: 'bedroom', x: 1.15, z: 0.62, r: -0.2 },
  mirror: { room: 'closet', x: 0.28, z: 0.1, r: -0.45 },
  rack: { room: 'closet', x: -1.05, z: -0.28, r: 0.3 },
  stool: { room: 'closet', x: 1.55, z: -0.02, r: -0.32, seat: 0.45 },
  desk: { room: 'studio', x: -1.95, z: -0.42, r: 0.14, seat: 0.46, out: -0.66 },
  keys: { room: 'studio', x: 1.75, z: -0.38, r: -0.14, out: 2.66 },
  floor: { room: 'studio', x: 3.0, z: 0.62, r: -0.3 },
  screen: { room: 'studio', x: -0.1, z: 0.42, r: 0 },
  amp: { room: 'studio', x: -0.35, z: -0.1, r: 0.1, seat: 0.46 },
};

function wallTex(w, h, [p, c, c2], trim, o = {}) {
  /* wallpaper with panelling and soft corner shadow */
  const k = 200,
    W = Math.round(w * k),
    H = Math.round(h * k),
    tile = document.createElement('canvas');
  tile.width = tile.height = 256;
  const tx = tile.getContext('2d');
  tx.fillStyle = c;
  tx.fillRect(0, 0, 256, 256);
  (PATTERNS[p] || PATTERNS.plain)(tx, 256, c, c2);
  const t = canvasTex(W, H, x => {
    const pt = x.createPattern(tile, 'repeat');
    pt.setTransform(new DOMMatrix().scale(o.scale || 0.5));
    x.fillStyle = pt;
    x.fillRect(0, 0, W, H);
    if (o.panel) {
      const y = H - o.panel * k;
      x.fillStyle = trim;
      x.fillRect(0, y, W, H);
      x.fillStyle = 'rgba(70,35,40,.16)';
      x.fillRect(0, y + 10, W, 3);
      x.fillRect(0, y - 2, W, 3);
      x.fillRect(0, H - 26, W, 3);
      const n = Math.max(2, Math.round(w / 0.62)),
        q = W / n;
      x.strokeStyle = 'rgba(90,50,52,.22)';
      x.lineWidth = 3;
      for (let i = 0; i < n; i++) x.strokeRect(i * q + q * 0.13, y + 26, q * 0.74, o.panel * k - 68);
    }
    if (o.tile) {
      const y = H - o.tile * k;
      x.fillStyle = trim;
      x.fillRect(0, y, W, H);
      x.strokeStyle = 'rgba(110,80,110,.2)';
      x.lineWidth = 2;
      for (let j = 0; y + j * 26 < H; j++) {
        x.beginPath();
        x.moveTo(0, y + j * 26);
        x.lineTo(W, y + j * 26);
        x.stroke();
        for (let i = 0; i * 52 < W + 52; i++) {
          const a = i * 52 + (j % 2 ? 26 : 0);
          x.beginPath();
          x.moveTo(a, y + j * 26);
          x.lineTo(a, y + j * 26 + 26);
          x.stroke();
        }
      }
      x.fillStyle = shade(c2, -0.2);
      x.fillRect(0, y - 9, W, 9);
    }
    const g = (a, b, e, d, s) => {
      const q = x.createLinearGradient(a, b, e, d);
      q.addColorStop(0, `rgba(66,28,40,${s})`);
      q.addColorStop(1, 'rgba(66,28,40,0)');
      x.fillStyle = q;
      x.fillRect(0, 0, W, H);
    };
    g(0, 0, 0, H * 0.3, 0.26);
    g(0, H, 0, H * 0.82, 0.2);
    g(0, 0, W * 0.13, 0, 0.2);
    g(W, 0, W * 0.87, 0, 0.2);
  });
  t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
  return t;
}
function woodTex(c, rx, ry) {
  return canvasTex(
    512,
    512,
    (x, s) => {
      const r = rng(3);
      for (let j = 0; j < 8; j++) {
        const o = (j % 2) * 128;
        for (let i = -1; i < 3; i++) {
          x.fillStyle = mix(c, r() > 0.5 ? '#4a2a1c' : '#ffe2c0', r() * 0.2);
          x.fillRect(i * 256 + o, j * 64, 255, 63);
          x.fillStyle = 'rgba(60,28,16,.1)';
          for (let k = 0; k < 5; k++) x.fillRect(i * 256 + o + r() * 120, j * 64 + 6 + r() * 50, 60 + r() * 130, 2);
        }
      }
    },
    rx,
    ry,
  );
}
function drape(w, h, folds, d, o = {}) {
  /* hanging cloth, top edge at y 0 */
  const g = new T.PlaneGeometry(w, h, folds * 8, 10),
    P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i),
      y = P.getY(i) - h / 2,
      k = -y / h,
      u = x / w + 0.5;
    let nx = x;
    if (o.tie) {
      const q = Math.exp(-((k - 0.62) ** 2) / 0.03) * 0.62;
      nx = x * (1 - q) + o.tie * w * 0.5 * q;
    }
    P.setXYZ(
      i,
      nx,
      y + (o.swag ? -Math.sin(u * PI) * o.swag : 0),
      Math.sin(u * folds * PI * 2) * d * (o.tie ? 1 - 0.5 * Math.exp(-((k - 0.62) ** 2) / 0.03) : 1),
    );
  }
  g.computeVertexNormals();
  return g;
}

function buildHouse(st, env) {
  const g = new T.Group(),
    b = new Batch(),
    W = st.walls,
    tr = st.trim,
    au = st.metal,
    wd = st.wood,
    fb = st.fabric,
    f2 = st.fabric2,
    ink = st.ink,
    own = [];
  const M = {
    matte: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, envMapIntensity: 0.4 }),
    satin: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, envMapIntensity: 0.8 }),
    gold: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.55, envMapIntensity: 1 }),
    cloth: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: T.DoubleSide, envMapIntensity: 0.35 }),
    glow: new T.MeshBasicMaterial({ vertexColors: true }),
    sky: new T.MeshBasicMaterial({ color: '#bcd6ee' }),
    sheer: new T.MeshStandardMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      roughness: 1,
      side: T.DoubleSide,
      depthWrite: false,
    }),
    glass: new T.MeshStandardMaterial({
      color: '#e9f2f6',
      transparent: true,
      opacity: 0.28,
      roughness: 0.05,
      envMapIntensity: 2,
    }),
  };
  const G = { mat: 'gold' },
    SA = { mat: 'satin' },
    CL = { mat: 'cloth' },
    GL = { mat: 'glow' };
  const plane = (w, h, tex, x, y, z, rx = 0, ry = 0, o = {}) => {
    const m = new T.MeshStandardMaterial({ map: tex, roughness: o.ro ?? 0.9, envMapIntensity: 0.35, ...(o.m || {}) });
    const q = new T.Mesh(new T.PlaneGeometry(w, h), m);
    q.position.set(x, y, z);
    q.rotation.set(rx, ry, 0);
    q.receiveShadow = true;
    g.add(q);
    own.push(tex);
    return q;
  };
  const room = (k, fn) => b.at(ROOMS[k].x, ROOMS[k].y, 0, fn);
  const RW = 4.64,
    RH = 3.0,
    ZB = -1.4;
  /* shared furniture */
  const windowAt = (x, y, w, h, o = {}) =>
    b.at(x, y, ZB + 0.03, () => {
      b.box(w, h, 0.02, '#fff', 0, 0, 0, { mat: 'sky', r: 0 });
      if (o.arch) b.geo(new T.CircleGeometry(w / 2, 28, 0, PI), '#fff', { mat: 'sky', y: h, z: 0.012 });
      for (const s of [-1, 1]) b.box(0.08, h, 0.08, tr, s * (w / 2 + 0.02), 0, 0.02);
      b.box(w + 0.26, 0.08, 0.2, tr, 0, -0.08, 0.06);
      if (!o.arch) b.box(w + 0.2, 0.1, 0.1, tr, 0, h, 0.03);
      else b.torus(w / 2 + 0.02, 0.045, tr, 0, h, 0.03, { arc: PI });
      b.box(0.035, h + (o.arch ? w / 2 : 0), 0.04, tr, 0, 0, 0.02, { r: 0.008 });
      for (const k of o.bars || [0.5]) b.box(w, 0.035, 0.04, tr, 0, h * k, 0.02, { r: 0.008 });
      if (o.arch) b.box(w, 0.035, 0.04, tr, 0, h - 0.01, 0.02, { r: 0.008 });
      if (o.curtain) {
        const H = h + (o.arch ? w / 2 : 0) + 0.45,
          c = o.curtain;
        for (const s of [-1, 1])
          b.geo(drape(w * 0.52, H, 4, 0.035, { tie: s * 0.9 }), c, { ...CL, x: s * (w * 0.5 + 0.02), y: H - 0.28, z: 0.15 });
        b.geo(drape(w + 0.55, 0.3, 7, 0.03, { swag: 0.0 }), shade(c, -0.12), { ...CL, y: H - 0.24, z: 0.19 });
        b.tube(
          [
            [-w / 2 - 0.26, H - 0.22, 0.18],
            [0, H - 0.22, 0.18],
            [w / 2 + 0.26, H - 0.22, 0.18],
          ],
          0.022,
          au,
          G,
        );
        for (const s of [-1, 1]) {
          b.sph(0.045, au, s * (w / 2 + 0.27), H - 0.22, 0.18, G);
          b.torus(0.06, 0.016, au, s * (w * 0.5 + w * 0.2), H * 0.38 - 0.1, 0.17, { ...G, rx: PI / 2 });
        }
      }
    });
  const frame = (x, y, w, h, c, o = {}) => {
    b.box(w, h, 0.04, au, x, y, ZB + 0.03, { ...G, r: 0.018 });
    b.box(w - 0.09, h - 0.09, 0.02, c, x, y + 0.045, ZB + 0.055, { r: 0 });
    if (o.face) {
      b.sph(w * 0.17, o.face, x, y + h * 0.58, ZB + 0.065, { sz: 0.1 });
      b.sph(w * 0.26, shade(o.face, -0.4), x, y + h * 0.2, ZB + 0.06, { sz: 0.1, sy: 0.8 });
    }
    if (o.moon) {
      b.sph(w * 0.2, '#f3dfa6', x, y + h * 0.58, ZB + 0.066, { sz: 0.08 });
      b.sph(w * 0.17, c, x + w * 0.09, y + h * 0.61, ZB + 0.075, { sz: 0.08 });
    }
    if (o.rose) {
      b.sph(w * 0.17, '#c95f6c', x, y + h * 0.56, ZB + 0.066, { sz: 0.12 });
      b.sph(w * 0.09, '#8f2f40', x, y + h * 0.56, ZB + 0.08, { sz: 0.12 });
      b.box(0.02, h * 0.3, 0.01, st.leaf, x, y + h * 0.18, ZB + 0.066, { r: 0 });
    }
  };
  const lamp = (x, y, z, c = fb, s = 1) =>
    b.at(
      x,
      y,
      z,
      () => {
        b.cyl(0.09, 0.11, 0.03, au, 0, 0, 0, G);
        b.cyl(0.018, 0.018, 0.24, au, 0, 0.03, 0, G);
        b.sph(0.045, au, 0, 0.12, 0, G);
        b.geo(new T.CylinderGeometry(0.1, 0.19, 0.22, 24, 1, true), shade(c, 0.5), { mat: 'glow', y: 0.36 });
        b.torus(0.19, 0.01, c, 0, 0.25, 0, { rx: PI / 2 });
      },
      0,
      s,
    );
  const candle = (x, y, z, h = 0.16) => {
    b.cyl(0.026, 0.03, h, '#fff6ea', x, y, z);
    b.cyl(0.05, 0.04, 0.018, au, x, y - 0.005, z, G);
    b.sph(0.014, '#ffd98a', x, y + h + 0.025, z, { ...GL, sy: 1.9 });
  };
  const flowers = (x, y, z, c, s = 1, n = 7) =>
    b.at(
      x,
      y,
      z,
      () => {
        const r = rng(x * 99 + y);
        b.lathe(
          [
            [0.001, 0],
            [0.055, 0],
            [0.075, 0.06],
            [0.045, 0.15],
            [0.055, 0.18],
          ],
          '#fbf3f2',
          0,
          0,
          0,
          SA,
        );
        for (let i = 0; i < n; i++) {
          const a = (i / n) * PI * 2,
            q = i ? 0.07 + r() * 0.03 : 0;
          b.sph(
            0.05 + r() * 0.016,
            i % 3 ? c : shade(c, 0.45),
            Math.cos(a) * q,
            0.25 + r() * 0.06 + (i ? 0 : 0.06),
            Math.sin(a) * q,
            { seg: 10, seg2: 8 },
          );
          b.sph(0.03, st.leaf, Math.cos(a + 0.4) * 0.11, 0.2, Math.sin(a + 0.4) * 0.11, { seg: 8, seg2: 6, sy: 0.6 });
        }
      },
      0,
      s,
    );
  const books = (x, y, z, n, r0 = 1) => {
    const r = rng(x * 71 + y * 13 + r0),
      cs = [f2, fb, '#e9d7bd', st.leaf, '#8a6a9a', ink, '#c98d5c'];
    let q = x;
    for (let i = 0; i < n; i++) {
      const w = 0.035 + r() * 0.03,
        h = 0.2 + r() * 0.1;
      b.box(w, h, 0.16, cs[Math.floor(r() * cs.length)], q + w / 2, y, z, { r: 0.006 });
      q += w + 0.003;
    }
  };
  const rug = (x, z, rx, rz, c, c2) => {
    b.cyl(1, 1, 0.018, c2, x, 0.002, z, { sx: rx, sz: rz, seg: 48 });
    b.cyl(1, 1, 0.02, c, x, 0.006, z, { sx: rx * 0.88, sz: rz * 0.86, seg: 48 });
    b.cyl(1, 1, 0.02, c2, x, 0.01, z, { sx: rx * 0.62, sz: rz * 0.58, seg: 48 });
    b.cyl(1, 1, 0.02, shade(c, 0.3), x, 0.014, z, { sx: rx * 0.55, sz: rz * 0.5, seg: 48 });
  };
  const chair = (x, z, ry, c, cu) =>
    b.at(
      x,
      0,
      z,
      () => {
        for (const [a, e] of [
          [-0.17, 0.16],
          [0.17, 0.16],
          [-0.16, -0.15],
          [0.16, -0.15],
        ])
          b.cyl(0.02, 0.016, 0.42, c, a, 0, e);
        b.cyl(0.23, 0.22, 0.035, c, 0, 0.41, 0);
        b.cyl(0.2, 0.21, 0.05, cu, 0, 0.44, 0, CL);
        b.tube(
          [
            [-0.19, 0.44, -0.17],
            [-0.2, 0.8, -0.23],
            [-0.1, 1.0, -0.26],
            [0.1, 1.0, -0.26],
            [0.2, 0.8, -0.23],
            [0.19, 0.44, -0.17],
          ],
          0.018,
          c,
        );
        b.tube(
          [
            [-0.1, 0.46, -0.18],
            [-0.09, 0.74, -0.22],
            [0, 0.86, -0.24],
            [0.09, 0.74, -0.22],
            [0.1, 0.46, -0.18],
          ],
          0.012,
          c,
        );
      },
      ry,
    );
  const pendant = (x, y, z, l, c) => {
    b.cyl(0.008, 0.008, l, au, x, y - l, z, G);
    b.geo(new T.SphereGeometry(0.17, 24, 12, 0, PI * 2, 0, PI / 2), c, { ...CL, x, y: y - l - 0.14, z });
    b.sph(0.07, '#ffe9bd', x, y - l - 0.14, z, GL);
  };

  /* shells: walls, floors, ceilings */
  const pap = { bedroom: { panel: 0.8 }, closet: { panel: 0.7 }, kitchen: { panel: 0.0 }, bath: { tile: 1.35 }, studio: {} };
  for (const k of ['bedroom', 'closet', 'kitchen', 'bath']) {
    const r = ROOMS[k],
      left = r.x < 0;
    plane(RW, RH, wallTex(RW, RH, W[k], tr, pap[k]), r.x, r.y + RH / 2, ZB);
    const sd = wallTex(2.8, RH, W[k], tr, pap[k]);
    plane(2.8, RH, sd, r.x + (left ? -RW / 2 : RW / 2), r.y + RH / 2, 0, 0, left ? PI / 2 : -PI / 2);
    plane(2.8, RH, sd, r.x + (left ? RW / 2 : -RW / 2), r.y + RH / 2, 0, 0, left ? -PI / 2 : PI / 2);
    const fl =
      k === 'kitchen' || k === 'bath'
        ? canvasTex(
            256,
            256,
            (x, s) => {
              const t = k === 'bath' ? st.tile2 : st.tile;
              x.fillStyle = t[0];
              x.fillRect(0, 0, s, s);
              PATTERNS.check(x, s, t[0], t[1]);
            },
            4.6,
            2.8,
          )
        : woodTex(k === 'closet' ? shade(st.floor, 0.18) : st.floor, 2.2, 1.4);
    plane(RW, 2.8, fl, r.x, r.y + 0.001, 0, -PI / 2, 0, { ro: 0.45 });
    plane(
      RW,
      2.8,
      canvasTex(8, 8, (x, s) => {
        x.fillStyle = shade(tr, -0.04);
        x.fillRect(0, 0, s, s);
      }),
      r.x,
      r.y + RH,
      0,
      PI / 2,
      0,
    );
    b.at(r.x, r.y, 0, () => {
      b.box(RW, 0.1, 0.05, tr, 0, 0, ZB + 0.02, { r: 0.01 });
      b.box(RW, 0.07, 0.1, tr, 0, RH - 0.07, ZB + 0.04, { r: 0.02 });
    });
  }
  {
    /* attic */
    const y = ROOMS.studio.y,
      sh = new T.Shape();
    sh.moveTo(-4.72, 0);
    sh.lineTo(4.72, 0);
    sh.lineTo(4.72, 0.74);
    sh.lineTo(0, 4.1);
    sh.lineTo(-4.72, 0.74);
    sh.closePath();
    const sg = new T.ShapeGeometry(sh),
      P = sg.attributes.position,
      U = sg.attributes.uv;
    for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / 9.44 + 0.5, P.getY(i) / 4.1);
    const tx = wallTex(9.44, 4.1, W.studio, tr, {}),
      q = new T.Mesh(sg, new T.MeshStandardMaterial({ map: tx, roughness: 0.95, envMapIntensity: 0.35 }));
    q.position.set(0, y, ZB);
    q.receiveShadow = true;
    g.add(q);
    own.push(tx);
    plane(9.44, 2.8, woodTex(shade(st.floor, -0.12), 4.4, 1.4), 0, y + 0.001, 0, -PI / 2, 0, { ro: 0.5 });
    b.at(0, y, 0, () => {
      const a = Math.atan2(3.36, 4.72),
        L = Math.hypot(3.36, 4.72);
      for (const s of [-1, 1]) {
        b.box(L, 0.05, 2.8, shade(W.studio[1], -0.06), s * 2.36, 2.42 - 0.025, 0, { r: 0, rz: -s * a });
        for (const z of [-1.3, -0.45, 0.4]) b.box(L, 0.13, 0.13, wd, s * 2.33, 2.28, z, { rz: -s * a });
        b.box(0.05, 0.74, 2.8, shade(W.studio[1], -0.05), s * 4.7, 0, 0, { r: 0 });
      }
      b.box(9.44, 0.1, 0.05, tr, 0, 0, ZB + 0.02, { r: 0.01 });
    });
  }

  room('bedroom', () => {
    windowAt(1.35, 0.95, 0.95, 1.0, { arch: 1, curtain: fb });
    b.box(1.5, 0.4, 0.55, tr, 1.35, 0, -1.08);
    b.box(1.44, 0.1, 0.5, f2, 1.35, 0.4, -1.06, { ...CL, r: 0.045 });
    b.box(0.34, 0.3, 0.12, fb, 0.84, 0.5, -1.18, { ...SA, r: 0.055, rx: -0.2 });
    b.box(0.3, 0.26, 0.12, tr, 1.86, 0.5, -1.18, { ...CL, r: 0.05, rx: -0.2, rz: 0.1 });
    /* bed */
    const by = 0.3;
    b.box(2.5, 0.12, 1.42, wd, -0.98, by - 0.1, -0.5);
    b.box(2.42, 0.24, 1.36, '#fffaf6', -0.98, by, -0.5, { ...CL, r: 0.09 });
    b.box(1.74, 0.1, 1.46, fb, -0.63, by + 0.2, -0.49, { ...SA, r: 0.045 });
    b.geo(drape(1.74, 0.34, 13, 0.025), fb, { ...CL, x: -0.63, y: by + 0.26, z: 0.235 });
    b.geo(drape(1.76, 0.09, 17, 0.02), tr, { ...CL, x: -0.63, y: by - 0.03, z: 0.25 });
    b.box(0.3, 0.05, 1.47, tr, -1.42, by + 0.285, -0.49, { ...CL, r: 0.02 });
    for (const z of [-0.86, -0.2]) b.box(0.46, 0.24, 0.58, '#fffaf6', -1.86, by + 0.2, z, { ...CL, r: 0.1, rz: 0.22 });
    b.box(0.16, 0.3, 0.34, f2, -1.56, by + 0.24, -0.82, { ...SA, r: 0.07, rz: 0.35 });
    for (const [x, h] of [
      [-2.22, 1.25],
      [0.28, 0.82],
    ]) {
      b.tube(
        [
          [x, 0, 0.2],
          [x, h * 0.7, 0.2],
          [x, h, -0.05],
          [x, h * 1.12, -0.5],
          [x, h, -0.95],
          [x, h * 0.7, -1.2],
          [x, 0, -1.2],
        ],
        0.03,
        au,
        G,
      );
      for (const z of [-0.15, -0.5, -0.85])
        b.tube(
          [
            [x, 0.3, z],
            [x, h * 0.95, z],
          ],
          0.014,
          au,
          G,
        );
      b.torus(0.13, 0.014, au, x, h * 0.72, -0.5, { ...G, ry: PI / 2 });
      for (const z of [0.2, -1.2]) b.sph(0.05, au, x, h * 0.74, z, G);
    }
    b.geo(
      new T.LatheGeometry(
        [
          [1.15, -2.25],
          [1.0, -1.6],
          [0.72, -0.8],
          [0.36, -0.25],
          [0.1, 0],
        ].map(p => new T.Vector2(...p)),
        40,
        PI * 0.62,
        PI * 0.95,
      ),
      '#ffffff',
      { mat: 'sheer', x: -1.5, y: 2.86, z: -0.55, sx: 1.05, sz: 0.78 },
    );
    b.torus(0.13, 0.02, au, -1.5, 2.84, -0.55, { ...G, rx: PI / 2 });
    b.bow(-1.5, 2.7, -0.36, 0.24, ink);
    /* nightstand, records, frames */
    b.box(0.46, 0.5, 0.42, tr, 0.66, 0.06, -1.12);
    b.box(0.4, 0.17, 0.02, shade(tr, -0.07), 0.66, 0.33, -0.9, { r: 0.008 });
    b.sph(0.02, au, 0.66, 0.41, -0.88, G);
    for (const [x, z] of [
      [0.48, -0.97],
      [0.84, -0.97],
      [0.48, -1.28],
      [0.84, -1.28],
    ])
      b.cyl(0.02, 0.014, 0.08, au, x, 0, z, G);
    lamp(0.62, 0.56, -1.14);
    candle(0.82, 0.57, -1.02, 0.1);
    rug(1.05, 0.55, 1.05, 0.6, shade(fb, 0.45), fb);
    b.box(0.5, 0.13, 0.4, wd, 2.0, 0, 0.55);
    b.cyl(0.16, 0.16, 0.012, ink, 1.95, 0.13, 0.55, SA);
    b.cyl(0.05, 0.05, 0.014, fb, 1.95, 0.131, 0.55);
    b.box(0.012, 0.012, 0.2, au, 2.17, 0.15, 0.55, { ...G, r: 0, ry: 0.5 });
    for (let i = 0; i < 6; i++)
      b.box(0.02, 0.3, 0.3, [f2, '#e9d7bd', st.leaf, ink, fb, '#8a6a9a'][i], 2.02 + i * 0.024, 0, 0.98, { r: 0.004, rz: -0.08 });
    frame(...FRAMES[0], shade(f2, 0.1), { face: '#f0cfc0' });
    frame(...FRAMES[1], '#f6e9dc', { rose: 1 });
    frame(...FRAMES[2], '#2f2b46', { moon: 1 });
    frame(...FRAMES[3], '#f3e2dc', { rose: 1 });
  });
  room('closet', () => {
    /* rail of clothes */
    for (const x of [-2.12, -0.28]) b.cyl(0.025, 0.025, 2.0, au, x, 0, -1.08, G);
    b.tube(
      [
        [-2.16, 1.98, -1.08],
        [-0.24, 1.98, -1.08],
      ],
      0.022,
      au,
      G,
    );
    b.box(2.05, 0.05, 0.5, tr, -1.2, 2.1, -1.1);
    b.box(2.05, 0.06, 0.5, tr, -1.2, 0.12, -1.1);
    const cs = [
      '#f6e3dd',
      '#17161a',
      '#c98d92',
      '#7c2d3d',
      '#e9dfcf',
      '#b7bbc8',
      '#2b2a30',
      '#dca5a4',
      '#8d9c7f',
      '#f4f0ea',
      '#5f3b52',
    ];
    cs.forEach((c, i) =>
      b.at(-2.0 + i * 0.165, 1.9, -1.08, () => {
        const L = [0.75, 1.1, 0.6, 1.2, 0.7, 0.95, 1.25, 0.8, 0.65, 1.3, 0.9][i];
        b.torus(0.03, 0.007, au, 0, 0.06, 0, { ...G, arc: PI * 1.4 });
        b.geo(
          foldGeo(
            [
              [0.19 + L * 0.05, -L],
              [0.17, -L * 0.5],
              [0.15, -0.16],
              [0.13, -0.06],
              [0.03, 0],
            ],
            9,
            0.08,
            [0, PI * 2],
            0.42,
          ),
          c,
          { ...CL, ry: 1.35 + (i % 3) * 0.07 },
        );
      }),
    );
    for (const [x, c, c2, s] of [
      [-1.95, fb, tr, 1],
      [-1.45, tr, ink, 0.85],
      [-0.62, f2, au, 0.95],
    ]) {
      b.cyl(0.21 * s, 0.2 * s, 0.2 * s, c, x, 2.15, -1.08, { seg: 32 });
      b.cyl(0.225 * s, 0.225 * s, 0.06 * s, c2, x, 2.15 + 0.19 * s, -1.08, { seg: 32 });
      b.bow(x, 2.17 + 0.28 * s, -0.98, 0.15, c2 === tr ? f2 : c2, { tails: false });
    }
    b.cyl(0.3, 0.3, 0.02, '#1d1b20', -1.02, 2.15, -1.05, { sx: 1, sz: 0.7 });
    b.sph(0.15, '#1d1b20', -1.02, 2.18, -1.05, { sy: 0.9 });
    b.torus(0.15, 0.02, fb, -1.02, 2.2, -1.05, { ...SA, rx: PI / 2 });
    [ink, fb, f2, '#e9dfcf', au].forEach((c, i) => {
      for (const s of [-1, 1]) {
        b.sph(0.05, c, -1.95 + i * 0.38 + s * 0.06, 0.22, -0.98, { ...SA, sz: 1.7, sy: 0.7 });
        b.cyl(0.012, 0.01, 0.07, c, -1.95 + i * 0.38 + s * 0.06, 0.18, -1.06);
      }
    });
    /* big mirror */
    b.at(
      0.45,
      0,
      -1.2,
      () => {
        const sh = (w, h) => {
          const s = new T.Shape();
          s.moveTo(-w, 0);
          s.lineTo(-w, h);
          s.absarc(0, h, w, PI, 0, true);
          s.lineTo(w, 0);
          s.closePath();
          return s;
        };
        b.geo(
          new T.ExtrudeGeometry(sh(0.44, 1.55), { depth: 0.06, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }),
          au,
          G,
        );
        b.geo(new T.ShapeGeometry(sh(0.36, 1.55)), '#dfe9f0', { mat: 'satin', z: 0.085 });
        for (const [x, y, l] of [
          [-0.12, 0.5, 1.0],
          [-0.02, 0.38, 1.05],
        ])
          b.box(0.035, l, 0.004, '#ffffff', x, y, 0.088, { r: 0, rz: -0.3, mat: 'glow' });
        b.bow(0, 2.02, 0.12, 0.3, ink);
      },
      0,
      1,
      -0.06,
    );
    /* vanity */
    b.box(1.25, 0.06, 0.5, tr, 1.58, 0.74, -1.08);
    b.geo(drape(1.24, 0.72, 11, 0.03), fb, { ...CL, x: 1.58, y: 0.74, z: -0.83 });
    b.geo(drape(1.28, 0.12, 15, 0.02), tr, { ...CL, x: 1.58, y: 0.75, z: -0.81 });
    b.torus(0.36, 0.035, au, 1.58, 1.36, -1.2, { ...G, sy: 1.12 });
    b.cyl(0.35, 0.35, 0.01, '#dfe9f0', 1.58, 1.355, -1.21, { mat: 'satin', rx: PI / 2, sz: 1.12 });
    for (let i = 0; i < 9; i++) {
      const a = -PI * 0.1 + (i / 8) * PI * 1.2;
      b.sph(0.035, '#fff2cf', 1.58 + Math.cos(a) * 0.47, 1.38 + Math.sin(a) * 0.52, -1.17, GL);
    }
    [
      [1.1, fb, 0.13],
      [1.2, '#cdb7e0', 0.09],
      [1.98, au, 0.12],
      [2.08, f2, 0.15],
    ].forEach(([x, c, h]) => {
      b.cyl(0.032, 0.038, h, c, x, 0.8, -1.02, SA);
      b.sph(0.022, au, x, 0.8 + h + 0.015, -1.02, G);
    });
    flowers(1.86, 0.8, -1.16, '#d9757f', 0.72);
    b.at(1.55, 0, -0.02, () => {
      b.cyl(0.22, 0.2, 0.09, f2, 0, 0.36, 0, { ...CL });
      b.geo(
        foldGeo(
          [
            [0.24, 0.1],
            [0.23, 0.38],
          ],
          14,
          0.05,
          [0, PI * 2],
          1,
        ),
        f2,
        CL,
      );
      b.cyl(0.17, 0.2, 0.06, wd, 0, 0.04, 0);
    });
    /* leg stand showing the collage tights, chandelier, rug */
    rug(0.35, 0.45, 1.25, 0.62, shade(tr, -0.03), ink);
    b.cyl(0.2, 0.22, 0.05, au, -1.95, 0, 0.55, G);
    b.at(0, RH, 0.1, () => {
      b.cyl(0.01, 0.01, 0.35, au, 0, -0.35, 0, G);
      b.torus(0.3, 0.02, au, 0, -0.45, 0, { ...G, rx: PI / 2 });
      b.sph(0.07, au, 0, -0.4, 0, G);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * PI * 2;
        b.cyl(0.02, 0.02, 0.09, '#fff6ea', Math.cos(a) * 0.3, -0.44, Math.sin(a) * 0.3);
        b.sph(0.03, '#ffe3a6', Math.cos(a) * 0.3, -0.32, Math.sin(a) * 0.3, { ...GL, sy: 1.5 });
        b.sph(0.022, '#ffffff', Math.cos(a) * 0.3, -0.53, Math.sin(a) * 0.3, { ...SA, sy: 1.8 });
      }
    });
  });
  {
    const q = new T.Group();
    q.position.set(ROOMS.closet.x - 1.95, ROOMS.closet.y + 0.05, 0.55);
    const m = new T.MeshStandardMaterial({ map: clothTex('collage', '#efdccb', '#fff', 1, 1.4), roughness: 0.6 });
    for (const s of [-1, 1]) {
      const a = new T.Mesh(limbGeo(0.1, 0.075, 0.5), m),
        c = new T.Mesh(limbGeo(0.075, 0.045, 0.46), m),
        f = new T.Mesh(new T.SphereGeometry(0.06, 16, 12), m);
      a.position.set(s * 0.1, 1.02, 0);
      a.rotation.z = -s * 0.03;
      c.position.set(s * 0.115, 0.52, 0);
      f.position.set(s * 0.115, 0.05, 0.05);
      f.scale.set(0.8, 0.6, 1.7);
      for (const u of [a, c, f]) {
        u.castShadow = true;
        q.add(u);
      }
    }
    q.rotation.y = 0.35;
    g.add(q);
  }
  room('kitchen', () => {
    /* back cabinets, range, fridge */
    const cab = shade(tr, -0.02);
    b.box(2.55, 0.8, 0.58, cab, -0.35, 0.06, -1.1);
    b.box(2.5, 0.07, 0.5, ink, -0.35, 0, -1.1, { r: 0 });
    b.box(2.62, 0.06, 0.66, '#fbf7f5', -0.35, 0.86, -1.08, SA);
    for (const x of [-1.42, 0.2, 0.68]) {
      b.box(0.4, 0.6, 0.02, shade(tr, 0.1), x, 0.16, -0.81, { r: 0.012 });
      b.box(0.28, 0.46, 0.02, cab, x, 0.23, -0.8, { r: 0.012 });
      b.sph(0.018, au, x + 0.13, 0.5, -0.78, G);
    }
    b.at(-0.62, 0.04, -1.06, () => {
      b.box(0.98, 0.86, 0.66, fb, 0, 0, 0, { ...SA, r: 0.05 });
      b.box(0.7, 0.38, 0.02, ink, 0, 0.2, 0.335, { ...SA, r: 0.03 });
      b.box(0.6, 0.28, 0.02, '#4a2c24', 0, 0.25, 0.342, { r: 0.02 });
      b.box(0.66, 0.03, 0.05, au, 0, 0.62, 0.36, G);
      for (let i = 0; i < 5; i++) b.cyl(0.03, 0.03, 0.03, au, -0.3 + i * 0.15, 0.72, 0.345, { ...G, rx: PI / 2, y: 0 });
      b.box(0.98, 0.03, 0.64, ink, 0, 0.86, 0, { r: 0.01 });
      for (const x of [-0.24, 0.24]) b.torus(0.12, 0.012, '#4b4549', x, 0.9, 0.05, { rx: PI / 2 });
    });
    b.at(-0.84, 0.93, -1.02, () => {
      b.sph(0.14, '#c77b4a', 0, 0.1, 0, { ...G, sy: 0.85 });
      b.cyl(0.05, 0.06, 0.03, '#c77b4a', 0, 0.2, 0, G);
      b.tube(
        [
          [0.11, 0.1, 0],
          [0.2, 0.16, 0],
          [0.24, 0.22, 0],
        ],
        0.022,
        '#c77b4a',
        G,
      );
      b.tube(
        [
          [-0.1, 0.18, 0],
          [-0.08, 0.32, 0],
          [0.08, 0.32, 0],
          [0.1, 0.18, 0],
        ],
        0.012,
        ink,
      );
    });
    b.cyl(0.14, 0.13, 0.13, f2, -0.38, 0.93, -1.0, SA);
    b.torus(0.14, 0.012, f2, -0.38, 1.06, -1.0, { ...SA, rx: PI / 2 });
    b.geo(new T.CylinderGeometry(0.2, 0.52, 0.5, 4, 1), fb, { ...SA, x: -0.62, y: 2.1, z: -1.08, ry: PI / 4, sz: 0.8 });
    b.box(0.36, 0.66, 0.34, fb, -0.62, 2.33, -1.14, SA);
    b.box(0.8, 0.05, 0.62, au, -0.62, 1.83, -1.08, G);
    b.at(-1.96, 0.05, -1.06, () => {
      b.box(0.66, 1.85, 0.62, tr, 0, 0, 0, { ...SA, r: 0.1 });
      b.box(0.6, 0.015, 0.01, shade(tr, -0.25), 0, 1.22, 0.312, { r: 0 });
      b.box(0.03, 0.3, 0.04, au, 0.22, 1.34, 0.33, G);
      b.box(0.03, 0.4, 0.04, au, 0.22, 0.72, 0.33, G);
      b.box(0.1, 0.1, 0.01, f2, -0.12, 1.55, 0.315, { r: 0 });
      b.box(0.09, 0.12, 0.01, '#f3dfa6', 0.02, 1.48, 0.316, { r: 0, rz: 0.1 });
      b.box(0.08, 0.08, 0.01, st.leaf, -0.17, 0.95, 0.316, { r: 0 });
    });
    for (const y of [1.45, 1.88]) b.box(0.9, 0.04, 0.24, wd, 0.5, y, -1.26);
    for (let i = 0; i < 4; i++) {
      b.cyl(0.085, 0.085, 0.012, i % 2 ? '#fff' : fb, 0.17 + i * 0.2, 1.58, -1.32, { ...SA, rx: PI / 2 - 0.12, y: 0 });
      b.cyl(0.04, 0.032, 0.07, i % 2 ? fb : '#fff', 0.17 + i * 0.2, 1.92, -1.24, SA);
    }
    /* island */
    b.box(1.55, 0.74, 0.5, shade(st.leaf, 0.1), -0.85, 0.05, 0.62);
    for (const x of [-1.33, -0.85, -0.37]) b.box(0.4, 0.52, 0.02, shade(st.leaf, 0.28), x, 0.16, 0.875, { r: 0.015 });
    b.box(1.68, 0.06, 0.6, '#fbf7f5', -0.85, 0.79, 0.62, SA);
    b.lathe(
      [
        [0.001, 0],
        [0.06, 0],
        [0.13, 0.07],
        [0.15, 0.11],
        [0.14, 0.11],
        [0.05, 0.02],
      ],
      '#fff',
      -0.52,
      0.85,
      0.58,
      SA,
    );
    for (const [x, z] of [
      [-0.56, 0.56],
      [-0.48, 0.6],
      [-0.52, 0.52],
    ])
      b.sph(0.045, '#d9574f', x, 0.95, z, SA);
    b.box(0.34, 0.025, 0.22, '#c69468', -1.05, 0.85, 0.62);
    b.sph(0.09, '#d79a58', -1.05, 0.92, 0.62, { sx: 1.5, sy: 0.7 });
    flowers(-1.45, 0.85, 0.6, '#e48b96', 0.95, 9);
    pendant(-1.25, RH, 0.45, 0.85, f2);
    pendant(-0.45, RH, 0.45, 0.85, f2);
    /* café corner */
    windowAt(1.52, 1.02, 0.92, 1.25, { curtain: shade(st.leaf, 0.35), bars: [0.35, 0.68] });
    b.cyl(0.44, 0.44, 0.035, '#fbf7f5', 1.0, 0.7, 0.45, { ...SA, seg: 36 });
    b.torus(0.44, 0.015, au, 1.0, 0.717, 0.45, { ...G, rx: PI / 2 });
    b.cyl(0.03, 0.03, 0.68, ink, 1.0, 0.02, 0.45);
    b.cyl(0.06, 0.24, 0.05, ink, 1.0, 0, 0.45);
    chair(1.52, -0.15, -0.3, wd, fb);
    chair(0.45, 0.78, 2.2, wd, fb);
    b.cyl(0.09, 0.07, 0.015, '#fff', 1.2, 0.735, 0.5, SA);
    b.cyl(0.045, 0.035, 0.07, '#fff', 1.2, 0.745, 0.5, SA);
    b.cyl(0.04, 0.04, 0.004, '#6b3f2c', 1.2, 0.81, 0.5);
    b.at(0.9, 0.735, 0.5, () => {
      b.cyl(0.12, 0.1, 0.015, '#fff', 0, 0, 0, SA);
      b.torus(0.055, 0.03, '#d59a52', 0, 0.035, 0, { rx: PI / 2, arc: PI * 1.3 });
    });
    candle(0.98, 0.735, 0.25, 0.12);
    flowers(2.1, 0, 0.85, '#f0c3c6', 2.1, 10);
  });
  room('bath', () => {
    /* claw-foot tub */
    b.at(-0.62, 0.12, 0.12, () => {
      const o = { ...SA, sx: 1.42, sz: 0.8, seg: 48 };
      b.lathe(
        [
          [0.001, 0],
          [0.34, 0],
          [0.5, 0.12],
          [0.58, 0.32],
          [0.63, 0.5],
          [0.69, 0.53],
          [0.69, 0.56],
          [0.6, 0.55],
          [0.55, 0.42],
          [0.48, 0.2],
          [0.3, 0.1],
          [0.001, 0.09],
        ],
        '#fffdfb',
        0,
        0,
        0,
        o,
      );
      b.torus(0.67, 0.022, au, 0, 0.55, 0, { ...G, rx: PI / 2, sx: 1.42, sy: 0.8, seg2: 60 });
      b.cyl(0.57, 0.5, 0.02, '#d9ecf4', 0, 0.41, 0, { ...SA, sx: 1.42, sz: 0.8, seg: 40 });
      for (const [x, z] of [
        [-0.6, 0.3],
        [0.6, 0.3],
        [-0.6, -0.3],
        [0.6, -0.3],
      ]) {
        b.sph(0.075, au, x, 0.0, z, { ...G, sy: 1.1 });
        b.sph(0.045, au, x * 1.08, -0.08, z * 1.1, G);
      }
      const r = rng(5);
      for (let i = 0; i < 80; i++) {
        const a = r() * PI * 2,
          q = Math.sqrt(r());
        b.sph(
          0.045 + r() * 0.065,
          i % 6 ? '#ffffff' : '#ffe6ee',
          Math.cos(a) * q * 0.72,
          0.44 + r() * 0.07,
          Math.sin(a) * q * 0.4,
          { ...SA, seg: 10, seg2: 8 },
        );
      }
      b.tube(
        [
          [0.98, -0.1, -0.1],
          [0.98, 0.85, -0.1],
          [0.9, 0.98, -0.08],
          [0.76, 0.95, -0.05],
          [0.74, 0.86, -0.05],
        ],
        0.022,
        au,
        G,
      );
      for (const z of [-0.2, 0.0]) b.cyl(0.03, 0.03, 0.05, '#fff', 0.98, 0.62, z, SA);
    });
    b.torus(0.95, 0.018, au, -0.62, 2.72, 0.05, { ...G, rx: PI / 2, sx: 1.1, sy: 0.8 });
    for (const s of [-1, 1])
      b.geo(drape(0.5, 2.45, 5, 0.05, { tie: s * 0.5 }), '#ffffff', { mat: 'sheer', x: -0.62 + s * 1.0, y: 2.7, z: -0.15 });
    for (const s of [-1, 1]) b.box(0.01, 0.3, 0.01, au, -0.62 + s * 0.9, 2.72, 0.05, G);
    /* round window, sink, mirror */
    b.at(-0.62, 1.98, ZB + 0.03, () => {
      b.geo(new T.CircleGeometry(0.48, 40), '#fff', { mat: 'sky' });
      b.torus(0.5, 0.05, tr, 0, 0, 0.02);
      for (let i = 0; i < 4; i++) b.box(0.02, 0.96, 0.03, tr, 0, -0.48, 0.02, { r: 0, rz: (i * PI) / 4 });
      b.torus(0.2, 0.015, tr, 0, 0, 0.03);
    });
    b.at(1.42, 0, -1.08, () => {
      b.lathe(
        [
          [0.001, 0],
          [0.2, 0],
          [0.18, 0.05],
          [0.09, 0.12],
          [0.08, 0.6],
          [0.12, 0.7],
        ],
        '#fffdfb',
        0,
        0,
        0,
        SA,
      );
      b.lathe(
        [
          [0.1, 0.68],
          [0.3, 0.76],
          [0.36, 0.86],
          [0.34, 0.88],
          [0.22, 0.8],
          [0.001, 0.78],
        ],
        '#fffdfb',
        0,
        0,
        0,
        { ...SA, sx: 1.15 },
      );
      b.tube(
        [
          [0, 0.84, -0.2],
          [0, 1.04, -0.2],
          [0, 1.08, -0.08],
          [0, 1.0, -0.03],
        ],
        0.018,
        au,
        G,
      );
      for (const s of [-1, 1]) b.sph(0.03, au, s * 0.12, 0.9, -0.18, G);
    });
    b.torus(0.36, 0.04, au, 1.42, 1.72, ZB + 0.05, { ...G, sy: 1.25 });
    b.cyl(0.35, 0.35, 0.01, '#e3ecf2', 1.42, 1.715, ZB + 0.04, { ...SA, rx: PI / 2, sz: 1.25 });
    b.box(0.03, 0.5, 0.004, '#fff', 1.32, 1.5, ZB + 0.06, { mat: 'glow', r: 0, rz: -0.35 });
    for (const s of [-1, 1]) {
      b.cyl(0.01, 0.01, 0.12, au, 1.42 + s * 0.56, 1.72, ZB + 0.08, G);
      b.sph(0.07, '#ffe9c4', 1.42 + s * 0.56, 1.9, ZB + 0.1, GL);
    }
    /* stool with candles, towel ladder, plant, mat */
    b.cyl(0.2, 0.2, 0.04, wd, 0.92, 0.42, 0.72);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * PI * 2;
      b.cyl(0.016, 0.014, 0.42, wd, 0.92 + Math.cos(a) * 0.14, 0, 0.72 + Math.sin(a) * 0.14);
    }
    candle(0.85, 0.46, 0.74, 0.17);
    candle(0.96, 0.46, 0.66, 0.11);
    candle(1.0, 0.46, 0.8, 0.08);
    b.box(0.12, 0.05, 0.08, fb, 0.86, 0.46, 0.86, { r: 0.02 });
    for (const x of [1.98, 2.2]) b.cyl(0.016, 0.016, 1.6, au, x, 0, -0.9, { ...G, rx: -0.14 });
    for (const [y, c] of [
      [0.55, f2],
      [0.95, tr],
      [1.35, fb],
    ]) {
      b.cyl(0.012, 0.012, 0.26, au, 2.09, y, -0.98 - y * 0.1, { ...G, rz: PI / 2 });
      b.box(0.2, 0.34, 0.05, c, 2.09, y - 0.2, -0.96 - y * 0.1, { ...CL, r: 0.022 });
    }
    b.at(-2.0, 0, -0.95, () => {
      b.cyl(0.2, 0.15, 0.3, tr, 0, 0, 0, SA);
      b.torus(0.2, 0.015, au, 0, 0.29, 0, { ...G, rx: PI / 2 });
      const r = rng(9);
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4,
          h = 0.5 + r() * 0.7,
          q = 0.18 + r() * 0.28;
        b.tube(
          [
            [0, 0.28, 0],
            [Math.cos(a) * q * 0.4, 0.28 + h * 0.7, Math.sin(a) * q * 0.4],
            [Math.cos(a) * q, 0.28 + h, Math.sin(a) * q],
          ],
          0.009,
          st.leaf,
        );
        b.sph(0.12, mix(st.leaf, '#e5f0d5', r() * 0.3), Math.cos(a) * q, 0.28 + h, Math.sin(a) * q, {
          sx: 1,
          sy: 0.28,
          sz: 0.62,
          rz: Math.cos(a) * -0.5,
          rx: Math.sin(a) * 0.5,
          ry: -a,
        });
      }
    });
    rug(0.55, 0.85, 0.62, 0.34, '#fffaf8', fb);
    frame(0.45, 1.72, 0.36, 0.46, '#f6e9dc', { rose: 1 });
    frame(0.45, 1.35, 0.28, 0.28, shade(f2, 0.1), { face: '#f0cfc0' });
  });
  room('studio', () => {
    /* desk with laptop */
    b.box(2.0, 0.06, 0.68, wd, -1.9, 0.7, 0.28);
    for (const [x, z] of [
      [-2.82, 0.02],
      [-0.98, 0.02],
      [-2.82, 0.54],
      [-0.98, 0.54],
    ])
      b.cyl(0.03, 0.018, 0.7, wd, x, 0, z);
    b.box(0.5, 0.22, 0.5, shade(wd, 0.1), -1.28, 0.47, 0.26);
    b.sph(0.018, au, -1.28, 0.58, 0.52, G);
    b.at(-1.95, 0.76, 0.2, () => {
      b.box(0.5, 0.018, 0.34, '#cfd2da', 0, 0, 0, { ...SA, r: 0.008 });
      b.box(0.5, 0.33, 0.016, '#cfd2da', 0, 0.0, 0.17, { ...SA, r: 0.008, rx: 0.26 });
      b.sph(0.03, fb, 0, 0.16, 0.225, { sz: 0.15 });
      b.sph(0.016, '#fff', 0, 0.16, 0.231, { sz: 0.2 });
      b.sph(0.009, ink, 0, 0.16, 0.234, { sz: 0.2 });
    });
    for (const s of [-1, 1]) {
      b.box(0.2, 0.34, 0.2, fb, -1.95 + s * 0.68, 0.76, 0.22, { ...SA, r: 0.03 });
      b.cyl(0.065, 0.065, 0.02, ink, -1.95 + s * 0.68, 0.88, 0.33, { rx: PI / 2, y: 0 });
      b.cyl(0.03, 0.03, 0.02, ink, -1.95 + s * 0.68, 1.02, 0.33, { rx: PI / 2, y: 0 });
    }
    b.cyl(0.04, 0.033, 0.08, '#fff', -2.36, 0.76, 0.42, SA);
    lamp(-1.62, 0.76, 0.05, f2, 0.8);
    chair(-1.95, -0.45, 0.14, wd, f2);
    /* keyboards */
    for (const s of [-1, 1])
      b.tube(
        [
          [1.75 + s * 0.5, 0, -0.1 + 0.24],
          [1.75 - s * 0.5, 0.78, -0.1 + 0.24],
        ],
        0.02,
        ink,
      );
    for (const s of [-1, 1])
      b.tube(
        [
          [1.75 + s * 0.5, 0, 0.02],
          [1.75 - s * 0.5, 0.78, 0.02],
        ],
        0.02,
        ink,
      );
    b.box(1.5, 0.1, 0.36, ink, 1.75, 0.78, 0.12, { ...SA, r: 0.02 });
    b.box(1.36, 0.02, 0.17, '#fffdf8', 1.75, 0.875, 0.04, { r: 0 });
    for (let i = 0; i < 20; i++)
      if (![2, 6].includes(i % 7)) b.box(0.03, 0.02, 0.1, ink, 1.12 + i * 0.066, 0.892, 0.08, { r: 0 });
    for (let i = 0; i < 9; i++) b.cyl(0.02, 0.022, 0.025, i % 3 ? au : fb, 1.2 + i * 0.135, 0.88, 0.24, G);
    b.box(0.72, 0.09, 0.28, fb, 1.95, 1.0, 0.18, { ...SA, r: 0.02, rx: 0.18 });
    for (let i = 0; i < 5; i++) b.cyl(0.015, 0.015, 0.09, ink, 1.7 + i * 0.125, 0.9, 0.16);
    for (let i = 0; i < 16; i++)
      b.box(
        0.03,
        0.012,
        0.03,
        ['#fff', '#ffe39a', '#f58aa0', '#9fe0d3'][i % 4],
        1.68 + (i % 8) * 0.075,
        1.088 + (i < 8 ? 0.009 : -0.005),
        0.13 + (i < 8 ? 0 : 0.08),
        { mat: 'glow', r: 0, rx: 0.18 },
      );
    /* guitars on stands, stool, dress form with camera */
    const gtr = (x, z, c, ry, el) =>
      b.at(
        x,
        0.1,
        z,
        () => {
          b.sph(0.24, c, 0, 0.2, 0, { ...SA, sz: 0.24, sx: el ? 1.05 : 1 });
          b.sph(0.18, c, 0, 0.48, 0, { ...SA, sz: 0.28 });
          if (el) {
            b.sph(0.07, c, -0.15, 0.6, 0, { ...SA, sz: 0.5, sy: 1.6 });
            b.box(0.2, 0.03, 0.02, '#fff', 0, 0.34, 0.055, { r: 0.006 });
            b.box(0.2, 0.03, 0.02, '#fff', 0, 0.2, 0.06, { r: 0.006 });
          } else b.cyl(0.065, 0.065, 0.01, '#2a140d', 0, 0.4, 0.065, { rx: PI / 2, y: 0 });
          b.box(0.055, 0.78, 0.03, '#4b271a', 0, 0.5, 0.05, { r: 0.008 });
          b.box(0.1, 0.16, 0.03, '#2a140d', 0, 1.27, 0.05, { r: 0.012 });
          b.tube(
            [
              [-0.16, -0.1, 0.12],
              [0, 0.05, -0.05],
              [0.16, -0.1, 0.12],
            ],
            0.014,
            ink,
          );
        },
        ry,
        1,
        -0.1,
      );
    gtr(-3.35, -0.85, '#a9592f', 0.25);
    gtr(-2.85, -1.05, '#e7a3ac', 0.1, 1);
    b.cyl(0.19, 0.19, 0.05, f2, -0.35, 0.42, -0.12, CL);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * PI * 2 + 0.6;
      b.tube(
        [
          [-0.35 + Math.cos(a) * 0.1, 0.42, -0.12 + Math.sin(a) * 0.1],
          [-0.35 + Math.cos(a) * 0.2, 0, -0.12 + Math.sin(a) * 0.2],
        ],
        0.014,
        wd,
      );
    }
    b.at(3.05, 0, -0.85, () => {
      b.lathe(
        [
          [0.001, 0.72],
          [0.17, 0.74],
          [0.19, 0.84],
          [0.13, 1.02],
          [0.17, 1.2],
          [0.15, 1.32],
          [0.055, 1.4],
          [0.05, 1.46],
          [0.001, 1.47],
        ],
        '#eadccb',
        0,
        0,
        0,
        { sz: 0.75 },
      );
      b.cyl(0.02, 0.02, 0.72, wd, 0, 0, 0);
      b.cyl(0.06, 0.2, 0.05, wd, 0, 0, 0);
      b.sph(0.03, wd, 0, 1.5, 0);
      b.geo(
        foldGeo(
          [
            [0.3, 0.42],
            [0.2, 0.7],
            [0.14, 0.98],
          ],
          12,
          0.1,
          [0, PI * 2],
          0.8,
        ),
        fb,
        CL,
      );
    });
    b.at(
      3.95,
      0,
      -0.55,
      () => {
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * PI * 2 + 0.5;
          b.tube(
            [
              [0, 0.62, 0],
              [Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22],
            ],
            0.012,
            ink,
          );
        }
        b.box(0.24, 0.17, 0.14, ink, 0, 0.62, 0);
        b.cyl(0.045, 0.05, 0.11, '#55494c', -0.16, 0.7, 0, { rz: PI / 2, y: 0 });
        for (const s of [0, 1]) b.cyl(0.07, 0.07, 0.03, '#3a3338', -0.05 + s * 0.13, 0.86, 0, { rx: PI / 2, y: 0 });
      },
      0.5,
    );
    /* collage corner on the floor, cushions, lights */
    const r = rng(21);
    for (let i = 0; i < 15; i++)
      b.box(
        0.1 + r() * 0.14,
        0.004,
        0.08 + r() * 0.12,
        ['#fffaf0', fb, f2, '#e9d7bd', st.leaf, '#d8dbe4'][i % 6],
        2.45 + r() * 1.5,
        0.004 + i * 0.0012,
        0.7 + r() * 0.55,
        { r: 0, ry: r() * 3 },
      );
    b.sph(0.26, f2, 3.9, 0.12, 0.75, { ...CL, sy: 0.5 });
    b.sph(0.22, fb, 3.72, 0.12, 0.3, { ...CL, sy: 0.52 });
    for (const s of [-1, 1]) {
      const pts = [];
      for (let i = 0; i <= 12; i++) {
        const k = i / 12;
        pts.push([s * lerp(4.3, 0.15, k), lerp(1.0, 3.7, k) - 0.16 - Math.sin(k * PI * 4) ** 2 * 0.1, 1.15]);
      }
      b.tube(pts, 0.006, ink, { n: 40 });
      for (const p of pts) b.sph(0.035, '#ffe0a0', p[0], p[1] - 0.04, p[2], GL);
    }
    for (const x of [-3.45, 3.45])
      b.at(x, 1.1, ZB + 0.03, () => {
        b.geo(new T.CircleGeometry(0.27, 32), '#fff', { mat: 'sky' });
        b.torus(0.28, 0.035, tr, 0, 0, 0.02);
        b.box(0.02, 0.54, 0.03, tr, 0, -0.27, 0.02, { r: 0 });
        b.box(0.54, 0.02, 0.03, tr, 0, -0.01, 0.02, { r: 0 });
      });
    b.at(
      0.95,
      0,
      0.98,
      () => {
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * PI * 2;
          b.tube(
            [
              [0, 0.44, 0],
              [Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17],
            ],
            0.011,
            ink,
          );
        }
        b.box(0.3, 0.12, 0.24, '#f5f2f4', 0, 0.44, 0, { ...SA, r: 0.03 });
        b.cyl(0.04, 0.04, 0.05, ink, -0.05, 0.5, -0.14, { rx: PI / 2, y: 0 });
        b.sph(0.03, '#dff2ff', -0.05, 0.5, -0.165, GL);
      },
      0.55,
    );
    rug(-0.1, 0.42, 1.0, 0.55, fb, f2);
    b.box(3.0, 0.07, 0.07, ink, 0, 3.02, ZB + 0.08);
  });
  /* projection wall: a small live picture */
  const sc = document.createElement('canvas');
  sc.width = 288;
  sc.height = 192;
  const st2 = new T.CanvasTexture(sc);
  st2.colorSpace = T.SRGBColorSpace;
  const screen = new T.Mesh(new T.PlaneGeometry(2.9, 1.94), new T.MeshBasicMaterial({ map: st2 }));
  screen.position.set(0, ROOMS.studio.y + 2.02, ZB + 0.05);
  g.add(screen);

  /* outside: frame, roof, chimney, garden stand */
  const H2 = ROOMS.studio.y;
  for (const s of [-1, 1]) {
    b.box(0.2, H2 + 0.76, 2.95, st.facade, s * 4.82, 0, 0);
    b.box(0.3, H2 + 0.76, 0.12, tr, s * 4.82, 0, 1.44);
    for (const y of [0.5, 1.5, 2.5, 3.9, 4.9, 5.9]) b.sph(0.05, au, s * 4.82, y, 1.51, { ...G, sz: 0.5 });
  }
  b.box(0.14, H2, 2.8, tr, 0, 0, 0);
  b.box(0.2, H2, 0.1, tr, 0, 0, 1.43);
  for (const y of [RH, H2 - 0.16]) {
    b.box(9.7, 0.16, 2.84, st.facade, 0, y, 0, { r: 0.01 });
    b.box(9.86, 0.22, 0.14, tr, 0, y - 0.03, 1.45);
    b.box(9.86, 0.03, 0.02, au, 0, y + 0.065, 1.525, { ...G, r: 0 });
  }
  b.box(9.9, 0.16, 3.0, tr, 0, -0.16, 0);
  b.box(9.6, H2 + 0.6, 0.1, st.facade, 0, 0, ZB - 0.1);
  {
    const a = Math.atan2(3.7, 5.3),
      L = Math.hypot(3.7, 5.3) + 0.12;
    for (const s of [-1, 1]) {
      const o = { rz: -s * a };
      b.box(L, 0.2, 3.35, st.roof, s * 2.66, H2 + 2.42, 0.05, o);
      b.box(L + 0.04, 0.3, 0.1, tr, s * 2.66, H2 + 2.36, 1.76, o);
      for (let i = 0; i < 17; i++) {
        const k = (i + 0.5) / 17,
          x = s * lerp(5.25, 0.1, k),
          y = H2 + lerp(0.62, 4.18, k);
        b.cyl(0.15, 0.15, 0.07, tr, x, y, 1.76, { rx: PI / 2, y: y - 0.1 });
        b.sph(0.035, au, x, y - 0.1, 1.81, { ...G, sz: 0.5 });
      }
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 13; i++)
          b.at(
            s * lerp(5.1, 0.2, (i + 0.5 * (j % 2)) / 13),
            H2 + lerp(0.82, 4.42, (i + 0.5 * (j % 2)) / 13) - 0.0,
            1.35 - j * 0.8,
            () => b.cyl(0.28, 0.28, 0.05, shade(st.roof, (i + j) % 3 ? 0.06 : -0.12), 0, 0, 0, { seg: 14 }),
            0,
            1,
            0,
            -s * a,
          );
    }
    b.sph(0.17, au, 0, H2 + 4.55, 1.5, G);
    b.cyl(0.02, 0.02, 0.5, au, 0, H2 + 4.6, 1.5, G);
    b.bow(0, H2 + 5.08, 1.52, 0.46, ink);
  }
  b.box(0.7, 1.5, 0.6, shade(st.facade, -0.12), 2.95, H2 + 2.2, -0.5);
  b.box(0.82, 0.14, 0.72, tr, 2.95, H2 + 3.66, -0.5);
  for (const x of [2.8, 3.1]) b.cyl(0.09, 0.11, 0.24, f2, x, H2 + 3.8, -0.5);
  b.box(13.4, 0.34, 5.2, tr, 0, -0.52, 0.1, { r: 0.14 });
  b.box(13.9, 0.3, 5.7, fb, 0, -0.82, 0.1, { r: 0.13 });
  b.box(13.62, 0.03, 0.03, au, 0, -0.5, 2.72, { ...G, r: 0 });
  b.box(13.0, 0.05, 4.8, mix(st.leaf, '#cfe0b0', 0.25), 0, -0.2, 0.1, { r: 0.02 });
  for (const s of [-1, 1]) {
    b.at(s * 5.75, -0.16, 1.1, () => {
      b.cyl(0.24, 0.18, 0.36, tr, 0, 0, 0, SA);
      b.cyl(0.03, 0.03, 0.5, wd, 0, 0.3, 0);
      const r = rng(s + 5);
      for (const [y, q] of [
        [0.95, 0.4],
        [1.62, 0.29],
      ]) {
        b.sph(q, st.leaf, 0, y, 0);
        for (let i = 0; i < 16; i++) {
          const a = r() * PI * 2,
            e = r() * 2.4 - 1.2;
          b.sph(0.05, i % 2 ? fb : '#fff3f3', Math.cos(a) * Math.cos(e) * q, y + Math.sin(e) * q, Math.sin(a) * Math.cos(e) * q, {
            seg: 8,
            seg2: 6,
          });
        }
      }
      b.cyl(0.025, 0.025, 0.5, wd, 0, 1.15, 0);
      b.bow(0, 0.24, 0.25, 0.24, ink);
    });
    for (let i = 0; i < 9; i++) {
      const r = rng(i * 7 + s * 3 + 40),
        x = s * (1.0 + i * 0.5),
        z = 1.92 + r() * 0.25;
      b.sph(0.2 + r() * 0.09, mix(st.leaf, '#d8e6bf', r() * 0.3), x, -0.08, z, { sy: 0.8, seg: 12, seg2: 10 });
      for (let k = 0; k < 4; k++)
        b.sph(0.055, k % 2 ? fb : shade(f2, 0.25), x + r() * 0.36 - 0.18, 0.03 + r() * 0.1, z + 0.1 + r() * 0.12, {
          seg: 8,
          seg2: 6,
        });
    }
  }
  for (let i = 0; i < 4; i++)
    b.cyl(0.3, 0.3, 0.04, shade(tr, -0.08), (i % 2) * 0.16 - 0.08, -0.16, 1.6 + i * 0.28, { sz: 0.5, seg: 18 });

  const solid = b.finish(M);
  g.add(solid);
  const plate = plane(
    2.5,
    0.44,
    canvasTex(1000, 176, (x, w, h) => {
      x.fillStyle = au;
      x.fillRect(0, 0, w, h);
      x.fillStyle = '#fff8ee';
      x.fillRect(9, 9, w - 18, h - 18);
      x.strokeStyle = au;
      x.lineWidth = 3;
      x.strokeRect(20, 20, w - 40, h - 40);
      x.fillStyle = '#3a1f27';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = '600 84px Galmuri11, "Apple SD Gothic Neo", sans-serif';
      x.fillText('AI Heather', w / 2, h / 2 + 6);
    }),
    0,
    -0.36,
    2.73,
  );
  plate.material.roughness = 0.5;
  /* blanket that appears when she sleeps */
  const bl = new T.Mesh(
    new T.CapsuleGeometry(0.3, 1.0, 8, 20),
    new T.MeshStandardMaterial({ map: clothTex('satin', fb, fb, 3, 1), roughness: 0.4 }),
  );
  bl.rotation.z = PI / 2;
  bl.scale.set(1.36, 1.1, 1.46);
  bl.position.set(ROOMS.bedroom.x - 0.66, ROOMS.bedroom.y + 0.92, -0.36);
  bl.castShadow = bl.receiveShadow = true;
  bl.visible = false;
  g.add(bl);
  let hung = [];
  return {
    group: g,
    mats: M,
    blanket: bl,
    screen: { ctx: sc.getContext('2d'), tex: st2 },
    /* pictures go over the painted ones, newest first */
    hang(pictures) {
      for (const q of hung) {
        g.remove(q);
        q.geometry.dispose();
        q.material.map.dispose();
        q.material.dispose();
      }
      hung = pictures.slice(0, FRAMES.length).map((img, i) => {
        const [x, y, w, h] = FRAMES[i],
          W = w - 0.07,
          H = h - 0.07;
        const t = canvasTex(320, Math.round((320 * H) / W), (c, cw, ch) => {
          const k = Math.max(cw / img.width, ch / img.height);
          c.drawImage(img, (cw - img.width * k) / 2, (ch - img.height * k) / 2, img.width * k, img.height * k);
        });
        const q = new T.Mesh(
          new T.PlaneGeometry(W, H),
          new T.MeshStandardMaterial({ map: t, roughness: 0.6, envMapIntensity: 0.4 }),
        );
        q.position.set(ROOMS.bedroom.x + x, ROOMS.bedroom.y + y + h / 2, ZB + 0.088);
        q.receiveShadow = true;
        g.add(q);
        return q;
      });
    },
    dispose() {
      this.hang([]);
      g.traverse(o => {
        if (o.isMesh) {
          o.geometry.dispose();
        }
      });
      own.forEach(t => t.dispose());
      Object.values(M).forEach(m => m.dispose());
    },
  };
}
