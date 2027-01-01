/* ---------- the doll: copper hair, dark eyes, blush ---------- */
const SKIN = '#f6dcd0',
  HAIR = { dark: '#4f2817', mid: '#96542f', light: '#cf9059' };

const _faces = new Map();
function faceTex(expr = 'open', look = 0) {
  const k = expr + look;
  if (_faces.has(k)) return _faces.get(k);
  const S = 1024,
    t = canvasTex(S, S, x => {
      const X = v => ((v + 1) / 2) * S,
        Y = v => ((1 - v) / 2) * S,
        U = v => (v / 2) * S;
      x.fillStyle = SKIN;
      x.fillRect(0, 0, S, S);
      const glow = (cx, cy, r, c, a) => {
        const g = x.createRadialGradient(X(cx), Y(cy), 0, X(cx), Y(cy), U(r));
        g.addColorStop(0, c + a);
        g.addColorStop(1, c + '00');
        x.fillStyle = g;
        x.fillRect(0, 0, S, S);
      };
      glow(-0.55, -0.37, 0.34, '#e8737c', '78');
      glow(0.55, -0.37, 0.34, '#e8737c', '78');
      glow(0, -0.27, 0.13, '#ee8f8c', '40');
      glow(0, -0.9, 0.5, '#e0a08e', '55');
      /* hairline with a centre part */
      x.fillStyle = HAIR.mid;
      x.beginPath();
      x.moveTo(X(-1.1), Y(-0.5));
      x.lineTo(X(-0.93), Y(-0.3));
      x.bezierCurveTo(X(-0.86), Y(0.22), X(-0.5), Y(0.44), X(0.02), Y(0.6));
      x.bezierCurveTo(X(0.5), Y(0.44), X(0.86), Y(0.22), X(0.93), Y(-0.3));
      x.lineTo(X(1.1), Y(-0.5));
      x.lineTo(S * 1.1, -S * 0.1);
      x.lineTo(-S * 0.1, -S * 0.1);
      x.fill();
      for (const s of [-1, 1]) {
        const E = 1.13,
          cx = s * 0.38,
          cy = -0.14,
          P = (a, b) => [X(cx + s * a * E), Y(cy + b * E)];
        glow(cx, cy + 0.06, 0.3, '#d98a86', '4d');
        const top = () => x.bezierCurveTo(...P(-0.155, 0.2), ...P(0.08, 0.245), ...P(0.222, 0.03));
        const low = () => x.bezierCurveTo(...P(0.16, -0.16), ...P(-0.1, -0.2), ...P(-0.19, -0.035));
        const lashes = (pts, len, w, c) => {
          x.fillStyle = c;
          for (const [a, b, dx, dy] of pts) {
            const nx = dy * w * 0.6,
              ny = -dx * w * 0.6,
              ex = a + dx * len,
              ey = b + dy * len,
              mx = a + dx * len * 0.62,
              mm = b + dy * len * 0.3;
            x.beginPath();
            x.moveTo(...P(a - nx, b - ny));
            x.quadraticCurveTo(...P(mx - nx * 0.5, mm - ny * 0.5), ...P(ex, ey));
            x.quadraticCurveTo(...P(mx + nx * 0.8, mm + ny * 0.8), ...P(a + nx, b + ny));
            x.fill();
          }
        };
        if (expr === 'open' || expr === 'soft') {
          x.save();
          x.beginPath();
          x.moveTo(...P(-0.19, -0.035));
          top();
          low();
          x.closePath();
          x.fillStyle = '#fffaf7';
          x.fill();
          x.clip();
          const ix = look * s * 0.06 + 0.012,
            iy = 0.008,
            [px, py] = P(ix, iy),
            r = U(0.158 * E);
          let g = x.createRadialGradient(px, py + r * 0.25, r * 0.1, px, py, r);
          g.addColorStop(0, '#a98877');
          g.addColorStop(0.45, '#7a5c4e');
          g.addColorStop(0.8, '#4a342d');
          g.addColorStop(1, '#271a18');
          x.fillStyle = g;
          x.beginPath();
          x.arc(px, py, r, 0, 7);
          x.fill();
          g = x.createRadialGradient(px, py + r * 0.62, 0, px, py + r * 0.62, r * 0.75);
          g.addColorStop(0, 'rgba(238,205,182,.85)');
          g.addColorStop(1, 'rgba(238,205,182,0)');
          x.fillStyle = g;
          x.beginPath();
          x.arc(px, py, r * 0.93, 0, 7);
          x.fill();
          x.strokeStyle = 'rgba(60,38,32,.35)';
          x.lineWidth = 2;
          for (let i = 0; i < 40; i++) {
            const a = (i / 40) * PI * 2;
            x.beginPath();
            x.moveTo(px + Math.cos(a) * r * 0.45, py + Math.sin(a) * r * 0.45);
            x.lineTo(px + Math.cos(a) * r * 0.86, py + Math.sin(a) * r * 0.86);
            x.stroke();
          }
          x.fillStyle = '#150d0c';
          x.beginPath();
          x.arc(px, py, r * 0.42, 0, 7);
          x.fill();
          const sh = x.createLinearGradient(0, P(0, 0.2)[1], 0, P(0, 0.0)[1]);
          sh.addColorStop(0, 'rgba(70,35,35,.42)');
          sh.addColorStop(1, 'rgba(70,35,35,0)');
          x.fillStyle = sh;
          x.fillRect(0, 0, S, S);
          x.fillStyle = '#fff';
          x.beginPath();
          x.ellipse(px - r * 0.36, py - r * 0.38, r * 0.25, r * 0.3, 0.4, 0, 7);
          x.fill();
          x.beginPath();
          x.arc(px + r * 0.4, py + r * 0.42, r * 0.13, 0, 7);
          x.fill();
          x.restore();
          x.strokeStyle = '#3a201c';
          x.lineCap = 'round';
          x.lineWidth = U(0.034);
          x.beginPath();
          x.moveTo(...P(-0.19, -0.035));
          top();
          x.lineTo(...P(0.265, 0.062));
          x.stroke();
          x.lineWidth = U(0.008);
          x.strokeStyle = 'rgba(120,66,58,.6)';
          x.beginPath();
          x.moveTo(...P(0.215, 0.0));
          low();
          x.stroke();
          lashes(
            [
              [-0.03, 0.168, -0.08, 1],
              [0.035, 0.168, 0.12, 1],
              [0.1, 0.15, 0.38, 1],
              [0.15, 0.122, 0.62, 0.9],
              [0.19, 0.09, 0.88, 0.72],
              [0.225, 0.055, 1, 0.45],
            ],
            0.085,
            0.026,
            '#3a201c',
          );
          lashes(
            [
              [0.13, -0.112, 0.35, -1],
              [0.17, -0.08, 0.6, -0.9],
              [0.085, -0.132, 0.15, -1],
            ],
            0.045,
            0.014,
            'rgba(95,52,46,.7)',
          );
          x.strokeStyle = 'rgba(190,118,106,.75)';
          x.lineWidth = U(0.011);
          x.beginPath();
          x.moveTo(...P(-0.14, 0.125));
          x.bezierCurveTo(...P(-0.05, 0.235), ...P(0.1, 0.27), ...P(0.215, 0.135));
          x.stroke();
        } else if (expr === 'sleep') {
          x.strokeStyle = '#3a201c';
          x.lineCap = 'round';
          x.lineWidth = U(0.03);
          x.beginPath();
          x.moveTo(...P(-0.19, -0.02));
          x.bezierCurveTo(...P(-0.1, -0.14), ...P(0.1, -0.15), ...P(0.21, -0.01));
          x.stroke();
          lashes(
            [
              [-0.06, -0.1, -0.1, -1],
              [0.02, -0.115, 0.1, -1],
              [0.09, -0.1, 0.4, -1],
              [0.15, -0.07, 0.7, -0.9],
              [0.195, -0.03, 1, -0.6],
            ],
            0.07,
            0.015,
            '#3a201c',
          );
        } else {
          x.strokeStyle = '#3a201c';
          x.lineCap = 'round';
          x.lineWidth = U(0.034);
          x.beginPath();
          x.moveTo(...P(-0.18, -0.07));
          x.bezierCurveTo(...P(-0.09, 0.1), ...P(0.09, 0.11), ...P(0.2, -0.05));
          x.stroke();
          lashes(
            [
              [0.12, 0.045, 0.6, 0.9],
              [0.17, 0.0, 0.9, 0.7],
              [0.2, -0.045, 1, 0.35],
            ],
            0.06,
            0.015,
            '#3a201c',
          );
        }
        /* brows: soft, straight and light */
        x.save();
        x.filter = 'blur(2px)';
        x.fillStyle = 'rgba(150,92,66,.62)';
        x.beginPath();
        x.moveTo(X(s * 0.21), Y(0.2));
        x.bezierCurveTo(X(s * 0.33), Y(0.238), X(s * 0.47), Y(0.24), X(s * 0.6), Y(0.165));
        x.bezierCurveTo(X(s * 0.47), Y(0.208), X(s * 0.33), Y(0.203), X(s * 0.21), Y(0.168));
        x.fill();
        x.restore();
      }
      /* nose and lips */
      x.strokeStyle = 'rgba(208,126,112,.75)';
      x.lineWidth = U(0.012);
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(X(-0.04), Y(-0.335));
      x.quadraticCurveTo(X(0), Y(-0.362), X(0.04), Y(-0.335));
      x.stroke();
      const my = -0.55,
        w = expr === 'smile' ? 0.165 : 0.145,
        up = expr === 'smile' ? 0.046 : 0.034;
      let g = x.createLinearGradient(0, Y(my + 0.05), 0, Y(my - 0.07));
      g.addColorStop(0, '#dd8287');
      g.addColorStop(0.48, '#bf5661');
      g.addColorStop(0.55, '#d4717a');
      g.addColorStop(1, '#eba1a0');
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(X(-w), Y(my + up));
      x.bezierCurveTo(X(-0.07), Y(my + 0.045), X(-0.045), Y(my + 0.06), X(0), Y(my + 0.035));
      x.bezierCurveTo(X(0.045), Y(my + 0.06), X(0.07), Y(my + 0.045), X(w), Y(my + up));
      x.bezierCurveTo(X(0.08), Y(my - 0.085), X(-0.08), Y(my - 0.085), X(-w), Y(my + up));
      x.fill();
      x.strokeStyle = '#9c3d4b';
      x.lineWidth = U(0.01);
      x.beginPath();
      x.moveTo(X(-w), Y(my + up));
      x.quadraticCurveTo(X(0), Y(my - 0.03), X(w), Y(my + up));
      x.stroke();
      x.fillStyle = 'rgba(255,255,255,.5)';
      x.beginPath();
      x.ellipse(X(-0.01), Y(my - 0.04), U(0.045), U(0.012), 0, 0, 7);
      x.fill();
    });
  t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
  _faces.set(k, t);
  return t;
}

