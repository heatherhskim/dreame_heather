/* ---------- small helpers ---------- */
const T = THREE;
const V = (x, y, z) => new T.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const PI = Math.PI;
const hash = s => {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
function rng(seed) {
  let s = (typeof seed === 'number' ? seed : hash(seed)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const mix = (a, b, t) => '#' + new T.Color(a).lerp(new T.Color(b), t).getHexString();
const shade = (c, t) => (t < 0 ? mix(c, '#2a1418', -t) : mix(c, '#ffffff', t));

/* ---------- canvas textures ---------- */
function canvasTex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = 4;
  return t;
}
function rose(x, px, py, r, c) {
  x.fillStyle = shade(c, -0.18);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2 + 0.3;
    x.beginPath();
    x.arc(px + Math.cos(a) * r * 0.5, py + Math.sin(a) * r * 0.5, r * 0.56, 0, 7);
    x.fill();
  }
  x.fillStyle = c;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * PI * 2;
    x.beginPath();
    x.arc(px + Math.cos(a) * r * 0.28, py + Math.sin(a) * r * 0.28, r * 0.42, 0, 7);
    x.fill();
  }
  x.strokeStyle = shade(c, -0.3);
  x.lineWidth = Math.max(1, r * 0.1);
  x.beginPath();
  for (let a = 0; a < 9; a += 0.3) {
    const q = (a / 9) * r * 0.5;
    x.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q);
  }
  x.stroke();
}
function leaf(x, px, py, r, a, c) {
  x.save();
  x.translate(px, py);
  x.rotate(a);
  x.fillStyle = c;
  x.beginPath();
  x.moveTo(0, 0);
  x.quadraticCurveTo(r * 0.6, -r * 0.5, r * 1.3, 0);
  x.quadraticCurveTo(r * 0.6, r * 0.5, 0, 0);
  x.fill();
  x.restore();
}
/* one tile of wallpaper or cloth, 256 x 256 */
const PATTERNS = {
  plain() {},
  floral(x, s, c, d) {
    for (const [px, py, r] of [
      [62, 60, 24],
      [190, 188, 24],
      [190, 52, 13],
      [62, 190, 13],
      [126, 126, 9],
    ]) {
      for (let i = 0; i < 3; i++) leaf(x, px, py, r * 1.15, i * 2.1 + px, mix(d, '#6f8467', 0.55));
      rose(x, px, py, r, d);
    }
  },
  stripe(x, s, c, d) {
    x.fillStyle = d;
    for (let i = 0; i < 8; i++) x.fillRect(i * 32 + 4, 0, i % 2 ? 2 : 12, s);
  },
  ribbonstripe(x, s, c, d) {
    x.fillStyle = d;
    for (let i = 0; i < 4; i++) {
      x.fillRect(i * 64 + 14, 0, 3, s);
      x.fillRect(i * 64 + 22, 0, 3, s);
      rose(x, i * 64 + 50, (i % 2) * 128 + 50, 9, d);
      rose(x, i * 64 + 50, (i % 2) * 128 + 178 - 256 * (i % 2 ? 1 : 0), 9, d);
    }
  },
  damask(x, s, c, d) {
    x.fillStyle = d;
    for (const [px, py] of [
      [64, 64],
      [192, 192],
      [192, -64],
      [-64, 192],
    ])
      for (const m of [-1, 1])
        for (const n of [-1, 1]) {
          x.save();
          x.translate(px, py);
          x.scale(m, n);
          x.beginPath();
          x.moveTo(0, -62);
          x.bezierCurveTo(14, -44, 30, -36, 40, -44);
          x.bezierCurveTo(34, -18, 20, -20, 8, -30);
          x.bezierCurveTo(10, -14, 30, -8, 48, -12);
          x.bezierCurveTo(36, 6, 12, 4, 0, -6);
          x.fill();
          x.beginPath();
          x.arc(0, 0, 9, 0, 7);
          x.fill();
          x.restore();
        }
  },
  stars(x, s, c, d) {
    x.fillStyle = d;
    const star = (px, py, r) => {
      x.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * PI * 2 - PI / 2,
          q = i % 2 ? r * 0.42 : r;
        x.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q);
      }
      x.fill();
    };
    star(40, 50, 11);
    star(170, 30, 7);
    star(215, 130, 11);
    star(90, 210, 8);
    star(20, 150, 5);
    star(150, 226, 5);
    x.beginPath();
    x.arc(122, 120, 26, 0.6, PI * 2 - 0.6);
    x.arc(135, 120, 20, PI * 2 - 0.9, 0.9, true);
    x.fill();
  },
  dots(x, s, c, d) {
    x.fillStyle = d;
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        x.beginPath();
        x.arc(i * 64 + (j % 2) * 32 + 16, j * 64 + 32, 9, 0, 7);
        x.fill();
      }
  },
  plaid(x, s, c, d) {
    x.globalAlpha = 0.45;
    x.fillStyle = d;
    for (const o of [20, 148]) {
      x.fillRect(o, 0, 44, s);
      x.fillRect(0, o, s, 44);
    }
    x.globalAlpha = 0.8;
    x.fillStyle = '#fff';
    for (const o of [96, 224]) {
      x.fillRect(o, 0, 4, s);
      x.fillRect(0, o, s, 4);
    }
    x.globalAlpha = 1;
  },
  lace(x, s, c, d) {
    x.strokeStyle = d;
    x.lineWidth = 3;
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const px = i * 64 + 32,
          py = j * 64 + 32;
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * PI * 2;
          x.beginPath();
          x.arc(px + Math.cos(a) * 12, py + Math.sin(a) * 12, 9, 0, 7);
          x.stroke();
        }
      }
  },
  knit(x, s, c, d) {
    x.strokeStyle = d;
    x.lineWidth = 4;
    for (let j = -1; j < 17; j++)
      for (let i = 0; i < 16; i++) {
        x.beginPath();
        x.moveTo(i * 16, j * 16);
        x.lineTo(i * 16 + 8, j * 16 + 12);
        x.lineTo(i * 16 + 16, j * 16);
        x.stroke();
      }
  },
  satin(x, s, c, d) {
    const dark = new T.Color(c).getHSL({}).l < 0.2,
      g = x.createLinearGradient(0, 0, s, 0);
    for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, i % 2 ? shade(c, dark ? 0.05 : 0.26) : shade(c, -0.14));
    x.globalAlpha = 0.75;
    x.fillStyle = g;
    x.fillRect(0, 0, s, s);
    x.globalAlpha = 1;
  },
  velvet(x, s, c, d) {
    const g = x.createLinearGradient(0, 0, s, 0);
    for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, i % 2 ? shade(c, 0.09) : shade(c, -0.3));
    x.globalAlpha = 0.6;
    x.fillStyle = g;
    x.fillRect(0, 0, s, s);
    x.globalAlpha = 1;
  },
  /* antique collage print: cut-out eyes, roses and newsprint */
  collage(x, s, c, d) {
    const r = rng(7);
    x.globalAlpha = 0.5;
    x.fillStyle = '#3a2c2a';
    for (let j = 0; j < 30; j++) x.fillRect(8, j * 9, 60 + r() * 170, 2);
    x.globalAlpha = 1;
    const eye = (px, py, w, a) => {
      x.save();
      x.translate(px, py);
      x.rotate(a);
      x.fillStyle = '#f6ebe2';
      x.fillRect(-w * 1.25, -w * 0.8, w * 2.5, w * 1.6);
      x.fillStyle = '#fff';
      x.beginPath();
      x.moveTo(-w, 0);
      x.quadraticCurveTo(0, -w * 0.9, w, 0);
      x.quadraticCurveTo(0, w * 0.7, -w, 0);
      x.fill();
      x.lineWidth = 3;
      x.strokeStyle = '#2b1c1b';
      x.stroke();
      x.fillStyle = '#6b4a3c';
      x.beginPath();
      x.arc(0, -1, w * 0.42, 0, 7);
      x.fill();
      x.fillStyle = '#17100f';
      x.beginPath();
      x.arc(0, -1, w * 0.2, 0, 7);
      x.fill();
      x.fillStyle = '#fff';
      x.beginPath();
      x.arc(-w * 0.14, -w * 0.18, w * 0.1, 0, 7);
      x.fill();
      x.restore();
    };
    eye(70, 60, 42, -0.15);
    eye(186, 180, 46, 0.2);
    rose(x, 192, 62, 30, '#c8646f');
    rose(x, 60, 186, 28, '#a8434f');
    leaf(x, 100, 200, 26, 0.6, '#5f7358');
    leaf(x, 150, 90, 24, 2.6, '#5f7358');
  },
  check(x, s, c, d) {
    x.fillStyle = d;
    x.fillRect(0, 0, 128, 128);
    x.fillRect(128, 128, 128, 128);
  },
};
const _cloth = new Map();
function clothTex(p, c, d, rx = 2, ry = 2) {
  const k = [p, c, d, rx, ry].join();
  if (_cloth.has(k)) return _cloth.get(k);
  const t = canvasTex(
    256,
    256,
    (x, s) => {
      x.fillStyle = c;
      x.fillRect(0, 0, s, s);
      (PATTERNS[p] || PATTERNS.plain)(x, s, c, d);
    },
    rx,
    ry,
  );
  _cloth.set(k, t);
  return t;
}

