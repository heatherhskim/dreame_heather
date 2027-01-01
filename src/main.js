{
  const $ = id => document.getElementById(id),
    calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const JS = v => JSON.parse(JSON.stringify(v));
  /* The same code runs in two places: as the app, and as a page inside Claude, where she can ask Claude directly. */
  const inClaude = typeof window.claude?.use === 'function';
  let cfg = { ...START },
    day,
    scrub = null,
    playing = false,
    custom = null,
    tab = '',
    drafts = {},
    busy = '',
    mind = { notes: [], log: [] }, // what she remembers, and what was said
    fresh = null, // the newest taste, with a way back
    shelf = null, // where pictures are kept inside Claude
    show = null, // a new outfit she is showing off, and until when
    sampleFn;
  const stop = m => {
    $('load').textContent = m;
  };

  /* ---------- saved things ---------- */
  const store = {
    db: null,
    local(k, v) {
      try {
        if (v === undefined) return JSON.parse(localStorage.getItem('aih-' + k) || 'null');
        localStorage.setItem('aih-' + k, JSON.stringify(v));
      } catch {
        return null;
      }
    },
    async put(path, v) {
      this.local(path, v);
      if (this.db)
        try {
          await this.db.doc(path).set(JS(v));
        } catch {
          toast('저장은 이 브라우저에만 됐어.');
        }
    },
    async get(path) {
      if (!this.db) return null;
      try {
        const s = await this.db.doc(path).get();
        return s.exists ? JS(s.data()) : null;
      } catch {
        return null;
      }
    },
  };
  /* The app keeps only what was changed in it, so a new heather.js still reaches someone who picked another house. */
  const changes = () =>
    Object.fromEntries(Object.entries(cfg).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(START[k])));
  const saveCfg = () => store.put('app/cfg', inClaude ? { ...cfg, pins: cfg.pins.filter(p => p.id) } : changes()),
    saveDay = () => store.put('days/' + day.key, day),
    saveMind = () => store.put('mind/talk', mind);

  /* ---------- time ---------- */
  function now() {
    const c = CITIES[cfg.city],
      d = new Date(),
      k = clockIn(c.tz, d),
      m = scrub ?? k.min;
    return { key: k.key, m, real: k.min, city: c, date: new Date(d.getTime() + (m - k.min) * 6e4) };
  }

  /* ---------- days written ahead ---------- */
  /* The app can't ask Claude. It reads the day Claude wrote into days/<date>.json, as long as her lists are still the ones in heather.js. */
  const written = {},
    asked = {};
  const changedLists = () => [...LISTS, 'city'].some(k => cfg[k] !== START[k]);
  async function fetchWritten(k) {
    let d;
    try {
      const r = await fetch(`days/${k}.json`);
      if (r.ok) store.local('written', { k, d: (d = await r.json()) });
    } catch {
      const last = store.local('written'); // offline: the day is still the one she started
      if (last?.k === k) d = last.d;
    }
    return (written[k] = d ? cleanDay(d, k, cfg) : null); // not written yet: the lists make the day
  }
  async function readWritten(k) {
    if (inClaude || changedLists() || !location.protocol.startsWith('http')) return null;
    return (asked[k] ??= fetchWritten(k)); // whoever asks while it is still on its way waits for the same answer
  }

  /* ---------- pictures on the moodboard ---------- */
  /* Inside Claude they are kept with the page; in the app they stay in this browser. The newest four hang in the bedroom. */
  const pictureOf = p => (p.id ? '/_blob/' + p.id : p.data);
  const loaded = new Map();
  function loadPicture(p) {
    const src = pictureOf(p);
    if (!loaded.has(src))
      loaded.set(
        src,
        new Promise(done => {
          const i = new Image();
          i.onload = () => done(i);
          i.onerror = () => done(null);
          i.src = src;
        }),
      );
    return loaded.get(src);
  }
  async function hangPins() {
    const h = house,
      pictures = await Promise.all(cfg.pins.slice(-FRAMES.length).reverse().map(loadPicture));
    if (h === house) h.hang(pictures.filter(Boolean));
  }
  async function shrink(file, max) {
    const url = URL.createObjectURL(file);
    try {
      const i = new Image();
      i.src = url;
      await i.decode();
      const k = Math.min(1, max / Math.max(i.naturalWidth, i.naturalHeight)),
        c = document.createElement('canvas');
      c.width = Math.round(i.naturalWidth * k);
      c.height = Math.round(i.naturalHeight * k);
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      return c;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  const asBlob = c => new Promise(done => c.toBlob(done, 'image/jpeg', 0.85));
  async function keepPicture(canvas, blob, from) {
    const p = { from };
    if (shelf)
      try {
        p.id = (await shelf.upload(blob)).id;
      } catch {
        toast('사진을 저장하지 못했어. 이번에만 걸어둘게.');
      }
    if (!p.id) p.data = canvas.toDataURL('image/jpeg', 0.8);
    cfg.pins = [...cfg.pins, p].slice(-12);
    hangPins();
    return p;
  }
  function unpin(p) {
    cfg.pins = cfg.pins.filter(x => x !== p);
    if (p.id) shelf?.delete(p.id).catch(() => {});
    hangPins();
  }

  /* ---------- stage ---------- */
  let R3;
  try {
    R3 = new T.WebGLRenderer({ canvas: $('c'), antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    stop('이 브라우저에선 3D 화면을 켤 수 없어. 다른 브라우저로 열어줘.');
    throw new Error('no webgl');
  }
  R3.shadowMap.enabled = true;
  R3.shadowMap.type = T.PCFSoftShadowMap;
  R3.setClearColor(0, 0);
  const S = new T.Scene(),
    cam = new T.PerspectiveCamera(26, 1, 0.5, 160),
    E = new T.Scene();
  E.background = new T.Color('#9a8c8c');
  for (const [x, y, z, w, h, i] of [
    [0, 6, 2, 8, 5, 4],
    [-7, 2, 3, 3, 7, 2.2],
    [7, 1, 3, 3, 7, 1.5],
  ]) {
    const q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i), side: T.DoubleSide }));
    q.position.set(x, y, z);
    q.lookAt(0, 0, 0);
    E.add(q);
  }
  S.environment = new T.PMREMGenerator(R3).fromScene(E, 0.04).texture;
  const hemi = new T.HemisphereLight('#fff6f2', '#e6bdb2', 1.15),
    sun = new T.DirectionalLight('#fff0e0', 1.5),
    lampL = new T.PointLight('#ffc98f', 0, 7.5, 1.6),
    faceL = new T.PointLight('#ffe3cf', 0, 3.4, 1.5);
  S.add(hemi, sun, sun.target, lampL, faceL);
  sun.target.position.set(0, 4.6, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 50 });
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.03;
  let house;
  const styleNow = () => (cfg.house === 'custom' && custom ? custom : STYLES[cfg.house] || STYLES.romantic);
  function build() {
    if (house) {
      S.remove(house.group);
      house.dispose();
    }
    house = buildHouse(styleNow());
    S.add(house.group);
    hangPins();
    lightAt = -1;
  }
  const doll = new Doll();
  S.add(doll.root);

  /* little burst when she changes clothes */
  const bits = new T.InstancedMesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial(), 30);
  bits.frustumCulled = false;
  bits.visible = false;
  S.add(bits);
  const bv = [];
  for (let i = 0; i < 30; i++) {
    bits.setColorAt(i, new T.Color(['#ffffff', '#f3b9bf', '#17161a', '#f0cf85'][i % 4]));
    bv.push(V(0, 0, 0));
  }
  let bt = 9,
    bo = V(0, 0, 0);
  const poof = p => {
    bt = 0;
    bo.copy(p);
    bv.forEach(v =>
      v
        .set(Math.random() - 0.5, Math.random() - 0.3, Math.random() * 0.7)
        .normalize()
        .multiplyScalar(0.7 + Math.random() * 0.7),
    );
  };
  const mm = new T.Matrix4();
  const drawBits = dt => {
    bt += dt;
    bits.visible = bt < 0.8;
    if (!bits.visible) return;
    const k = bt / 0.8;
    bv.forEach((v, i) => {
      const s = (1 - k) * 1.3;
      bits.setMatrixAt(
        i,
        mm.compose(
          V(bo.x + v.x * ease(k) * 1.1, bo.y + 0.9 + v.y * ease(k) * 1.1 - k * k * 0.4, bo.z + v.z * ease(k)),
          new T.Quaternion(),
          V(s, s, s),
        ),
      );
    });
    bits.instanceMatrix.needsUpdate = true;
  };

  /* ---------- moving around the house ---------- */
  let cur = null,
    steps = [],
    worn = '',
    roomNow = 'bedroom';
  const spotPos = a => {
    const s = SPOTS[ACTS[a].at],
      q = ROOMS[s.room];
    return V(q.x + s.x, q.y + (s.lie || 0), s.z);
  };
  const wearKey = a =>
    (ACTS[a].wear || 'day') +
    '|' +
    (ACTS[a].wear && ACTS[a].wear !== 'apron' ? '' : day.look.name + JSON.stringify(day.look.top));
  function dress(a) {
    const k = wearKey(a);
    if (k === worn) return false;
    worn = k;
    doll.wear(wearFor(a, day.look));
    return true;
  }
  function settle(a) {
    const A = ACTS[a],
      s = SPOTS[A.at];
    roomNow = s.room;
    doll.root.position.copy(spotPos(a));
    doll.seat = s.seat;
    doll.root.rotation.z = s.lie ? PI / 2 : 0;
    doll.turn.rotation.y = s.lie ? 0 : (s.r || 0) + (A.turn || 0);
    doll.setPose(A.pose, a);
    doll.face(A.ex || 'open', 0);
    doll.hold(A.hold);
    house.blanket.visible = !!s.lie;
  }
  function go(b, fast) {
    const a = b.act,
      same = cur && cur.act === a;
    const from = cur;
    cur = b;
    steps = [];
    if (fast || !from) {
      dress(a);
      settle(a);
      doll.snap = true;
      if (fast && !same) poof(spotPos(a));
      return;
    }
    if (same) {
      dress(a);
      return;
    }
    const p0 = doll.root.position.clone(),
      r0 = ROOMS[SPOTS[ACTS[from.act].at].room],
      s1 = SPOTS[ACTS[a].at],
      r1 = ROOMS[s1.room],
      p1 = spotPos(a);
    doll.root.rotation.z = 0;
    house.blanket.visible = false;
    doll.hold(null);
    doll.face('open', 0);
    p0.y = r0.y;
    if (SPOTS[ACTS[from.act].at].lie) {
      p0.x = r0.x + 0.1;
      p0.z = 0.55;
    }
    doll.root.position.copy(p0);
    const front = 1.12;
    if (p0.distanceTo(p1) > 0.3) {
      const o0 = SPOTS[ACTS[from.act].at].out,
        x0 = o0 === undefined ? p0.x : r0.x + o0,
        x1 = s1.out === undefined ? p1.x : r1.x + s1.out,
        W3 = (x, y, z) => steps.push({ k: 'walk', to: V(x, y, z) });
      if (o0 !== undefined) W3(x0, r0.y, p0.z);
      W3(x0, r0.y, front);
      if (r0 !== r1) steps.push({ k: 'hop', to: V(clamp(x1, r1.x - 1.9, r1.x + 1.9), r1.y, front), act: a });
      W3(x1, r1.y, front);
      if (s1.out !== undefined) W3(x1, r1.y, p1.z);
      W3(p1.x, r1.y, p1.z);
    }
    steps.push({ k: 'end', act: a });
  }
  const turnTo = (r, dt) => {
    let d = r - doll.turn.rotation.y;
    while (d > PI) d -= 2 * PI;
    while (d < -PI) d += 2 * PI;
    doll.turn.rotation.y += d * (1 - Math.exp(-dt * 10));
  };
  function move(dt) {
    const s = steps[0];
    if (!s) return;
    const p = doll.root.position,
      v = playing ? 4.2 : 1.9;
    if (s.k === 'walk') {
      doll.setPose('walk');
      const d = s.to.clone().sub(p);
      d.y = 0;
      const l = d.length();
      if (l < 0.04) {
        p.copy(s.to);
        steps.shift();
        return;
      }
      turnTo(Math.atan2(d.x, d.z), dt);
      p.addScaledVector(d.normalize(), Math.min(l, v * dt));
    } else if (s.k === 'hop') {
      if (!s.a) {
        s.a = p.clone();
        s.t = 0;
        s.r = doll.turn.rotation.y;
      }
      s.t += dt / (playing ? 0.6 : 1.15);
      const t = clamp(s.t),
        q = ease(t);
      doll.setPose('dance');
      doll.face('smile');
      p.lerpVectors(s.a, s.to, q);
      p.z += Math.sin(t * PI) * 1.7;
      p.y += Math.sin(t * PI) * 0.55;
      doll.turn.rotation.y = s.r + q * PI * 2;
      if (t > 0.5 && !s.d) {
        s.d = 1;
        if (dress(s.act)) poof(p);
      }
      if (t >= 1) {
        p.copy(s.to);
        doll.face('open');
        steps.shift();
      }
    } else {
      steps.shift();
      if (dress(s.act)) poof(doll.root.position);
      settle(s.act);
      sayAt = clock + 0.8;
    }
  }

  /* ---------- sky, light and the city behind ---------- */
  const SKY = [
    [-14, '#10163a', '#33305f'],
    [-7, '#232a5c', '#8a5a82'],
    [-2, '#5d6fb0', '#f09a86'],
    [3, '#86a6dc', '#ffc9a6'],
    [10, '#9cc4ee', '#fde3d4'],
    [30, '#8cbdf0', '#eaf3fb'],
  ];
  let lightAt = -1,
    night = 0,
    alt = 20,
    skyC = new T.Color();
  const skyline = {
    roofs: () => {
      let d = '',
        r = rng(4),
        x = -20;
      while (x < 1600) {
        const w = 78 + r() * 74,
          h = 58 + r() * 46,
          y = 220 - h,
          k = 24 + r() * 12;
        d += `M${x} 220V${y}L${x + 9} ${y - k}H${x + w - 9}L${x + w} ${y}V220z`;
        for (let i = 0; i < 2; i++)
          if (r() > 0.35) {
            const q = x + 16 + i * (w * 0.45);
            d += `M${q} ${y - k}v-20h15v20z`;
          }
        x += w;
      }
      return d + 'M1180 220C1216 168 1226 96 1231 26h4C1240 96 1250 168 1286 220h-26c-6 -30 -14 -42 -27 -42s-21 12 -27 42z';
    },
    towers: () => {
      let d = '',
        r = rng(8),
        x = 0;
      while (x < 1600) {
        const w = 38 + r() * 56,
          h = 60 + r() * 140;
        d += `M${x} 220V${220 - h}H${x + w}V220z`;
        if (r() > 0.72) d += `M${x + w / 2 - 2} ${220 - h}v-30h4v30z`;
        x += w;
      }
      return d;
    },
    palms: () => {
      let d = 'M0 220V176Q300 130 620 172T1200 150T1600 180V220z',
        r = rng(3);
      for (let i = 0; i < 13; i++) {
        const x = 50 + i * 122 + r() * 46,
          h = 96 + r() * 60,
          y = 220 - h;
        d += `M${x} 220L${x + 2} ${y}h4L${x + 9} 220z`;
        for (const [a, b] of [
          [-34, 14],
          [-26, -10],
          [0, -22],
          [28, -10],
          [36, 14],
        ])
          d += `M${x + 4} ${y}q${a * 0.5} ${b - 16} ${a} ${b}q${-a * 0.5} ${-b * 0.3} ${-a} ${-b}z`;
      }
      return d;
    },
    hills: () =>
      'M0 220V150Q160 90 330 140T640 110T930 138T1230 92T1600 148V220zM760 112l8 -60l5 -26l5 26l8 60zM762 62h22v8h-22z',
  };
  function light(n, force) {
    const a = sunAlt(n.city, n.date);
    if (!force && Math.abs(a - alt) < 0.25 && lightAt >= 0) return;
    lightAt = 1;
    alt = a;
    let i = 0;
    while (i < SKY.length - 2 && a > SKY[i + 1][0]) i++;
    const A = SKY[i],
      B = SKY[i + 1],
      k = clamp((a - A[0]) / (B[0] - A[0])),
      top = mix(A[1], B[1], k),
      low = mix(A[2], B[2], k);
    night = 1 - clamp((a + 8) / 14);
    $('sky').style.background = `linear-gradient(${top},${low} 88%)`;
    $('stars').style.opacity = clamp(night * 1.3 - 0.3);
    $('city').style.color = mix(mix(low, '#5a4a78', 0.34), '#0c0f2b', night * 0.8);
    document.body.classList.toggle('night', night > 0.55);
    hemi.color.set(mix('#fff6f2', '#8f93d6', night));
    hemi.groundColor.set(mix('#e6bdb2', '#5b4a72', night));
    hemi.intensity = lerp(1.15, 0.78, night);
    sun.color.set(mix(a < 9 ? '#ffc79c' : '#fff0e0', '#93a2ea', night));
    sun.intensity = lerp(1.5, 0.5, night);
    const H = (n.m / 1440 - 0.5) * 2;
    sun.position.set(lerp(7, -7, clamp(H * 0.9 + 0.5)), 9.5, 20);
    S.environment && (house.mats.gold.envMapIntensity = lerp(1, 0.6, night));
    for (const q of ['matte', 'cloth', 'satin'])
      house.mats[q].envMapIntensity = { matte: 0.4, cloth: 0.35, satin: 0.8 }[q] * lerp(1, 0.45, night);
    skyC.set(mix(top, low, 0.55));
    house.mats.sky.color.copy(skyC);
    house.mats.glow.color.setScalar(lerp(0.86, 1.25, night));
    doll.faceMat.envMapIntensity = lerp(0.55, 0.3, night);
  }

  /* ---------- the picture on the studio wall ---------- */
  const petals = Array.from({ length: 11 }, (_, i) => ({
    x: 24 + ((i * 67) % 240),
    y: 30 + ((i * 43) % 130),
    r: 13 + ((i * 7) % 17),
    h: [338, 350, 312, 20, 285][i % 5],
    p: i * 0.7,
  }));
  let scT = 0;
  function paint(t, mode) {
    const { ctx: x, tex } = house.screen,
      W = 288,
      H = 192;
    x.globalCompositeOperation = 'source-over';
    if (mode === 'film') {
      const g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#1b2434');
      g.addColorStop(1, '#4b5a66');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      x.fillStyle = '#dfe3d2';
      x.beginPath();
      x.arc(206, 62, 17, 0, 7);
      x.fill();
      x.fillStyle = '#10151c';
      x.beginPath();
      x.moveTo(0, 150);
      x.quadraticCurveTo(90, 120, 180, 142);
      x.quadraticCurveTo(240, 152, W, 132);
      x.lineTo(W, H);
      x.lineTo(0, H);
      x.fill();
      x.fillRect(64, 98, 40, 44);
      x.beginPath();
      x.moveTo(58, 100);
      x.lineTo(84, 74);
      x.lineTo(110, 100);
      x.fill();
      x.fillStyle = `rgba(255,208,120,${0.6 + Math.sin(t * 7) * 0.2})`;
      x.fillRect(79, 110, 9, 12);
      const wx = 130 + ((t * 5) % 70);
      x.fillStyle = '#0b0e13';
      x.fillRect(wx, 128, 5, 15);
      x.beginPath();
      x.arc(wx + 2.5, 125, 4, 0, 7);
      x.fill();
      for (let i = 0; i < 90; i++) {
        x.fillStyle = `rgba(255,255,255,${Math.random() * 0.12})`;
        x.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
      }
      x.fillStyle = '#000';
      x.fillRect(0, 0, W, 20);
      x.fillRect(0, H - 20, W, 20);
    } else if (mode === 'wave' || mode === 'rave') {
      x.fillStyle = mode === 'rave' ? 'rgba(8,6,14,.5)' : '#171320';
      x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'lighter';
      const bt2 = Math.pow(1 - ((t * 2.1) % 1), 3);
      for (let i = 0; i < 32; i++) {
        const h = 12 + Math.abs(Math.sin(t * 3 + i * 0.6) * Math.cos(t * 1.7 + i * 0.23)) * 92 + bt2 * 26;
        x.fillStyle = `hsl(${mode === 'rave' ? 215 + i * 4 : 338 + i * 1.6} 90% ${mode === 'rave' ? 62 : 70}%)`;
        x.fillRect(8 + i * 8.6, H / 2 - h / 2, 4.6, h);
      }
      if (mode === 'rave') {
        x.strokeStyle = `rgba(190,215,255,${0.3 + bt2 * 0.6})`;
        x.lineWidth = 3;
        x.beginPath();
        x.arc(W / 2, H / 2, 24 + (1 - bt2) * 72, 0, 7);
        x.stroke();
      }
    } else {
      const on = mode === 'bloom';
      x.fillStyle = on ? 'rgba(6,4,10,.34)' : '#efe3dc';
      x.fillRect(0, 0, W, H);
      if (on) {
        x.globalCompositeOperation = 'lighter';
        for (const f of petals) {
          const o = 0.5 + 0.5 * Math.sin(t * 0.7 + f.p),
            r = f.r * (0.35 + o);
          for (let i = 0; i < 7; i++) {
            const a = (i / 7) * PI * 2 + t * 0.25 + f.p,
              px = f.x + Math.cos(a) * r * 0.72,
              py = f.y + Math.sin(a) * r * 0.72,
              g = x.createRadialGradient(px, py, 0, px, py, r);
            g.addColorStop(0, `hsla(${f.h} 100% 62% / .34)`);
            g.addColorStop(1, `hsla(${f.h} 100% 50% / 0)`);
            x.fillStyle = g;
            x.fillRect(px - r, py - r, r * 2, r * 2);
          }
          x.fillStyle = 'rgba(255,236,190,.8)';
          x.beginPath();
          x.arc(f.x, f.y, r * 0.16, 0, 7);
          x.fill();
        }
      } else {
        x.fillStyle = 'rgba(120,70,80,.16)';
        x.font = '15px Galmuri11, sans-serif';
        x.textAlign = 'center';
        x.fillText('no signal', W / 2, H / 2 + 5);
      }
    }
    tex.needsUpdate = true;
  }

  /* ---------- camera ---------- */
  let W = 1,
    H = 1,
    follow = calm,
    focus = null,
    yaw = 0,
    pitch = 0,
    yawT = 0,
    pitchT = 0,
    zoom = 1,
    off = [0, 0],
    started = 0;
  const look = V(0, 4.9, 0),
    lookT = V(0, 4.9, 0);
  let dist = 40,
    distT = 40;
  function size() {
    W = innerWidth;
    H = innerHeight;
    R3.setPixelRatio(Math.min(devicePixelRatio || 1, W * H > 1.6e6 ? 1.25 : 1.75));
    R3.setSize(W, H, false);
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
  }
  function camera(dt, snap) {
    const wide = W >= 900,
      sheet = tab && !document.body.classList.contains('clean'),
      clean = document.body.classList.contains('clean'),
      bot = clean ? 0 : $('dock').offsetHeight + 22,
      head = clean ? 0 : 64,
      side = sheet && wide ? $('sheet').offsetWidth + 24 : 0,
      lowS = sheet && !wide ? $('sheet').offsetHeight + 8 : 0;
    if (sheet) $('sheet').style.bottom = $('dock').offsetHeight + (wide ? 30 : 16) + 'px';
    const vw = Math.max(200, W - side),
      vh = Math.max(180, H - bot - lowS - head * 0.6),
      tan = Math.tan((cam.fov * PI) / 360),
      fit = (w, h) => Math.max((h / 2 / tan) * (H / vh), (w / 2 / tan) * (H / vw));
    if (follow || focus) {
      const q = ROOMS[focus || roomNow],
        p = doll.root.position,
        st = (focus || roomNow) === 'studio';
      const hx2 = focus ? q.x : clamp(lerp(q.x, p.x, st ? 0.8 : 0.35), -3.2, 3.2),
        hy = (focus ? q.y : Math.min(q.y, lerp(q.y, p.y, 1))) + (st ? 1.62 : 1.5);
      lookT.set(hx2, hy, 0.2);
      distT = fit(vw / vh < 0.9 ? 3.7 : 5.5, st ? 4.0 : 3.75) / zoom;
    } else {
      lookT.set(0, 5.0, 0);
      distT = fit(vw / vh < 0.9 ? 10.9 : 13.6, 12.7) / zoom;
    }
    const k = snap ? 1 : 1 - Math.exp(-dt * 2.6);
    look.lerp(lookT, k);
    dist += (distT - dist) * k;
    yaw += (yawT - yaw) * (snap ? 1 : 1 - Math.exp(-dt * 5));
    pitch += (pitchT - pitch) * (snap ? 1 : 1 - Math.exp(-dt * 5));
    off[0] += (side / 2 - off[0]) * k;
    off[1] += ((bot + lowS - head * 0.6) / 2 - off[1]) * k;
    const pt = 0.07 + pitch;
    cam.position.set(
      look.x + Math.sin(yaw) * Math.cos(pt) * dist,
      look.y + Math.sin(pt) * dist,
      look.z + Math.cos(yaw) * Math.cos(pt) * dist,
    );
    cam.lookAt(look);
    cam.setViewOffset(W, H, off[0], off[1], W, H);
    $('city').style.transform = `translateX(${-yaw * 90}px)`;
  }

  /* ---------- speech ---------- */
  let clock = 0,
    sayAt = 5,
    sayEnd = 0,
    lastSay = '';
  const hv = V(0, 0, 0);
  function say(t, sec = 4.6) {
    if (!t) return;
    $('say').textContent = t;
    $('say').classList.add('on');
    sayEnd = clock + sec;
    sayAt = sayEnd + 5 + Math.random() * 8;
    lastSay = t;
  }
  function bubble() {
    if (clock > sayEnd) $('say').classList.remove('on');
    if (clock > sayAt && !steps.length && scrub === null && !busy) {
      const L = [cur.say, ...LINES[cur.act]].filter(t => t && t !== lastSay);
      say(L[Math.floor(Math.random() * L.length)]);
    }
    if (!$('say').classList.contains('on')) return;
    doll.head.getWorldPosition(hv);
    hv.y += 0.5;
    hv.project(cam);
    const x = clamp((hv.x * 0.5 + 0.5) * W, 90, W - 90),
      y = clamp((-hv.y * 0.5 + 0.5) * H, 110, H - 60);
    $('say').style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
  }

  /* ---------- words on screen ---------- */
  const el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x !== undefined) e.textContent = x;
    return e;
  };
  let toastT;
  const toast = t => {
    $('toast').textContent = t;
    $('toast').classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => $('toast').classList.remove('on'), 3600);
  };
  const RC = { bedroom: '#e7aeb2', closet: '#c4606c', kitchen: '#a3b68c', bath: '#b7a3d0', studio: '#e0b25a' },
    colorOf = b => (b.act === 'sleep' ? '#3a3352' : RC[SPOTS[ACTS[b.act].at].room]);
  function strip() {
    const s = $('segs');
    s.replaceChildren();
    day.blocks.forEach((b, i) => {
      const e = (day.blocks[i + 1] || { m: 1440 }).m,
        d = el('i');
      d.style.cssText = `left:${b.m / 14.4}%;width:${(e - b.m) / 14.4}%;background:${colorOf(b)}`;
      s.append(d);
    });
  }
  let shown = '';
  function status(n, b) {
    const t = `${n.city.n} ${hm(n.m)}`;
    if ($('when').textContent !== t) $('when').textContent = t;
    const w = `${ROOMS[SPOTS[ACTS[b.act].at].room].name} · ${b.text}`;
    if (shown !== w) {
      shown = w;
      $('what').textContent = w;
      if (tab === 'today') markToday();
    }
    if (document.activeElement !== $('scrub') || scrub === null) $('scrub').value = Math.round(n.m);
    $('scrub').setAttribute('aria-valuetext', `${hm(n.m)}, ${w}`);
    $('mark').style.left = n.m / 14.4 + '%';
    $('back').hidden = scrub === null;
  }
  /* marks what she is doing now; the diary opens once she has sat down to write it */
  const markToday = () => {
    for (const q of $('body').querySelectorAll('li[data-m]')) q.classList.toggle('now', +q.dataset.m === cur.m);
    if (!$('diary')) return;
    const w = day.blocks.findLast?.(b => b.act === 'write') || day.blocks.find(b => b.act === 'write'),
      open = !w || now().m >= w.m;
    $('diary').hidden = !open;
    $('later').hidden = open;
  };
  const btn = (t, fn, c = '', id) => {
    const b = el('button', c, t);
    b.type = 'button';
    if (id) b.id = id;
    b.onclick = fn;
    return b;
  };
  const cross = (label, fn) => {
    const b = btn('×', fn, 'x');
    b.setAttribute('aria-label', label);
    return b;
  };
  /* what one taste turned into, with a way to move it or take it back */
  function newest({ t, back }) {
    const c = el('div', 'card'),
      s = document.createElement('select'),
      row = el('div', 'row');
    for (const k in KINDS) {
      const o = el('option', '', KINDS[k]);
      o.value = k;
      s.append(o);
    }
    s.value = t.kind;
    s.setAttribute('aria-label', '어디에 넣을지');
    s.onchange = () => {
      t.kind = s.value;
      cfg = addTaste(cfg, { ...t, look: null, things: [] });
      saveCfg();
      openTab('me');
    };
    row.append(
      s,
      btn('취소', () => {
        for (const p of cfg.pins) if (!back.cfg.pins.some(q => pictureOf(q) === pictureOf(p))) unpin(p);
        cfg = back.cfg;
        fresh = null;
        saveCfg();
        putOn(back.look, back.why);
        openTab('me');
      }),
    );
    c.append(el('b', '', t.name));
    if (t.look) c.append(el('p', '', `새 옷: ${t.look.name}`));
    if (t.things.length) c.append(el('p', '', `새로 할 일: ${t.things.map(x => x.text).join(', ')}`));
    c.append(row);
    return c;
  }
  const panels = {
    today(B) {
      B.append(
        el(
          'p',
          'lead',
          scrub === null
            ? '지금 이 시간에 진짜로 이렇게 지내고 있어. 시간을 누르면 미리 볼 수 있어.'
            : '미리 보는 중이야. "지금으로"를 누르면 실제 시간으로 돌아가.',
        ),
      );
      if (day.note) {
        const n = el('div', 'note');
        n.append(el('b', '', '진짜 헤더한테'), el('p', '', day.note));
        B.append(n);
      }
      const u = el('ol', 'day');
      day.blocks.forEach(b => {
        const li = el('li');
        li.dataset.m = b.m;
        const q = btn('', () => {
          show = null;
          scrub = b.m + 1;
          playing = false;
          step(true);
        });
        q.append(el('time', '', hm24(b.m)), el('span', '', b.text), el('em', '', ROOMS[SPOTS[ACTS[b.act].at].room].name));
        q.style.setProperty('--c', colorOf(b));
        li.append(q);
        u.append(li);
      });
      B.append(u);
      if (day.diary) {
        const d = el('p', 'diary', day.diary),
          later = el('p', 'hint', '일기는 밤에 써.');
        d.id = 'diary';
        later.id = 'later';
        B.append(el('h3', '', '오늘 일기'), d, later);
      }
      B.append(
        btn(busy === 'day' ? '하루 짜는 중…' : inClaude ? '클로드로 하루 새로 짜기' : '하루 새로 섞기', plan, 'main', 'b-plan'),
      );
      markToday();
    },
    look(B) {
      const l = day.look;
      B.append(el('h3', '', l.name), el('p', 'why', day.why));
      const sw = el('div', 'sw');
      for (const c of [l.top?.c, l.skirt?.c || l.pants?.c, l.outer?.c, l.legs?.c, l.shoes?.c, l.hair?.bow || l.ribbon])
        if (c) {
          const i = el('i');
          i.style.background = c;
          sw.append(i);
        }
      B.append(sw);
      const u = el('ul', 'parts');
      (l.parts || []).forEach(p => u.append(el('li', '', p)));
      B.append(u);
      const on = cfg.liked.includes(l.name),
        no = cfg.disliked.includes(l.name),
        row = el('div', 'row');
      row.append(
        btn('좋아', () => rate(1), on ? 'on' : ''),
        btn('별로', () => rate(0), no ? 'on' : ''),
        btn('다른 거 입어봐', other),
      );
      B.append(row, el('p', 'hint', `좋아와 별로는 기억해뒀다가 ${inClaude ? '다음 날' : '다른'} 옷 고를 때 써.`));
      if (cfg.closet.length) {
        const c = el('div', 'chips');
        for (const q of cfg.closet.slice(-12).reverse())
          c.append(
            btn(
              q.name,
              () => {
                putOn(q, `"${q.from}" 느낌이 당겼어.`);
                openTab('look');
              },
              'chip' + (q.name === l.name ? ' on' : ''),
            ),
          );
        B.append(el('h3', '', '취향에서 나온 옷'), c);
      }
    },
    me(B) {
      const f = el('form', 'ask throw'),
        i = document.createElement('input'),
        go = btn(busy === 'taste' ? '입어보는 중…' : '던지기', null, 'main');
      i.id = 'f-throw';
      i.placeholder = '예: 발레코어, 스튜디오 차리기';
      i.maxLength = 60;
      i.autocomplete = 'off';
      i.value = drafts.throw || '';
      i.setAttribute('aria-label', '요즘 꽂힌 것');
      i.oninput = () => {
        drafts.throw = i.value;
      };
      go.type = 'submit';
      f.append(i, go);
      f.onsubmit = e => {
        e.preventDefault();
        throwIn(i.value.trim());
      };
      const file = document.createElement('input');
      file.type = 'file';
      file.accept = 'image/*';
      file.hidden = true;
      file.id = 'f-pic';
      file.onchange = () => file.files[0] && throwIn(i.value.trim(), file.files[0]);
      B.append(
        el('p', 'lead', '요즘 꽂힌 거 아무거나 던져줘. 옷이든 음악이든 되고 싶은 모습이든, 바로 내 하루에 넣을게.'),
        f,
        btn('사진 던지기', () => file.click(), 'wide', 'b-pic'),
        file,
      );
      if (fresh) B.append(newest(fresh));
      if (cfg.pins.length) {
        const g = el('div', 'pins');
        for (const p of [...cfg.pins].reverse()) {
          const w = el('span', 'pin'),
            m = document.createElement('img');
          m.src = pictureOf(p);
          m.alt = p.from ? `${p.from} 사진` : '무드보드 사진';
          w.append(
            m,
            cross(`${m.alt} 빼기`, () => (unpin(p), saveCfg(), openTab('me'))),
          );
          g.append(w);
        }
        B.append(el('h3', '', '사진'), el('p', 'hint', '새로 넣은 네 장은 내 침실 벽에 걸려.'), g);
      }
      for (const k in KINDS) {
        const c = el('div', 'chips');
        for (const name of items(cfg[k])) {
          const w = el('span', 'chip', name);
          w.append(cross(`${name} 빼기`, () => ((cfg = dropTaste(cfg, k, name)), saveCfg(), openTab('me'))));
          c.append(w);
        }
        if (!c.children.length)
          c.append(el('span', 'hint', k === 'goal' ? '어떤 헤더가 되고 싶은지 위에 던져줘.' : '아직 없어.'));
        B.append(el('h3', '', KINDS[k]), c);
      }
      const d = document.createElement('details'),
        w = el('label', 'f'),
        a = document.createElement('textarea');
      d.append(el('summary', '', '내 성격'));
      a.id = 'f-persona';
      a.rows = 4;
      a.maxLength = 400;
      a.value = cfg.persona;
      a.onchange = () => {
        cfg.persona = a.value.trim() || START.persona;
        saveCfg();
        toast('성격을 바꿨어.');
      };
      w.append(el('span', 'hint', '말투랑 태도가 여기서 나와'), a);
      d.append(w);
      B.append(d, btn(busy === 'day' ? '하루 짜는 중…' : '이걸로 하루 다시 만들기', plan, 'main', 'b-me'));
    },
    home(B) {
      const g = el('div', 'styles');
      for (const [k, s] of [...Object.entries(STYLES), ...(custom ? [['custom', custom]] : [])]) {
        const q = btn(
          '',
          () => {
            cfg.house = k;
            build();
            saveCfg();
            step(true);
            openTab('home');
          },
          cfg.house === k ? 'on' : '',
        );
        q.setAttribute('aria-pressed', cfg.house === k);
        const r = el('span', 'sw');
        for (const c of [s.facade, s.roof, s.walls.bedroom[1], s.fabric2, s.metal]) {
          const i = el('i');
          i.style.background = c;
          r.append(i);
        }
        q.append(r, el('b', '', s.name));
        g.append(q);
      }
      B.append(el('h3', '', '집 스타일'), g);
      if (inClaude) {
        const w = el('label', 'f');
        w.append(el('b', '', '말로 꾸미기'), el('span', 'hint', '예: 파리 다락방, 낡은 금 거울, 분홍 꽃무늬 벽지'));
        const a = document.createElement('textarea');
        a.id = 'f-wish';
        a.rows = 2;
        a.maxLength = 300;
        a.value = drafts.wish ?? cfg.wish ?? '';
        a.oninput = () => {
          drafts.wish = a.value;
        };
        w.append(a);
        B.append(w, btn(busy === 'home' ? '칠하는 중…' : '이 느낌으로 칠하기', decorate, 'main', 'b-home'));
      }
      const c = el('label', 'f');
      c.append(el('b', '', '사는 도시'), el('span', 'hint', '그 도시 시간으로 살고, 창밖 하늘도 그 도시 하늘이야'));
      const s = document.createElement('select');
      s.id = 'f-city';
      for (const [k, v] of Object.entries(CITIES)) {
        const o = el('option', '', v.n);
        o.value = k;
        s.append(o);
      }
      s.value = cfg.city;
      s.onchange = () => {
        cfg.city = s.value;
        scrub = null;
        town();
        ensureDay();
        saveCfg();
        step(true);
        say(`나 이제 ${CITIES[cfg.city].n} 살아`);
      };
      c.append(s);
      B.append(c);
    },
    talk(B) {
      const u = el('div', 'log');
      u.id = 'log';
      u.setAttribute('aria-live', 'polite');
      (mind.log.length ? mind.log : [{ t: LINES[cur.act][0] }]).forEach(l =>
        u.append(el('p', l.me ? 'me' : l.did ? 'did' : '', l.t)),
      );
      if (busy === 'talk') {
        const w = el('p', '', '…');
        w.id = 'wait';
        u.append(w);
      }
      const f = el('form', 'ask'),
        i = document.createElement('input');
      i.id = 'f-msg';
      i.placeholder = '뭐 해?';
      i.maxLength = 400;
      i.autocomplete = 'off';
      i.value = drafts.msg || '';
      i.setAttribute('aria-label', 'AI Heather에게 말 걸기');
      i.oninput = () => {
        drafts.msg = i.value;
      };
      const s = btn('보내기', null, 'main');
      s.type = 'submit';
      f.append(i, s);
      f.onsubmit = e => {
        e.preventDefault();
        talk(i.value.trim());
      };
      if (!mind.log.length)
        for (const t of ['오늘 밤에 같이 영화 보자', '다른 옷 입어봐', '이번 주에 뭐부터 하면 좋을까?'])
          u.append(btn(t, () => talk(t), 'chip idea'));
      B.append(u, f);
    },
  };
  const NAMES = { today: '오늘', look: '착장', me: '무드보드', home: '집', ...(inClaude && { talk: '말 걸기' }) };
  function openTab(t) {
    const keep = t === tab ? $('body').scrollTop : 0;
    tab = t;
    for (const b of $('tabs').children) {
      b.setAttribute('aria-pressed', b.dataset.t === t);
    }
    $('sheet').hidden = !t;
    if (!t) return;
    $('title').textContent = NAMES[t];
    $('body').replaceChildren();
    panels[t]($('body'));
    $('body').scrollTop = t === 'talk' ? 1e6 : keep;
    if (t === 'talk') $('f-msg').focus({ preventScroll: true });
  }

  /* ---------- actions ---------- */
  function setDay(d) {
    day = d;
    strip();
    worn = '';
    step(true);
    if (tab) openTab(tab);
    greet();
  }
  function ensureDay() {
    const k = now().key;
    if (day && day.key === k) return;
    const s = store.local('days/' + k),
      kept = s && s.blocks;
    setDay(kept ? { ...s, look: s.look || LOOKS[0] } : written[k] || localDay(cfg, k));
    if (inClaude) syncDay(k);
    else if (!kept && !written[k])
      readWritten(k).then(d => {
        if (d && !changedLists() && day.key === k && !store.local('days/' + k)) setDay(d);
      });
  }
  let tried = '';
  async function syncDay(k) {
    /* the day Claude wrote, if there is one; otherwise ask for a new one each date */
    const v = await store.get('days/' + k);
    if (day.key !== k) return;
    if (v && v.blocks) {
      const c = v.by === 'claude' ? cleanDay(v, k, cfg) : { ...v, look: cleanLook(v.look) || day.look };
      if (c && JSON.stringify(c.blocks) + v.look?.name !== JSON.stringify(day.blocks) + day.look.name) {
        c.why = v.why || c.why;
        c.look = LOOKS.find(l => l.name === v.look?.name) || c.look;
        setDay(c);
      }
    }
    if (day.by !== 'claude' && tried !== k && store.local('auto') && scrub === null) {
      tried = k;
      plan(true);
    }
  }
  async function claudeFn() {
    if (sampleFn !== undefined) return sampleFn;
    try {
      sampleFn = inClaude ? await window.claude.use('sample') : null;
    } catch {
      sampleFn = null;
    }
    return sampleFn;
  }
  const why = e =>
    e?.code === 'rate_limited'
      ? '지금은 클로드 사용량이 꽉 찼어. 조금 있다가 다시 해줘.'
      : e?.code === 'not_granted'
        ? '클로드 사용을 허락해야 새로 짤 수 있어.'
        : '클로드 답을 못 받았어. 다시 눌러줘.';
  const handOver = (promise, fallback = null) => promise.catch(() => fallback);
  /* the last three diaries, so one day can lead to the next */
  const diary = new Map();
  async function past(key) {
    const out = [];
    for (let i = 3; i > 0; i--) {
      const k = dayBefore(key, i);
      if (!diary.has(k)) {
        const d = (await store.get('days/' + k)) || store.local('days/' + k);
        diary.set(k, d?.diary ? { key: k, diary: d.diary, look: d.look?.name || '' } : null);
      }
      if (diary.get(k)) out.push(diary.get(k));
    }
    return out;
  }
  /* her note to Heather is the first thing she says each day */
  function greet() {
    if (!started || scrub !== null || !day.note || cur?.act === 'sleep' || store.local('greeted') === day.key) return;
    store.local('greeted', day.key);
    say(day.note, 10);
  }

  /* ----- the day agent ----- */
  async function plan(quiet) {
    quiet = quiet === true;
    if (busy) return;
    if (!quiet) {
      cfg.salt++;
      saveCfg();
    }
    const k = now().key,
      s = await claudeFn();
    if (!s) {
      if (!quiet) {
        setDay(localDay(cfg, k));
        saveDay();
        toast('적은 걸로 하루를 새로 섞었어.');
      }
      return;
    }
    busy = 'day';
    openTab(tab);
    if (!quiet) say('잠깐, 오늘 뭐 할지 생각 중', 60);
    try {
      const d = cleanDay(await s.json(ask.day(AGENTS.day, cfg, k, await past(k), mind.notes), { cache: false }), k, cfg);
      if (!d) throw 0;
      busy = '';
      if (!quiet) sayEnd = 0;
      setDay(d);
      saveDay();
      store.local('auto', 1);
      toast(quiet ? '오늘 하루를 새로 짰어.' : '하루를 새로 짰어.');
    } catch (e) {
      busy = '';
      if (quiet) {
        openTab(tab);
        return;
      }
      sayEnd = 0;
      setDay(localDay(cfg, k));
      toast(why(e));
    }
  }

  /* ----- clothes ----- */
  function rate(v) {
    const n = day.look.name;
    cfg.liked = cfg.liked.filter(x => x !== n);
    cfg.disliked = cfg.disliked.filter(x => x !== n);
    (v ? cfg.liked : cfg.disliked).push(n);
    cfg.liked = cfg.liked.slice(-20);
    cfg.disliked = cfg.disliked.slice(-20);
    saveCfg();
    say(v ? '역시 나랑 취향이 똑같네' : '알았어, 기억해둘게');
    openTab('look');
  }
  /* she runs to the mirror, shows it off for a moment and goes back to what she was doing */
  function putOn(look, why) {
    day = { ...day, look, why };
    worn = '';
    saveDay();
    show = { b: { m: now().m, act: 'outfit', text: '새 옷 입어보기', say: '' }, end: clock + 20 };
    if (cur.act === 'outfit') poof(doll.root.position);
    step(false);
  }
  function other() {
    cfg.salt++;
    const c = chooseLook(cfg, day.key, day.look.name);
    putOn(c.look, c.why);
    openTab('look');
  }

  /* ----- the taste agent ----- */
  async function throwIn(text, file) {
    if (busy || (!text && !file)) return;
    let canvas, blob;
    if (file)
      try {
        canvas = await shrink(file, 1024);
        blob = await asBlob(canvas);
      } catch {
        toast('이 사진은 못 열었어. JPG나 PNG로 던져줘.');
        return;
      }
    const back = { cfg: JS(cfg), look: day.look, why: day.why },
      s = await claudeFn();
    let t = null;
    if (s) {
      busy = 'taste';
      openTab(tab);
      say('잠깐, 이거 입어보고 올게', 90);
      try {
        const seen = blob && (await handOver(s.limits()))?.images;
        if (!text && !seen) throw { code: 'images_unavailable' };
        const page = ask.taste(AGENTS.taste, cfg, text, seen);
        t = cleanTaste(await s.json(page, { cache: false, ...(seen && { images: blob }) }), text || '사진');
      } catch (e) {
        if (e?.code !== 'images_unavailable') toast(why(e));
      }
      busy = '';
      sayEnd = 0;
    }
    if (!t && text) t = sortTaste(text);
    if (canvas) {
      const small = blob && !shelf ? await shrink(blob, 480) : canvas;
      await keepPicture(small, blob, t?.name || '');
    }
    drafts.throw = '';
    if (t) {
      cfg = addTaste(cfg, t);
      fresh = { t, back };
      if (t.look || t.found) putOn(t.look || t.found, `"${t.name}" 던져줘서 바로 입어봤어.`);
    }
    saveCfg();
    openTab(tab);
    say(t ? t.say || `${t.name}, 적어뒀어` : '이 사진 내 방에 걸어둘게');
    return t;
  }

  /* ----- the house agent ----- */
  async function decorate() {
    if (busy) return;
    const t = (drafts.wish ?? cfg.wish ?? '').trim();
    if (!t) {
      toast('어떤 집인지 먼저 적어줘.');
      return;
    }
    cfg.wish = t;
    const s = await claudeFn();
    if (!s) {
      toast('말로 꾸미기는 클로드가 연결된 화면에서만 돼.');
      return;
    }
    busy = 'home';
    openTab('home');
    try {
      const h = cleanHouse(await s.json(ask.house(AGENTS.house, t), { cache: false }));
      if (!h) throw 0;
      custom = h;
      cfg.house = 'custom';
      cfg.custom = h;
      busy = '';
      build();
      saveCfg();
      step(true);
      openTab('home');
      say('오 나 이 집 마음에 들어');
    } catch (e) {
      busy = '';
      openTab('home');
      toast(why(e));
    }
  }

  /* ----- the talk agent: answers, then does what it said ----- */
  const firstBit = t => (t.length < 90 ? t : (/^.{20,90}?[.!?…](?=\s|$)/.exec(t) || [t.slice(0, 84) + '…'])[0]);
  const did = t => mind.log.push({ did: 1, t });
  async function talk(t) {
    if (!t || busy) return;
    drafts.msg = '';
    mind.log.push({ me: 1, t });
    const s = await claudeFn();
    if (!s) {
      const a = LINES[cur.act][Math.floor(Math.random() * LINES[cur.act].length)];
      mind.log.push({ t: a });
      say(a);
      openTab('talk');
      return;
    }
    busy = 'talk';
    openTab('talk');
    let a = null;
    try {
      const n = now(),
        here = {
          m: n.m,
          room: ROOMS[SPOTS[ACTS[cur.act].at].room].name,
          text: cur.text,
          look: day.look.name,
          rest: day.blocks.filter(b => b.m > n.m).slice(0, 8),
          hers: hm(new Date().getHours() * 60 + new Date().getMinutes()),
        };
      const page = ask.talk(AGENTS.talk, cfg, here, await past(day.key), mind.notes, mind.log.slice(-18));
      const live = ({ text }) => {
        const w = $('wait'),
          words = partSay(text);
        if (!w || !words) return;
        w.textContent = words;
        $('body').scrollTop = 1e6;
      };
      a = cleanTalk(await s.json(page, { cache: false, onText: live }), cfg, n.m);
      if (!a) throw 0;
      mind.log.push({ t: a.say });
    } catch (e) {
      toast(why(e));
    }
    busy = '';
    if (a) {
      say(firstBit(a.say), 8);
      await carryOut(a.do);
    }
    mind.log = mind.log.slice(-60);
    saveMind();
    openTab('talk');
  }
  async function carryOut(todo) {
    for (const d of todo) {
      if (d.remember) {
        mind.notes = [...mind.notes.filter(x => x !== d.remember), d.remember].slice(-60);
        did(`기억해뒀어: ${d.remember}`);
      } else if (d.wear) {
        putOn(d.wear, '너랑 얘기하다가 갈아입었어.');
        did(`갈아입었어: ${d.wear.name}`);
      } else if (d.act) {
        day = { ...day, blocks: replan(day.blocks, [{ m: Math.floor(now().m), act: d.act, text: d.text, say: '' }]) };
        keepDay();
        did(`지금부터 ${d.text}`);
      } else if (d.plan) {
        day = { ...day, blocks: replan(day.blocks, d.plan) };
        keepDay();
        did(`오늘 계획을 바꿨어: ${d.plan.map(b => `${hm24(b.m)} ${b.text}`).join(', ')}`);
      } else if (d.house) {
        cfg.house = d.house;
        build();
        saveCfg();
        step(true);
        did(`집을 바꿨어: ${STYLES[d.house].name}`);
      } else if (d.taste) {
        openTab('talk');
        const t = await throwIn(d.taste);
        if (t) did(`무드보드에 넣었어: ${t.name}${t.look ? ` (새 옷: ${t.look.name})` : ''}`);
      }
    }
  }
  function keepDay() {
    strip();
    saveDay();
    step(false);
  }
  function town() {
    $('path').setAttribute('d', skyline[CITIES[cfg.city].sky]());
  }

  /* ---------- life goes on ---------- */
  function step(fast) {
    const n = now();
    if (window.__H?.hold) {
      light(n, fast);
      return;
    }
    if (scrub === null && day.key !== n.key) {
      ensureDay();
      return;
    }
    if (show && clock > show.end) show = null;
    const b = show ? show.b : blockAt(day, n.m).b;
    light(n, fast);
    if (!cur || b !== cur) go(b, fast && !playing);
    else if (fast && !steps.length) {
      dress(b.act);
      settle(b.act);
    }
    status(n, b);
  }
  const view = f => {
    follow = f;
    focus = null;
    $('cam').textContent = f ? '집 전체' : '헤더 따라가기';
  };
  $('cam').onclick = () => view(!(follow || focus));
  $('back').onclick = () => {
    scrub = null;
    playing = false;
    $('play').textContent = '빨리 감기';
    step(true);
    if (tab === 'today') openTab('today');
  };
  $('scrub').oninput = e => {
    const first = scrub === null;
    show = null;
    scrub = +e.target.value;
    playing = false;
    $('play').textContent = '빨리 감기';
    step(true);
    if (first && tab === 'today') openTab('today');
  };
  $('play').onclick = () => {
    playing = !playing;
    $('play').textContent = playing ? '멈추기' : '빨리 감기';
    if (playing && scrub === null) scrub = now().m;
  };
  $('only').onclick = () => {
    document.body.classList.add('clean');
    openTab('');
    toast('화면을 누르면 버튼이 다시 나와.');
  };
  $('close').onclick = () => openTab('');
  for (const t in NAMES) {
    const b = btn(NAMES[t], () => openTab(tab === t ? '' : t));
    b.dataset.t = t;
    b.setAttribute('aria-pressed', 'false');
    $('tabs').append(b);
  }
  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('clean')) document.body.classList.remove('clean');
      else openTab('');
    }
  });
  let dr = null,
    pts = new Map(),
    pin = 0;
  const C = $('c');
  C.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, e);
    C.setPointerCapture(e.pointerId);
    dr = { x: e.clientX, y: e.clientY, yaw: yawT, pitch: pitchT, go: 0 };
  });
  C.addEventListener('pointermove', e => {
    if (pts.has(e.pointerId)) {
      pts.set(e.pointerId, e);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()],
          d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        if (pin) zoom = clamp((zoom * d) / pin, 0.7, 2.2);
        pin = d;
        dr = null;
        return;
      }
    }
    if (dr) {
      const dx = e.clientX - dr.x,
        dy = e.clientY - dr.y;
      if (Math.hypot(dx, dy) > 6) dr.go = 1;
      if (dr.go) {
        yawT = clamp(dr.yaw - (dx / W) * 1.5, -0.62, 0.62);
        pitchT = clamp(dr.pitch + (dy / H) * 0.9, -0.06, 0.34);
      }
    } else if (e.pointerType === 'mouse' && !calm) {
      yawT = (e.clientX / W - 0.5) * -0.22;
      pitchT = (e.clientY / H - 0.5) * 0.07;
    }
  });
  const up = e => {
    const d = dr;
    pts.delete(e.pointerId);
    pin = 0;
    dr = null;
    if (e.type !== 'pointerup' || !d || d.go) return;
    if (document.body.classList.contains('clean')) {
      document.body.classList.remove('clean');
      return;
    }
    const r = C.getBoundingClientRect(),
      q = new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2),
      ray = new T.Raycaster();
    ray.setFromCamera(q, cam);
    const h = doll.head.getWorldPosition(V(0, 0, 0));
    if (ray.ray.distanceToPoint(h) < 0.62 || ray.ray.distanceToPoint(doll.root.position.clone().add(V(0, 0.7, 0))) < 0.5) {
      const L = LINES[cur.act];
      say(L[Math.floor(Math.random() * L.length)]);
      if (cur.act !== 'sleep') {
        doll.face('smile');
        setTimeout(() => {
          if (!steps.length) doll.face(ACTS[cur.act].ex || 'open');
        }, 1500);
      }
      return;
    }
    const t = (1.3 - ray.ray.origin.z) / ray.ray.direction.z,
      x = ray.ray.origin.x + ray.ray.direction.x * t,
      y = ray.ray.origin.y + ray.ray.direction.y * t;
    if (Math.abs(x) < 4.9 && y > 0 && y < 10) {
      const k = y > 6.3 ? 'studio' : y > 3.1 ? (x < 0 ? 'bedroom' : 'closet') : x < 0 ? 'kitchen' : 'bath';
      if (focus === k) view(false);
      else {
        focus = k;
        follow = false;
        $('cam').textContent = '헤더 따라가기';
      }
    }
  };
  C.addEventListener('pointerup', up);
  C.addEventListener('pointercancel', up);
  C.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      zoom = clamp(zoom * Math.exp(-e.deltaY * 0.0012), 0.7, 2.2);
    },
    { passive: false },
  );
  addEventListener('resize', () => {
    size();
    camera(0, true);
  });

  let last = 0,
    tk = 0,
    slow = 0,
    raw = 0,
    px = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    const gap = ms - raw;
    raw = ms;
    if (gap < 400 && clock > 3) {
      slow = slow * 0.97 + gap * 0.03;
      if (slow > 46 && ++px > 50 && R3.getPixelRatio() > 0.8) {
        R3.setPixelRatio(R3.getPixelRatio() * 0.82);
        px = 0;
        slow = 20;
      }
    }
    if (document.hidden || ms - last < 30) return;
    const dt = Math.min(0.1, (ms - last) / 1000);
    last = ms;
    clock += dt;
    if (playing) {
      scrub += dt * (cur.act === 'sleep' ? 95 : 11);
      if (scrub >= 1439) scrub = 0;
    }
    tk += dt;
    if (tk > (playing ? 0.1 : 0.5)) {
      tk = 0;
      step(false);
    }
    if (!started && clock > 2.4) {
      started = 1;
      if (!focus) view(true);
      greet();
    }
    move(dt);
    doll.update(dt);
    if (doll.root.rotation.z && !steps.length) doll.root.rotation.z = PI / 2;
    drawBits(dt);
    const q = ROOMS[roomNow];
    if (!steps.length || steps[0].k !== 'hop') {
      const s = SPOTS[ACTS[cur.act].at];
      if (!steps.length) roomNow = s.room;
    }
    lampL.position.lerp(
      V(
        roomNow === 'studio' ? doll.root.position.x * 0.6 : q.x * 0.96,
        q.y + (roomNow === 'studio' ? 2.55 : 2.1),
        roomNow === 'studio' ? 1 : 1.6,
      ),
      1 - Math.exp(-dt * 4),
    );
    doll.head.getWorldPosition(faceL.position);
    faceL.position.x += 0.35;
    faceL.position.y += roomNow === 'studio' ? -0.3 : 0.05;
    faceL.position.z += 1.55;
    faceL.intensity = cur.act === 'sleep' ? 0.5 : lerp(0.5, roomNow === 'studio' ? 2.3 : 1.5, night);
    lampL.intensity +=
      ((cur.act === 'sleep' ? 1.1 : lerp(1.2, roomNow === 'studio' ? 7.5 : 14, night)) - lampL.intensity) *
      (1 - Math.exp(-dt * 3));
    scT += dt;
    if (scT > 0.07) {
      scT = 0;
      paint(clock, steps.length ? '' : ACTS[cur.act].screen);
    }
    camera(dt);
    bubble();
    R3.render(S, cam);
  }

  /* ---------- start ---------- */
  const s0 = store.local('app/cfg');
  if (s0) {
    cfg = { ...START, ...s0 };
    custom = s0.custom ? cleanHouse(s0.custom) : null;
  }
  mind = { ...mind, ...store.local('mind/talk') };
  const boot = d => {
    if (d && d.drafts) drafts = d.drafts;
    if (d && d.tab) openTab(d.tab);
  };
  const fonts = document.fonts?.load
    ? Promise.race([document.fonts.load('20px Galmuri11', 'AI Heather'), new Promise(r => setTimeout(r, 1500))]).catch(() => {})
    : Promise.resolve();
  /* today's written day is usually here before she is drawn; a slow line only waits a moment */
  const first = Promise.race([readWritten(now().key), new Promise(r => setTimeout(r, 1500))]);
  Promise.all([fonts, first]).then(() => {
    size();
    build();
    town();
    ensureDay();
    camera(0, true);
    $('load').remove();
    requestAnimationFrame(frame);
    window.ready = 1;
    window.claude?.hot?.snapshot?.(() => ({ drafts, tab }));
    if (window.claude?.hot?.ready) window.claude.hot.ready(boot);
    else boot(window.claude?.hot?.data);
    if (inClaude) handOver(window.claude.use('assets')).then(a => (shelf = a));
    if (inClaude)
      window.claude
        .use('db')
        .then(async db => {
          if (!db) return;
          store.db = db;
          const m = await store.get('mind/talk');
          if (m) mind = { notes: m.notes || [], log: m.log || [] };
          const c = await store.get('app/cfg');
          if (c && JSON.stringify({ ...START, ...c }) !== JSON.stringify(cfg)) {
            const h = cfg.house,
              hc = JSON.stringify(custom);
            cfg = { ...START, ...c };
            custom = c.custom ? cleanHouse(c.custom) : null;
            if (cfg.house !== h || JSON.stringify(custom) !== hc) build();
            town();
            hangPins();
            day = null;
            cur = null;
            ensureDay();
            if (tab) openTab(tab);
          } else syncDay(day.key);
        })
        .catch(() => {});
  });
  /* for taking pictures of any moment: see tools/look.cjs */
  window.__H = {
    at(m, f) {
      scrub = m;
      playing = false;
      step(true);
      if (f !== undefined) view(f);
      started = 1;
      for (let i = 0; i < 30; i++) doll.update(0.05);
      doll.blink = 9;
      camera(0, true);
      paint(clock, ACTS[cur.act].screen);
      sayEnd = clock + 99;
      return cur;
    },
    act(a, f = true) {
      this.hold = false;
      const b = { m: scrub ?? 800, act: a, text: ACTS[a].t, say: LINES[a][0] };
      scrub ??= 800;
      step(true);
      go(b, true);
      started = 1;
      view(f);
      this.hold = true;
      bt = 9;
      for (let i = 0; i < 30; i++) doll.update(0.05);
      doll.blink = 9;
      camera(0, true);
      for (let i = 0; i < 20; i++) paint(clock + i * 0.1, ACTS[a].screen);
      R3.render(S, cam);
    },
    get day() {
      return day;
    },
    get cfg() {
      return cfg;
    },
    say,
    view,
    openTab,
    info: () => R3.info.render,
    setLook(l) {
      day = { ...day, look: l };
      worn = '';
    },
  };
}