function headGeo() {
  const g = new T.SphereGeometry(1, 72, 56),
    p = g.attributes.position,
    u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const oz = z,
      low = clamp(-y);
    x *= 1.02 + 0.05 * Math.exp(-((y + 0.3) ** 2) / 0.07) - 0.2 * low * low * low;
    z *= 1 - 0.1 * low * low;
    if (y < 0) y *= 0.93;
    if (oz > 0) {
      z *= 0.9;
      z += 0.075 * Math.exp(-(x * x) / 0.007 - (y + 0.27) ** 2 / 0.007);
    }
    p.setXYZ(i, x, y, z);
    if (oz > -0.12) u.setXY(i, x * 0.5 + 0.5, y * 0.5 + 0.5);
    else u.setXY(i, 0.5, 0.97);
  }
  g.computeVertexNormals();
  return g;
}

/* one tapered, wavy lock of hair along a curve (units: head radius) */
function pushLock(out, pts, w0, th, o = {}) {
  const N = o.n || 26,
    M = 10,
    cv = new T.CatmullRomCurve3(
      pts.map(p => V(...p)),
      false,
      'centripetal',
    );
  const P = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      q = cv.getPoint(t),
      k = clamp((t - 0.28) / 0.5),
      a = (o.ph || 0) + t * (o.fr || 15);
    const r = Math.hypot(q.x, q.z) || 1,
      ox = q.x / r,
      oz = q.z / r;
    const w = (o.am ?? 0.09) * k;
    q.x += ox * Math.sin(a) * w * 1.1 - oz * Math.cos(a) * w;
    q.z += oz * Math.sin(a) * w * 1.1 + ox * Math.cos(a) * w;
    P.push(q);
  }
  const ring = [],
    cD = new T.Color(HAIR.dark),
    cM = new T.Color(HAIR.mid),
    cL = new T.Color(HAIR.light);
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      a = P[Math.max(0, i - 1)],
      b = P[Math.min(N, i + 1)],
      tan = b.clone().sub(a).normalize(),
      ou = V(P[i].x, t < 0.25 ? 0.9 - t * 2 : 0.15, P[i].z).normalize();
    const side = tan.clone().cross(ou).normalize(),
      out2 = side.clone().cross(tan).normalize();
    const prof = t < 0.12 ? lerp(0.8, 1, t / 0.12) : t > 0.6 ? lerp(1, 0.16, Math.pow((t - 0.6) / 0.4, 1.4)) : 1;
    const row = [];
    for (let j = 0; j <= M; j++) {
      const f = (j / M) * PI * 2,
        sx = Math.cos(f) * w0 * prof,
        sy = Math.sin(f) * th * prof * (1 + 0.16 * Math.cos(f * 5));
      const v = P[i].clone().addScaledVector(side, sx).addScaledVector(out2, sy);
      const c = cM
        .clone()
        .lerp(cD, clamp(0.55 - t * 0.7) + (Math.sin(f) < 0 ? 0.45 : 0) + (j % 2 ? 0.2 : 0))
        .lerp(cL, clamp(Math.sin(f)) * (0.18 + 0.34 * Math.exp(-((t - 0.2) ** 2) / 0.01)) + (o.li || 0));
      row.push([v, c]);
    }
    ring.push(row);
  }
  for (let i = 0; i < N; i++)
    for (let j = 0; j < M; j++) {
      const a = ring[i][j],
        b = ring[i + 1][j],
        c = ring[i + 1][j + 1],
        d = ring[i][j + 1];
      for (const q of [a, b, c, a, c, d]) {
        out.p.push(q[0].x, q[0].y, q[0].z);
        out.c.push(q[1].r, q[1].g, q[1].b);
      }
    }
}
const onHead = (az, el, r, s) => [s * Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r];
function hairGeo(style = 'down') {
  const out = { p: [], c: [] },
    r = rng(11),
    d = PI / 180;
  const down = style === 'down';
  for (const s of [-1, 1])
    for (const [n, R, w, len] of [
      [13, 1.06, 0.155, 1],
      [10, 0.98, 0.2, 0.9],
      [9, 1.02, 0.1, 1.06],
    ])
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1),
          az = lerp(50, 178, k) * d,
          z0 = lerp(0.5, -0.62, Math.pow(k, 0.8)),
          y0 = Math.sqrt(Math.max(0.02, R * R * 0.99 - z0 * z0));
        const P = [[-0.03 * s, y0, z0], onHead(az, 44 * d, R, s), onHead(az, 2 * d, R * 1.02, s)];
        if (down) {
          const back = clamp((k - 0.45) / 0.3),
            L = (-2.05 - 0.4 * k + r() * 0.34) * len;
          P.push(
            [s * Math.sin(az) * lerp(0.98, 0.9, back), -0.62, Math.cos(az) * 0.98 - 0.02],
            [s * Math.sin(az) * lerp(0.96, 0.86, back), -1.25, lerp(Math.cos(az) * 0.82 + 0.1, -0.62, back)],
            [s * (Math.sin(az) * 0.82 + 0.03), L, lerp(Math.cos(az) * 0.72 + 0.2, -0.6, back)],
          );
        } else P.push([s * Math.sin(az) * 0.62, -0.42, Math.cos(az) * 0.5 - 0.5], [s * 0.1, -0.1, -1.05]);
        pushLock(out, P, w * (1 + r() * 0.2), 0.085, {
          ph: k * 5 + r() * 1.1 + (s > 0 ? 1.3 : 0),
          am: down ? 0.15 : 0.015,
          li: r() * 0.16 - 0.04,
        });
      }
  /* face-framing pieces, one side heavier */
  for (const [s, a1, a2, w, L] of [
    [1, 33, 50, 0.15, -1.75],
    [-1, 36, 55, 0.13, -1.9],
    [1, 26, 60, 0.1, -1.35],
    [-1, 27, 63, 0.09, -1.4],
  ]) {
    const P = [[-0.02 * s, 1.0, 0.42], onHead(a1 * d, 36 * d, 1.1, s), onHead(a2 * d, -3 * d, 1.08, s)];
    if (down) P.push([s * 0.83, -0.6, 0.6], [s * 0.76, -1.1, 0.6], [s * 0.8, L, 0.52]);
    else P.push([s * 0.9, -0.5, 0.3], [s * 0.84, -0.78, 0.26]);
    pushLock(out, P, w, 0.07, { ph: s * 1.2, am: down ? 0.13 : 0.05, fr: 14, li: 0.1 });
  }
  if (!down)
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * PI * 2;
      pushLock(
        out,
        [
          [Math.cos(a) * 0.1, 1.0, -0.35 + Math.sin(a) * 0.1],
          [Math.cos(a) * 0.42, 1.2, -0.35 + Math.sin(a) * 0.42],
          [Math.cos(a + 0.9) * 0.3, 1.5, -0.35 + Math.sin(a + 0.9) * 0.3],
          [Math.cos(a + 1.7) * 0.05, 1.52, -0.35 + Math.sin(a + 1.7) * 0.05],
        ],
        0.17,
        0.12,
        { am: 0.01, n: 14, li: 0.1 },
      );
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(out.p, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(out.c, 3));
  return smoothNormals(g);
}
function smoothNormals(g) {
  /* average normals of shared points */
  g.computeVertexNormals();
  const P = g.attributes.position,
    N = g.attributes.normal,
    m = new Map();
  const key = i => Math.round(P.getX(i) * 2e3) + '_' + Math.round(P.getY(i) * 2e3) + '_' + Math.round(P.getZ(i) * 2e3);
  for (let i = 0; i < P.count; i++) {
    const k = key(i),
      v = m.get(k) || V(0, 0, 0);
    v.x += N.getX(i);
    v.y += N.getY(i);
    v.z += N.getZ(i);
    m.set(k, v);
  }
  for (const v of m.values()) v.normalize();
  for (let i = 0; i < P.count; i++) {
    const v = m.get(key(i));
    N.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

function limbGeo(r1, r2, len) {
  const p = [];
  for (let i = 0; i <= 5; i++) {
    const a = ((i / 5) * PI) / 2;
    p.push(new T.Vector2(Math.sin(a) * r1, Math.cos(a) * r1));
  }
  for (let i = 1; i < 6; i++) p.push(new T.Vector2(lerp(r1, r2, i / 6), (-len * i) / 6));
  for (let i = 0; i <= 5; i++) {
    const a = ((i / 5) * PI) / 2;
    p.push(new T.Vector2(Math.max(0.0001, Math.cos(a) * r2), -len - Math.sin(a) * r2));
  }
  return new T.LatheGeometry(p.reverse(), 16);
}
/* cloth of revolution with soft folds that deepen toward the hem */
function foldGeo(pr, folds, depth, arc = [0, PI * 2], sz = 0.84) {
  const g = new T.LatheGeometry(
      pr.map(p => new T.Vector2(p[0], p[1])),
      72,
      arc[0],
      arc[1],
    ),
    P = g.attributes.position,
    top = pr[pr.length - 1][1],
    bot = pr[0][1];
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i),
      y = P.getY(i),
      z = P.getZ(i),
      a = Math.atan2(x, z),
      k = clamp((top - y) / (top - bot)),
      f = 1 + depth * k * Math.sin(a * folds) + depth * 0.4 * k * Math.sin(a * folds * 0.5 + 1);
    P.setXYZ(i, x * f, y, z * f * sz);
  }
  g.computeVertexNormals();
  const N = g.attributes.normal,
    rows = pr.length; /* close the seam */
  if (arc[1] > 6.2)
    for (let j = 0; j < rows; j++) {
      const a = j,
        b = 72 * rows + j,
        nx = N.getX(a) + N.getX(b),
        ny = N.getY(a) + N.getY(b),
        nz = N.getZ(a) + N.getZ(b),
        l = Math.hypot(nx, ny, nz) || 1;
      N.setXYZ(a, nx / l, ny / l, nz / l);
      N.setXYZ(b, nx / l, ny / l, nz / l);
    }
  return g;
}
function ribbonGeo(pts, w, up = V(0, 0, 1)) {
  /* flat ribbon */
  const cv = new T.CatmullRomCurve3(pts.map(p => V(...p))),
    n = 28,
    p = [],
    ix = [],
    uv = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      q = cv.getPoint(t),
      ta = cv.getTangent(t),
      sd = ta
        .clone()
        .cross(up)
        .normalize()
        .multiplyScalar(w * (typeof pts.taper === 'number' ? lerp(1, pts.taper, t) : 1));
    p.push(q.x + sd.x, q.y + sd.y, q.z + sd.z, q.x - sd.x, q.y - sd.y, q.z - sd.z);
    uv.push(0, t, 1, t);
    if (i < n) {
      const a = i * 2;
      ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}

/* ---------- poses: x turns forward when negative ---------- */
const POSES = {
  stand: { aL: [0, 0, 0.2], aR: [0, 0, -0.2] },
  walk: { aL: [0, 0, 0.16], aR: [0, 0, -0.16] },
  hang: { aL: [-0.1, 0, 0.2], aR: [-1.15, 0, -0.5], eR: [-0.75, 0, 0.1], hd: [0.06, -0.3, -0.06] },
  hip: { aL: [0.35, 0, 0.75], eL: [-0.2, 0, -1.9], aR: [0, 0, -0.18], lL: [0, 0, 0.06], hd: [0, 0, -0.1], sp: [0, 0, 0.03] },
  hair: { aL: [-2.1, 0, 0.55], eL: [-1.3, 0, -0.6], aR: [-0.1, 0, -0.2], hd: [0.05, 0.15, 0.16] },
  sit: {
    sit: 1,
    lL: [-1.5, 0, 0.06],
    kL: 1.5,
    lR: [-1.5, 0, -0.06],
    kR: 1.5,
    aL: [-0.5, 0, 0.14],
    eL: [-0.7, 0, -0.2],
    aR: [-0.5, 0, -0.14],
    eR: [-0.7, 0, 0.2],
  },
  type: {
    sit: 1,
    lL: [-1.5, 0, 0.06],
    kL: 1.5,
    lR: [-1.5, 0, -0.06],
    kR: 1.5,
    aL: [-0.75, 0, 0.2],
    eL: [-0.95, 0, -0.25],
    aR: [-0.75, 0, -0.2],
    eR: [-0.95, 0, 0.25],
    hd: [0.14, 0, 0],
  },
  read: {
    sit: 1,
    lL: [-1.5, 0, 0.06],
    kL: 1.5,
    lR: [-1.5, 0, -0.06],
    kR: 1.5,
    aL: [-0.6, 0, 0.12],
    eL: [-1.25, 0, -0.45],
    aR: [-0.6, 0, -0.12],
    eR: [-1.25, 0, 0.45],
    hd: [0.26, 0, 0],
  },
  cup: {
    sit: 1,
    lL: [-1.5, 0, 0.1],
    kL: 1.5,
    lR: [-1.5, 0, 0],
    kR: 1.35,
    aL: [-0.5, 0, 0.14],
    eL: [-0.7, 0, -0.2],
    aR: [-0.7, 0, -0.1],
    eR: [-1.55, 0, 0.5],
    hd: [0.04, -0.1, 0.05],
  },
  cupstand: { aL: [-0.1, 0, 0.2], aR: [-0.65, 0, -0.1], eR: [-1.6, 0, 0.5], hd: [0, 0.1, 0.05] },
  floor: {
    floor: 1,
    lL: [-1.42, 0, 0.5],
    kL: [0.35, 0, -0.3],
    lR: [-1.42, 0, -0.5],
    kR: [0.35, 0, 0.3],
    aL: [-0.7, 0, 0.1],
    eL: [-0.5, 0, -0.3],
    aR: [-0.8, 0, -0.1],
    eR: [-0.5, 0, 0.3],
    sp: [0.12, 0, 0],
    hd: [0.24, 0, 0],
  },
  keys: { aL: [-0.75, 0, 0.22], eL: [-0.75, 0, -0.2], aR: [-0.75, 0, -0.22], eR: [-0.75, 0, 0.2], hd: [0.18, 0, 0] },
  cook: { aL: [-0.55, 0, 0.22], eL: [-0.8, 0, -0.35], aR: [-0.75, 0, -0.2], eR: [-0.8, 0, 0.25], hd: [0.16, 0, 0] },
  dance: { aL: [-2.6, 0, 0.5], eL: [-0.5, 0, -0.3], aR: [-0.5, 0, -0.7], eR: [-1.4, 0, 0.6] },
  guitar: {
    sit: 1,
    lL: [-1.5, 0, 0.06],
    kL: 1.5,
    lR: [-1.5, 0, -0.06],
    kR: 1.5,
    aL: [-0.55, 0, 0.75],
    eL: [-1.25, 0, -0.2],
    aR: [-0.35, 0, -0.4],
    eR: [-1.35, 0, 0.9],
    hd: [0.14, 0.12, 0.1],
  },
  phone: { aL: [-0.1, 0, 0.2], aR: [-1.2, 0, -0.15], eR: [-1.15, 0, 0.2], hd: [0.0, -0.1, -0.08] },
  tub: {
    sit: 1,
    lL: [-1.5, 0, 0],
    lR: [-1.5, 0, 0],
    kL: 0.2,
    kR: 0.2,
    aL: [-0.2, 0, 1.05],
    eL: [-0.5, 0, 0.25],
    aR: [-0.2, 0, -1.05],
    eR: [-0.5, 0, -0.25],
    hd: [-0.08, 0, 0.1],
  },
  sleep: {
    aL: [-0.7, 0, 0.1],
    eL: [-1.6, 0, -0.3],
    aR: [-0.5, 0, -0.1],
    eR: [-1.7, 0, 0.3],
    lL: [-0.5, 0, 0],
    kL: 0.8,
    lR: [-0.25, 0, 0],
    kR: 0.5,
  },
};
const ZERO = [0, 0, 0],
  HIP = 0.74;

class Doll {
  constructor() {
    this.root = new T.Group();
    this.turn = new T.Group();
    this.root.add(this.turn);
    const skin = (this.skin = new T.MeshStandardMaterial({ color: SKIN, roughness: 0.55, envMapIntensity: 0.5 }));
    this.hips = new T.Group();
    this.hips.position.y = HIP;
    this.turn.add(this.hips);
    this.spine = new T.Group();
    this.hips.add(this.spine);
    const mesh = (g, m, p, x = 0, y = 0, z = 0) => {
      const q = new T.Mesh(g, m);
      q.position.set(x, y, z);
      q.castShadow = q.receiveShadow = true;
      p.add(q);
      return q;
    };
    const torso = mesh(
      new T.LatheGeometry(
        [
          [0.001, -0.08],
          [0.085, -0.07],
          [0.118, 0],
          [0.122, 0.05],
          [0.096, 0.17],
          [0.112, 0.28],
          [0.1, 0.345],
          [0.05, 0.39],
          [0.042, 0.42],
          [0.042, 0.5],
        ].map(p => new T.Vector2(...p)),
        32,
      ),
      skin,
      this.spine,
    );
    torso.scale.z = 0.8;
    this.neck = new T.Group();
    this.neck.position.y = 0.45;
    this.spine.add(this.neck);
    this.head = new T.Group();
    this.head.position.y = 0.325;
    this.head.scale.setScalar(0.365);
    this.neck.add(this.head);
    this.faceMat = new T.MeshStandardMaterial({ map: faceTex('open'), roughness: 0.42, envMapIntensity: 0.55 });
    mesh(headGeo(), this.faceMat, this.head);
    const cap = mesh(
      new T.SphereGeometry(1.03, 40, 20, 0, PI * 2, 0, PI * 0.5),
      new T.MeshStandardMaterial({ color: '#7c4426', roughness: 0.6 }),
      this.head,
      0,
      0.015,
      -0.07,
    );
    cap.scale.z = 0.85;
    this.hairMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, envMapIntensity: 0.8 });
    this.hair = { down: mesh(hairGeo('down'), this.hairMat, this.head), up: mesh(hairGeo('up'), this.hairMat, this.head) };
    this.hair.up.visible = false;
    const limb = (par, x, y, r1, r2, l, r3, l2) => {
      const a = new T.Group();
      a.position.set(x, y, 0);
      par.add(a);
      mesh(limbGeo(r1, r2, l), skin, a);
      const b = new T.Group();
      b.position.y = -l;
      a.add(b);
      mesh(limbGeo(r2, r3, l2), skin, b);
      return [a, b];
    };
    [this.aL, this.eL] = limb(this.spine, 0.128, 0.335, 0.038, 0.032, 0.2, 0.026, 0.18);
    [this.aR, this.eR] = limb(this.spine, -0.128, 0.335, 0.038, 0.032, 0.2, 0.026, 0.18);
    [this.lL, this.kL] = limb(this.hips, 0.062, -0.02, 0.058, 0.046, 0.34, 0.032, 0.33);
    [this.lR, this.kR] = limb(this.hips, -0.062, -0.02, 0.058, 0.046, 0.34, 0.032, 0.33);
    for (const [e, s] of [
      [this.eL, 1],
      [this.eR, -1],
    ]) {
      const h = mesh(new T.SphereGeometry(0.038, 14, 12), skin, e, 0, -0.205, 0);
      h.scale.set(0.8, 1.15, 0.62);
      const th = mesh(new T.SphereGeometry(0.015, 8, 8), skin, e, -s * 0.022, -0.195, 0.016);
      th.scale.y = 1.6;
    }
    this.hand = new T.Group();
    this.hand.position.y = -0.22;
    this.eR.add(this.hand);
    this.handL = new T.Group();
    this.handL.position.y = -0.22;
    this.eL.add(this.handL);
    this.cloth = [];
    this.bottom = null;
    this.pose = 'stand';
    this.cur = {};
    this.t = 0;
    this.blink = 2;
    this.expr = 'open';
    this.look = 0;
    this.act = '';
    this.props = makeProps();
    for (const k in this.props) {
      const p = this.props[k];
      p.visible = false;
      (k === 'guitar' ? this.spine : this.hand).add(p);
    }
    for (const k of ['aL', 'aR', 'eL', 'eR', 'lL', 'lR', 'kL', 'kR', 'sp', 'hd']) this.cur[k] = [0, 0, 0];
    this.cur.y = 0;
    this.snap = true;
  }
  put(g, m, par, x = 0, y = 0, z = 0) {
    const q = new T.Mesh(g, m);
    q.position.set(x, y, z);
    q.castShadow = q.receiveShadow = true;
    par.add(q);
    this.cloth.push(q);
    return q;
  }
  wear(o) {
    for (const q of this.cloth) {
      q.parent.remove(q);
      q.geometry.dispose();
    }
    this.cloth = [];
    this.bottom = null;
    this.outfit = o;
    const M = (c, p, c2, r = 0.7, rx, ry) =>
      new T.MeshStandardMaterial({
        map: p && p !== 'plain' ? clothTex(p, c, c2 || shade(c, -0.25), rx, ry) : null,
        color: p && p !== 'plain' ? '#fff' : c,
        roughness: p === 'satin' ? 0.34 : p === 'velvet' ? 0.8 : r,
        side: T.DoubleSide,
        envMapIntensity: p === 'satin' ? 1 : 0.5,
      });
    const { spine: S, hips: H } = this,
      tp = o.top || {},
      mt = M(tp.c || '#fff', tp.p, tp.c2, 0.75, 2, 1);
    /* top */
    const tops = {
      halter: [
        [0.2, -0.1],
        [0.182, 0.0],
        [0.16, 0.12],
        [0.14, 0.24],
        [0.104, 0.33],
        [0.06, 0.385],
      ],
      tank: [
        [0.136, 0.0],
        [0.128, 0.09],
        [0.121, 0.2],
        [0.128, 0.285],
        [0.11, 0.335],
      ],
      tee: [
        [0.156, -0.07],
        [0.142, 0.06],
        [0.13, 0.2],
        [0.13, 0.3],
        [0.095, 0.365],
        [0.058, 0.39],
      ],
      blouse: [
        [0.134, -0.01],
        [0.134, 0.08],
        [0.14, 0.2],
        [0.136, 0.3],
        [0.095, 0.368],
        [0.058, 0.395],
      ],
      knit: [
        [0.128, -0.08],
        [0.158, -0.05],
        [0.156, 0.08],
        [0.152, 0.22],
        [0.138, 0.315],
        [0.098, 0.375],
        [0.062, 0.398],
      ],
      corset: [
        [0.136, -0.02],
        [0.133, 0.05],
        [0.11, 0.17],
        [0.126, 0.265],
        [0.122, 0.295],
      ],
      towel: [
        [0.17, -0.36],
        [0.158, -0.2],
        [0.15, 0],
        [0.142, 0.18],
        [0.138, 0.27],
        [0.128, 0.285],
      ],
      gown: [
        [0.235, -0.56],
        [0.21, -0.4],
        [0.175, -0.15],
        [0.145, 0.05],
        [0.132, 0.2],
        [0.13, 0.3],
        [0.1, 0.35],
      ],
      dress: [
        [0.138, -0.02],
        [0.134, 0.05],
        [0.113, 0.17],
        [0.127, 0.28],
        [0.102, 0.355],
        [0.058, 0.392],
      ],
    };
    const deep = { halter: 0.09, towel: 0.02, gown: 0.09 }[tp.k] ?? 0.012;
    if (tops[tp.k]) this.put(foldGeo(tops[tp.k], tp.k === 'halter' ? 11 : 9, deep), mt, S);
    const trim = o.trim || tp.c2 || '#fff';
    if (tp.k === 'halter') {
      const rb = new T.MeshStandardMaterial({
        color: o.ribbon || '#17161a',
        roughness: 0.3,
        side: T.DoubleSide,
        envMapIntensity: 1.1,
      });
      const b = this.put(new T.CylinderGeometry(0.055, 0.062, 0.055, 32, 1, true), rb, S, 0, 0.405, 0);
      b.scale.z = 0.88;
      const a = [
          [0.05, 0.405, 0.045],
          [0.1, 0.36, 0.1],
          [0.12, 0.22, 0.14],
          [0.1, 0.06, 0.165],
          [0.115, -0.12, 0.175],
        ],
        c = [
          [0.05, 0.405, 0.05],
          [0.125, 0.35, 0.095],
          [0.15, 0.2, 0.13],
          [0.16, 0.02, 0.155],
          [0.155, -0.2, 0.165],
        ];
      this.put(ribbonGeo(a, 0.03), rb, S);
      this.put(ribbonGeo(c, 0.028), rb, S);
      const l = this.put(bowGeo(false), rb, S, 0.07, 0.398, 0.082);
      l.scale.setScalar(0.088);
      l.rotation.set(0, 0.35, -0.12);
    }
    if (tp.strap)
      for (const s of [-1, 1])
        this.put(
          new T.TubeGeometry(
            new T.CatmullRomCurve3([V(s * 0.075, 0.29, 0.08), V(s * 0.088, 0.36, 0.03), V(s * 0.075, 0.3, -0.075)]),
            14,
            0.007,
            6,
          ),
          M(tp.strap),
          S,
        );
    if (o.collar) {
      const g = foldGeo(
        [
          [0.13, 0.335],
          [0.1, 0.37],
          [0.056, 0.4],
        ],
        14,
        0.09,
      );
      this.put(g, M(o.collar, 'lace', '#fff', 0.8, 4, 1), S);
    }
    if (o.bow) {
      const l = this.put(bowGeo(), M(o.bow, null, null, 0.35), S, 0, 0.362, 0.098);
      l.scale.setScalar(0.068);
      l.rotation.x = -0.38;
    }
    /* sleeves */
    const sl = o.sleeve,
      ms = sl && M(sl.c || tp.c || '#fff', sl.p ?? tp.p, sl.c2 || tp.c2, 0.75, 1, 1);
    if (sl)
      for (const [a, e] of [
        [this.aL, this.eL],
        [this.aR, this.eR],
      ]) {
        if (sl.k === 'puff') {
          const q = this.put(new T.SphereGeometry(0.068, 20, 16), ms, a, 0, -0.05, 0);
          q.scale.set(1, 1.05, 0.95);
          this.put(new T.TorusGeometry(0.039, 0.009, 8, 20), M(trim), a, 0, -0.108, 0).rotation.x = PI / 2;
        }
        if (sl.k === 'short') this.put(limbGeo(0.052, 0.05, 0.1), ms, a);
        if (sl.k === 'long' || sl.k === 'bell') {
          this.put(limbGeo(0.051, 0.045, 0.2), ms, a);
          this.put(
            sl.k === 'bell'
              ? foldGeo(
                  [
                    [0.078, -0.19],
                    [0.055, -0.1],
                    [0.042, 0],
                  ],
                  8,
                  0.08,
                  [0, PI * 2],
                  1,
                )
              : limbGeo(0.044, 0.04, 0.145),
            ms,
            e,
          );
        }
      }
    /* skirt or trousers */
    const b = o.skirt;
    if (b) {
      const L = b.len ?? 0.3,
        f = b.flare ?? 0.2,
        g = foldGeo(
          [
            [f, -L],
            [f * 0.93, -L * 0.7],
            [lerp(0.14, f, 0.5), -L * 0.35],
            [0.143, -0.03],
            [0.137, 0.05],
            [0.12, 0.1],
          ],
          b.folds ?? 12,
          b.depth ?? 0.07,
        );
      this.bottom = this.put(g, M(b.c, b.p, b.c2, 0.75, b.rx || 4, b.ry || 1), H);
      this.bottom.userData.L = L;
      if (b.hem) {
        const h = this.put(
          foldGeo(
            [
              [f * 1.06, -L - 0.035],
              [f * 0.99, -L + 0.012],
            ],
            b.folds ?? 12,
            b.depth ?? 0.07,
          ),
          M(b.hem, 'lace', '#fff', 0.8, 8, 1),
          H,
        );
        this.bottom.userData.hem = h;
      }
      if (b.belt) {
        const q = this.put(new T.CylinderGeometry(0.14, 0.143, 0.03, 32, 1, true), M(b.belt, null, null, 0.4), H, 0, 0.06, 0);
        q.scale.z = 0.86;
      }
    }
    if (o.pants) {
      const m = M(o.pants.c, o.pants.p, o.pants.c2),
        w = o.pants.w ?? 1;
      for (const [l, k] of [
        [this.lL, this.kL],
        [this.lR, this.kR],
      ]) {
        this.put(limbGeo(0.072, 0.055 * w, 0.34), m, l);
        this.put(limbGeo(0.055 * w, 0.05 * w * (o.pants.flare || 1), o.pants.short ? 0.01 : 0.27), m, k);
      }
      const q = this.put(
        new T.LatheGeometry(
          [
            [0.001, -0.13],
            [0.05, -0.12],
            [0.096, -0.085],
            [0.124, -0.03],
            [0.13, 0.03],
            [0.12, 0.1],
          ].map(p => new T.Vector2(...p)),
          30,
        ),
        m,
        H,
      );
      q.scale.z = 0.72;
    }
    /* tights and shoes */
    if (o.legs) {
      const m = M(o.legs.c, o.legs.p, o.legs.c2, 0.6, 1, 1);
      if (m.map) {
        m.map = m.map.clone();
        m.map.offset.x = 0.27;
        m.map.needsUpdate = true;
      }
      const lo = o.legs.k === 'sock';
      for (const [l, k] of [
        [this.lL, this.kL],
        [this.lR, this.kR],
      ]) {
        if (!lo) this.put(limbGeo(0.0595, 0.0475, 0.34), m, l);
        const q = this.put(limbGeo(lo ? 0.047 : 0.0475, 0.0335, 0.33), m, k);
        if (lo) {
          q.scale.y = 0.96;
          this.put(new T.TorusGeometry(0.046, 0.008, 8, 20), m, k, 0, -0.03, 0).rotation.x = PI / 2;
        }
      }
    }
    const sh = o.shoes;
    if (sh) {
      const m = M(sh.c, null, null, 0.28),
        sole = M(sh.sole || '#2a2023', null, null, 0.6);
      for (const k of [this.kL, this.kR]) {
        const f = this.put(new T.SphereGeometry(0.05, 20, 16), m, k, 0, -0.352, 0.03);
        f.scale.set(0.9, 0.68, 1.5);
        const q0 = this.put(new T.CylinderGeometry(0.046, 0.046, 0.014, 20), sole, k, 0, -0.381, 0.03);
        q0.scale.z = 1.55;
        if (sh.k === 'boot') this.put(limbGeo(0.05, 0.043, 0.2), m, k, 0, -0.13, 0);
        else if (sh.k === 'jane') {
          this.put(new T.TorusGeometry(0.037, 0.008, 6, 18), m, k, 0, -0.312, 0.008).rotation.x = PI / 2 - 0.2;
        } else if (sh.k === 'fluffy') {
          const q = this.put(new T.SphereGeometry(0.05, 12, 10), M(shade(sh.c, 0.4)), k, 0, -0.335, 0.05);
          q.scale.set(1, 0.6, 0.7);
        }
      }
    }
    /* outer layer and apron */
    if (o.outer) {
      const u = o.outer,
        m = M(u.c, u.p, u.c2, 0.7, 2, 1);
      this.put(
        foldGeo(
          [
            [0.178 + Math.max(0, -(u.len ?? -0.14) - 0.06) * 0.52, u.len ?? -0.14],
            [0.168, 0.05],
            [0.16, 0.2],
            [0.146, 0.315],
            [0.1, 0.375],
            [0.07, 0.402],
          ],
          8,
          0.03,
          [0.42, PI * 2 - 0.84],
        ),
        m,
        S,
      );
      for (const [a, e] of [
        [this.aL, this.eL],
        [this.aR, this.eR],
      ]) {
        this.put(limbGeo(0.06, 0.052, 0.2), m, a);
        this.put(limbGeo(0.051, 0.047, 0.14), m, e);
        if (u.cuff) this.put(new T.TorusGeometry(0.046, 0.014, 8, 20), M(u.cuff), e, 0, -0.15, 0).rotation.x = PI / 2;
      }
      if (u.fur)
        this.put(new T.TorusGeometry(0.085, 0.034, 10, 28, PI * 1.66), M(u.fur, null, null, 1), S, 0, 0.375, -0.005).rotation.set(
          PI / 2,
          0,
          PI * 0.67 + PI,
        );
    }
    if (o.apron) {
      const m = M(o.apron, 'dots', '#fff', 0.8, 3, 1);
      this.put(
        foldGeo(
          [
            [0.235, -0.34],
            [0.2, -0.2],
            [0.142, 0],
            [0.131, 0.09],
            [0.14, 0.2],
            [0.13, 0.27],
          ],
          8,
          0.04,
          [-0.95, 1.9],
        ),
        m,
        S,
      );
    }
    /* hair */
    const h = o.hair || {};
    this.hair.down.visible = h.k !== 'up' && h.k !== 'towel';
    this.hair.up.visible = h.k === 'up';
    if (h.k === 'towel') {
      const m = M(h.c || '#fbeff0', null, null, 0.95);
      const q = this.put(new T.SphereGeometry(1.09, 32, 22, 0, PI * 2, 0, PI * 0.47), m, this.head, 0, 0.1, -0.1);
      q.rotation.x = -0.28;
      q.scale.set(1.03, 1.02, 1.08);
      this.put(new T.TorusGeometry(0.35, 0.2, 12, 24), m, this.head, 0, 1.12, -0.25).rotation.x = PI / 2 - 0.2;
      this.put(new T.SphereGeometry(0.34, 16, 12), m, this.head, 0, 1.2, -0.28);
      this.put(new T.TorusGeometry(1.02, 0.07, 10, 40), m, this.head, 0, 0.3, -0.06).rotation.x = PI / 2 - 0.42;
    }
    if (h.bow) {
      const m = M(h.bow, null, null, 0.3);
      const q = this.put(bowGeo(!h.side), m, this.head, h.side ? 0.66 : 0, h.side ? 0.84 : 1.1, h.side ? 0.34 : -0.12);
      q.scale.setScalar(h.side ? 0.36 : 0.56);
      q.rotation.set(h.side ? -0.3 : -0.18, h.side ? 0.5 : 0, h.side ? -0.62 : 0);
      if (!h.side) q.scale.z = 0.5;
    }
    if (h.beret) {
      const m = M(h.beret, null, null, 0.95);
      const q = this.put(new T.SphereGeometry(0.86, 32, 18), m, this.head, 0.16, 0.92, -0.12);
      q.scale.set(1.12, 0.42, 1.08);
      q.rotation.set(-0.1, 0, -0.24);
      this.put(new T.CylinderGeometry(0.03, 0.04, 0.14, 8), m, this.head, 0.27, 1.32, -0.14);
    }
    this.applySit(this.sitK || 0);
  }
  applySit(k) {
    const b = this.bottom;
    if (!b) return;
    for (const q of [b, b.userData.hem])
      if (q) {
        q.rotation.x = -k * 0.1;
        q.scale.set(1 + k * 0.2, 1 - k * clamp(1 - 0.1 / b.userData.L, 0.5, 0.85), 1 + k * 0.72);
        q.position.z = k * 0.085;
      }
  }
  setPose(p, act = '') {
    this.pose = POSES[p] ? p : 'stand';
    this.act = act;
  }
  hold(name) {
    for (const k in this.props) this.props[k].visible = k === name;
  }
  face(expr, look = 0) {
    this.expr = expr;
    this.look = look;
  }
  update(dt) {
    this.t += dt;
    const t = this.t,
      p = POSES[this.pose],
      c = this.cur,
      k = this.snap ? 1 : 1 - Math.exp(-dt * 7);
    this.snap = false;
    const add = {
      aL: [0, 0, 0],
      aR: [0, 0, 0],
      eL: [0, 0, 0],
      eR: [0, 0, 0],
      lL: [0, 0, 0],
      lR: [0, 0, 0],
      kL: [0, 0, 0],
      kR: [0, 0, 0],
      sp: [Math.sin(t * 1.6) * 0.012, 0, 0],
      hd: [Math.sin(t * 0.9) * 0.02, Math.sin(t * 0.47) * 0.09, Math.sin(t * 0.63) * 0.035],
    };
    let by = 0;
    const S = Math.sin,
      a = this.act;
    if (this.pose === 'walk') {
      const w = S(t * 9);
      add.lL[0] = w * 0.55;
      add.lR[0] = -w * 0.55;
      add.kL[0] = clamp(-Math.cos(t * 9)) * 0.7;
      add.kR[0] = clamp(Math.cos(t * 9)) * 0.7;
      add.aL[0] = -w * 0.45;
      add.aR[0] = w * 0.45;
      by = Math.abs(Math.cos(t * 9)) * 0.025;
    } else if (this.pose === 'type') {
      add.eL[0] = S(t * 13) * 0.07;
      add.eR[0] = S(t * 11 + 1) * 0.07;
    } else if (this.pose === 'keys') {
      add.eL[0] = S(t * 6) * 0.12;
      add.eR[0] = S(t * 6 + 2) * 0.12;
      add.aR[2] = S(t * 1.3) * 0.14;
      add.sp[2] = S(t * 3) * 0.04;
      add.hd[0] += S(t * 6) * 0.05;
      by = Math.abs(S(t * 3)) * 0.008;
    } else if (this.pose === 'cook') {
      add.aR[2] = Math.cos(t * 3.4) * 0.1;
      add.eR[0] = S(t * 3.4) * 0.12;
    } else if (this.pose === 'dance') {
      const b = t * 7.2;
      by = Math.abs(S(b / 2)) * 0.06;
      add.aL = [S(b / 2) * 0.35, 0, S(b / 4) * 0.3];
      add.aR = [-S(b / 2) * 0.6, 0, -S(b / 4) * 0.3];
      add.eR[0] = S(b) * 0.3;
      add.sp = [S(b) * 0.05, S(b / 4) * 0.25, S(b / 2) * 0.1];
      add.hd = [S(b) * 0.1, 0, S(b / 2) * 0.14];
      add.lL = [-0.12 - clamp(S(b / 2)) * 0.35, 0, 0.1];
      add.kL[0] = 0.2 + clamp(S(b / 2)) * 0.6;
      add.lR = [-0.12 - clamp(-S(b / 2)) * 0.35, 0, -0.1];
      add.kR[0] = 0.2 + clamp(-S(b / 2)) * 0.6;
    } else if (this.pose === 'hair') add.eL[0] = S(t * 2.4) * 0.22;
    else if (this.pose === 'guitar') {
      add.eR[0] = S(t * 7) * 0.1;
      add.sp[2] = S(t * 1.8) * 0.04;
    } else if (this.pose === 'floor') {
      add.aR[0] = S(t * 2.1) * 0.12;
      add.eR[2] = S(t * 2.6) * 0.14;
    } else if (this.pose === 'cup' || this.pose === 'cupstand') {
      const s = ease(clamp(S(t * 0.55) * 2.2 - 1.1));
      add.eR[0] = -s * 0.42;
      add.aR[0] = -s * 0.28;
      add.hd[0] -= s * 0.08;
    } else if (this.pose === 'sleep') {
      add.hd = ZERO;
      add.sp = [S(t * 1.1) * 0.02, 0, 0];
    }
    for (const n of ['aL', 'aR', 'eL', 'eR', 'lL', 'lR', 'kL', 'kR', 'sp', 'hd']) {
      let g = p[n] || ZERO;
      if (typeof g === 'number') g = [g, 0, 0];
      for (let i = 0; i < 3; i++) c[n][i] += (g[i] - c[n][i]) * k;
      const o = { sp: this.spine, hd: this.neck }[n] || this[n];
      o.rotation.set(c[n][0] + add[n][0], c[n][1] + add[n][1], c[n][2] + add[n][2]);
    }
    const ty = p.sit ? (this.seat ?? 0.44) - HIP + 0.06 : p.floor ? -HIP + 0.075 : 0;
    c.y += (ty - c.y) * k;
    this.turn.position.y = c.y + by;
    this.sitK = lerp(this.sitK || 0, p.sit || p.floor ? 1 : 0, k);
    this.applySit(this.sitK);
    const hid = this.pose === 'sleep' || this.pose === 'tub';
    if (this.lL.visible === hid) this.lL.visible = this.lR.visible = !hid;
    this.blink -= dt;
    if (this.blink < -0.13) this.blink = 1.6 + Math.random() * 3.6;
    const e = this.expr === 'open' && this.blink < 0 ? 'sleep' : this.expr,
      lk = this.expr === 'open' ? this.look : 0,
      m = faceTex(e, lk);
    if (this.faceMat.map !== m) this.faceMat.map = m;
  }
}
function makeProps() {
  const mats = {
      matte: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, envMapIntensity: 0.6 }),
      glow: new T.MeshBasicMaterial({ vertexColors: true }),
    },
    P = {},
    mk = (n, f) => {
      const b = new Batch();
      f(b);
      P[n] = b.finish(mats);
    };
  mk('mug', b => {
    b.at(
      0,
      -0.02,
      0.03,
      () => {
        b.cyl(0.03, 0.024, 0.055, '#fff6f3', 0, -0.03, 0);
        b.cyl(0.026, 0.026, 0.004, '#6b3f2c', 0, 0.023, 0);
        b.torus(0.018, 0.006, '#fff6f3', 0.034, -0.002, 0);
      },
      0,
      1,
      1.5,
    );
  });
  mk('book', b =>
    b.at(
      0.1,
      -0.02,
      0.03,
      () => {
        for (const s of [-1, 1]) {
          b.at(
            s * 0.052,
            0,
            0,
            () => {
              b.box(0.1, 0.012, 0.15, '#7b2338', 0, 0, 0, { r: 0.003 });
              b.box(0.092, 0.014, 0.14, '#fff8ee', 0, 0.01, 0, { r: 0.003 });
            },
            0,
            1,
            0,
            s * 0.22,
          );
        }
      },
      0,
      1,
      2.3,
    ),
  );
  mk('phone', b =>
    b.at(
      0,
      -0.03,
      0.012,
      () => {
        b.box(0.05, 0.1, 0.009, '#e9a6ae', 0, -0.05, 0, { r: 0.004 });
        b.box(0.008, 0.008, 0.004, '#332a2c', 0.014, 0.03, 0.006, { r: 0 });
      },
      0,
      1,
      PI,
    ),
  );
  mk('brush', b =>
    b.at(
      0,
      -0.02,
      0.03,
      () => {
        b.box(0.018, 0.1, 0.012, '#d8a94e', 0, -0.06, 0, { r: 0.005 });
        b.box(0.042, 0.06, 0.016, '#d8a94e', 0, 0.03, 0, { r: 0.007 });
        b.box(0.034, 0.05, 0.014, '#2b2024', 0, 0.035, 0.012, { r: 0.003 });
      },
      0,
      1,
      2,
    ),
  );
  mk('spoon', b =>
    b.at(
      0,
      -0.02,
      0.03,
      () => {
        b.cyl(0.006, 0.006, 0.17, '#b98252', 0, -0.12, 0);
        b.sph(0.02, '#b98252', 0, -0.13, 0, { sz: 0.5 });
      },
      0,
      1,
      0.5,
    ),
  );
  mk('scissors', b =>
    b.at(0, -0.03, 0.02, () => {
      for (const s of [-1, 1]) {
        b.torus(0.016, 0.005, '#d8a94e', s * 0.017, 0, 0);
        b.box(0.008, 0.075, 0.004, '#cfd3d8', s * 0.006, -0.09, 0, { r: 0, rz: s * 0.12 });
      }
    }),
  );
  mk('camera', b =>
    b.at(0, -0.03, 0.03, () => {
      b.box(0.1, 0.065, 0.04, '#2a2628', 0, -0.03, 0);
      b.cyl(0.024, 0.024, 0.03, '#55494c', 0, -0.015, 0.03, { rx: PI / 2 });
      b.box(0.03, 0.018, 0.03, '#d9b25f', 0, 0.033, 0);
    }),
  );
  mk('dress', b =>
    b.at(
      0,
      0.02,
      0.05,
      () => {
        b.torus(0.03, 0.006, '#d8a94e', 0, -0.075, 0, { arc: PI * 1.5 });
        b.box(0.2, 0.012, 0.012, '#d8a94e', 0, -0.14, 0, { r: 0.004 });
        b.geo(
          foldGeo(
            [
              [0.2, -0.62],
              [0.15, -0.4],
              [0.095, -0.2],
              [0.1, -0.06],
              [0.05, 0],
            ],
            9,
            0.1,
            [0, PI * 2],
            0.36,
          ),
          '#7c2d3d',
          { y: -0.14 },
        );
        b.box(0.1, 0.03, 0.05, '#fff6ee', 0, -0.17, 0.02, { r: 0.01 });
      },
      0,
      1,
      1.9,
    ),
  );
  mk('guitar', b =>
    b.at(
      -0.02,
      0.07,
      0.17,
      () => {
        b.sph(0.115, '#a9592f', -0.05, 0, 0, { sz: 0.26 });
        b.sph(0.088, '#a9592f', 0.075, 0.0, 0, { sz: 0.3 });
        b.cyl(0.03, 0.03, 0.004, '#3a1c12', 0.03, 0, 0.03, { rx: PI / 2 });
        b.box(0.36, 0.03, 0.016, '#5b3020', 0.3, -0.015, 0.012, { r: 0.004 });
        b.box(0.07, 0.045, 0.016, '#3a1c12', 0.5, -0.022, 0.012, { r: 0.004 });
        b.box(0.02, 0.05, 0.012, '#3a1c12', -0.08, -0.025, 0.03, { r: 0.002 });
      },
      0,
      1,
      -0.12,
      0.42,
    ),
  );
  return P;
}