/* ---------- geometry ---------- */
const _rb = new Map();
function roundBox(w, h, d, r) {
  r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
  const k = [w, h, d, r].map(n => n.toFixed(3)).join();
  if (_rb.has(k)) return _rb.get(k);
  const s = new T.Shape(),
    a = w / 2 - r,
    b = h / 2 - r;
  s.moveTo(-a, -b - 0);
  s.lineTo(a, -b);
  s.lineTo(a, b);
  s.lineTo(-a, b);
  s.closePath();
  const g = new T.ExtrudeGeometry(s, {
    depth: d - 2 * r,
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r,
    bevelSegments: 3,
    curveSegments: 3,
  });
  g.translate(0, 0, -(d / 2 - r));
  _rb.set(k, g);
  return g;
}
/* a puffy fabric bow about 2 wide, knot at the origin */
let _bow;
function bowGeo(tails = true) {
  const k = tails ? 't' : 'n';
  _bow ||= {};
  if (_bow[k]) return _bow[k];
  const p = [],
    N = 14,
    M = 16;
  const quad = (a, b, c, d) => {
    for (const q of [a, b, c, a, c, d]) p.push(...q);
  };
  for (const s of [-1, 1]) {
    const R = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N,
        h = (0.13 + 0.44 * Math.pow(Math.sin(PI * Math.min(1, u * 0.93 + 0.04)), 0.62)) * (u > 0.999 ? 0.3 : 1),
        row = [];
      for (let j = 0; j <= M; j++) {
        const a = (j / M) * PI * 2,
          pinch = 1 - 0.3 * Math.exp(-(Math.sin(a) ** 2) / 0.05) * (1 - u) * 1.2;
        row.push([s * (u * 0.98 + 0.03), Math.sin(a) * h + u * 0.12, Math.cos(a) * h * 0.46 * pinch]);
      }
      R.push(row);
    }
    for (let i = 0; i < N; i++)
      for (let j = 0; j < M; j++) {
        const a = R[i][j],
          b = R[i + 1][j],
          c = R[i + 1][j + 1],
          d = R[i][j + 1];
        s > 0 ? quad(a, b, c, d) : quad(d, c, b, a);
      }
  }
  const kn = new T.SphereGeometry(0.17, 12, 10).toNonIndexed().attributes.position;
  for (let i = 0; i < kn.count; i++) p.push(kn.getX(i), kn.getY(i) * 1.15, kn.getZ(i) + 0.05);
  if (tails)
    for (const s of [-1, 1]) {
      const w = 0.17,
        P = t => [s * (0.08 + t * 0.5 + 0.07 * Math.sin(t * 5)), -0.08 - t * 1.0, 0.06 + 0.08 * Math.sin(t * 6)];
      for (let i = 0; i < 8; i++) {
        const a = P(i / 8),
          b = P((i + 1) / 8),
          v = w * (1 + i / 12),
          v2 = w * (1 + (i + 1) / 12);
        for (const f of [0.0, -0.03]) {
          const A = [a[0] - v, a[1], a[2] + f],
            B = [a[0] + v, a[1], a[2] + f],
            C = [b[0] + v2, b[1], b[2] + f],
            D = [b[0] - v2, b[1], b[2] + f];
          f ? quad(A, B, C, D) : quad(D, C, B, A);
        }
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  return (_bow[k] = smoothNormals(g));
}
/* collects many coloured pieces into a few merged meshes */
class Batch {
  constructor() {
    this.buckets = {};
    this.m = new T.Matrix4();
    this.stack = [];
  }
  at(x, y, z, fn, ry = 0, s = 1, rx = 0, rz = 0) {
    this.stack.push(this.m.clone());
    this.m.multiply(
      new T.Matrix4().compose(
        V(x, y, z),
        new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)),
        typeof s === 'number' ? V(s, s, s) : s,
      ),
    );
    fn(this);
    this.m = this.stack.pop();
  }
  geo(g, c, o = {}) {
    const k = o.mat || 'matte',
      b = (this.buckets[k] ||= { p: [], n: [], c: [] });
    const loc = new T.Matrix4().compose(
      V(o.x || 0, o.y || 0, o.z || 0),
      new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)),
      V(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1),
    );
    const m = this.m.clone().multiply(loc),
      nm = new T.Matrix3().getNormalMatrix(m),
      q = g.index ? g.toNonIndexed() : g;
    const P = q.attributes.position,
      N = q.attributes.normal,
      v = new T.Vector3(),
      cc = new T.Color(c),
      dk = new T.Color(c).lerp(new T.Color('#4a2a2e'), o.ao ?? 0.0);
    const flip = m.determinant() < 0;
    for (let i = 0; i < P.count; i++) {
      const j = flip ? (i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i) : i;
      v.fromBufferAttribute(P, j).applyMatrix4(m);
      b.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, j).applyMatrix3(nm).normalize();
      b.n.push(v.x, v.y, v.z);
      b.c.push(cc.r, cc.g, cc.b);
    }
    return this;
  }
  /* boxes and cylinders stand on y */
  box(w, h, d, c, x = 0, y = 0, z = 0, o = {}) {
    const r = o.r ?? 0.025;
    return this.geo(r > 0 ? roundBox(w, h, d, r) : new T.BoxGeometry(w, h, d), c, { ...o, x, y: y + h / 2, z });
  }
  cyl(r1, r2, h, c, x = 0, y = 0, z = 0, o = {}) {
    return this.geo(new T.CylinderGeometry(r1, r2, h, o.seg || 20), c, { ...o, x, y: y + h / 2, z });
  }
  sph(r, c, x = 0, y = 0, z = 0, o = {}) {
    return this.geo(new T.SphereGeometry(r, o.seg || 18, o.seg2 || 14), c, { ...o, x, y, z });
  }
  tube(pts, r, c, o = {}) {
    const cv = new T.CatmullRomCurve3(
      pts.map(p => V(...p)),
      !!o.closed,
      'catmullrom',
      o.tension ?? 0.5,
    );
    return this.geo(new T.TubeGeometry(cv, o.n || pts.length * 6, r, o.seg || 8, !!o.closed), c, o);
  }
  lathe(pr, c, x = 0, y = 0, z = 0, o = {}) {
    return this.geo(
      new T.LatheGeometry(
        pr.map(p => new T.Vector2(p[0], p[1])),
        o.seg || 28,
      ),
      c,
      { ...o, x, y, z },
    );
  }
  torus(R, r, c, x = 0, y = 0, z = 0, o = {}) {
    return this.geo(new T.TorusGeometry(R, r, o.seg || 8, o.seg2 || 32, o.arc || PI * 2), c, { ...o, x, y, z });
  }
  bow(x, y, z, s, c, o = {}) {
    return this.geo(bowGeo(o.tails ?? true), c, { mat: 'satin', ...o, x, y, z, sx: s, sy: s, sz: s });
  }
  finish(mats, shadow = true) {
    const g = new T.Group();
    for (const k in this.buckets) {
      const b = this.buckets[k],
        bg = new T.BufferGeometry();
      bg.setAttribute('position', new T.Float32BufferAttribute(b.p, 3));
      bg.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3));
      bg.setAttribute('color', new T.Float32BufferAttribute(b.c, 3));
      const m = new T.Mesh(bg, mats[k]);
      m.castShadow = shadow && k !== 'glow' && k !== 'sheer' && k !== 'glass';
      m.receiveShadow = k !== 'glow';
      if (k === 'sheer' || k === 'glass') m.renderOrder = 3;
      g.add(m);
    }
    return g;
  }
}
