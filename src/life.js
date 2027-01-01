/* ---------- what she can do ---------- */
const ACTS = {
  sleep: { t: '자는 중', at: 'bed', pose: 'sleep', ex: 'sleep', wear: 'pj' },
  wake: { t: '침대에서 뒹굴기', at: 'bedside', pose: 'sit', hold: 'phone', wear: 'pj' },
  window: { t: '창밖 보기', at: 'bench', pose: 'cup', hold: 'mug' },
  read: { t: '책 읽기', at: 'bench', pose: 'read', hold: 'book' },
  records: { t: '바닥에 앉아 LP 듣기', at: 'rug', pose: 'floor', ex: 'smile' },
  outfit: { t: '오늘 착장 고르기', at: 'mirror', pose: 'hip' },
  rack: { t: '옷장 뒤지기', at: 'rack', pose: 'hang', hold: 'dress' },
  makeup: { t: '화장하기', at: 'stool', pose: 'cup', hold: 'brush' },
  photo: { t: '착장 사진 찍기', at: 'mirror', pose: 'phone', hold: 'phone', ex: 'smile' },
  coffee: { t: '커피 내리기', at: 'island', pose: 'cupstand', hold: 'mug' },
  cook: { t: '요리하기', at: 'island', pose: 'cook', hold: 'spoon', wear: 'apron' },
  tea: { t: '티타임', at: 'table', pose: 'cup', hold: 'mug', ex: 'smile' },
  bath: { t: '거품 목욕', at: 'tub', pose: 'tub', wear: 'bath', ex: 'soft' },
  skincare: { t: '스킨케어', at: 'sink', pose: 'hair', wear: 'towel' },
  code: { t: '노트북으로 작업하기', at: 'desk', pose: 'type', screen: 'bloom' },
  write: { t: '일기 쓰기', at: 'desk', pose: 'type', wear: 'pj' },
  music: { t: '비트 만들기', at: 'keys', pose: 'keys', screen: 'wave' },
  guitar: { t: '기타 치기', at: 'amp', pose: 'guitar', hold: 'guitar', screen: 'wave' },
  collage: { t: '콜라주 오리기', at: 'floor', pose: 'floor', hold: 'scissors' },
  dance: { t: '테크노 틀고 춤추기', at: 'screen', pose: 'dance', ex: 'smile', screen: 'rave' },
  visual: { t: '벽에 비주얼 쏴보기', at: 'screen', pose: 'hip', screen: 'bloom' },
  film: { t: '벽에 영화 틀어놓고 보기', at: 'screen', pose: 'floor', turn: 2.55, screen: 'film' },
};
const LINES = {
  sleep: ['zzz', '(꿈에서 쇼핑 중)', '…'],
  wake: ['5분만 더', '머리 상태 무엇', '어제 몇 시에 잤더라'],
  window: ['하늘 색 미쳤다', '저 집 커튼 예쁘네', '아무것도 안 하는 시간 최고'],
  read: ['한 장만 더 읽고', '이 문장 적어둬야지'],
  records: ['B면이 더 좋아', '바늘 올리는 소리 좋아'],
  outfit: ['오늘은 이거다', '한 바퀴 돌아볼게', '거울아 인정?'],
  rack: ['입을 옷이 왜 없지', '이거 언제 샀더라', '이 원단 만져봐'],
  makeup: ['속눈썹 오늘 잘 됐다', '블러셔는 많을수록 좋아'],
  photo: ['오늘 착장 박제', '각도 한 번만 더'],
  coffee: ['커피 마시기 전엔 말 걸지 마', '우유 거품 성공'],
  cook: ['간 보는 중', '레시피대로 안 했는데 맛있다'],
  tea: ['디저트 배는 따로 있어', '접시까지 예뻐야 맛있지'],
  bath: ['나가기 싫다', '거품 추가', '촛불 켜길 잘했다'],
  skincare: ['팩 하는 중이라 못 웃어', '오늘 피부 좋은데'],
  code: ['왜 되지', '노드 하나 잘못 꽂았네', '저장했나? 저장했다'],
  write: ['진짜 헤더는 지금 뭐 하고 있을까', '오늘 있었던 일 적는 중'],
  music: ['킥 조금만 더 무겁게', '여기서 드랍', '이 코드 진행 좋다'],
  guitar: ['이 리프 녹음해둬야지', '손가락 아파'],
  collage: ['눈은 크게 오려야 돼', '풀 어디 갔지', '이 장미 스타킹에 올리면 예쁘겠다'],
  dance: ['볼륨 더', '오늘은 여기가 클럽'],
  visual: ['블룸 조금만 더', '벽 전체가 움직이면 좋겠다'],
  film: ['이 장면 색감 봐', '대사 없는데 무서워'],
};
/* free text from the lists is matched to something she can do */
const MATCH = [
  [/낮잠|잠자|sleep|nap/i, 'sleep'],
  [/테크노|춤|댄스|레이브|클럽|파티|techno|dance|rave/i, 'dance'],
  [/콜라주|그림|드로잉|스타킹|cartooneyes|바느질|collage|draw/i, 'collage'],
  [/기타 ?치|guitar/i, 'guitar'],
  [/음악 만|작곡|비트|신스|피아노|트랙|믹싱|music|beat|synth/i, 'music'],
  [/LP|레코드|바이닐|음악 듣|vinyl|record/i, 'records'],
  [/영화|필름|드라마|film|movie/i, 'film'],
  [/프로젝션|맵핑|매핑|전시|설치|projection/i, 'visual'],
  [/터치디자이너|유니티|코딩|작업|포트폴리오|비주얼|디자인|노트북|프로젝트|touchdesigner|unity|code|design|xr|vr/i, 'code'],
  [/커피|coffee/i, 'coffee'],
  [/차 마|티타임|홍차|디저트|케이크|브런치|tea|cake/i, 'tea'],
  [/요리|파스타|굽|베이킹|저녁|cook|bake/i, 'cook'],
  [/목욕|욕조|반신욕|bath/i, 'bath'],
  [/스킨케어|팩|피부|skin/i, 'skincare'],
  [/화장|메이크업|네일|makeup/i, 'makeup'],
  [/사진|셀카|photo|selfie/i, 'photo'],
  [/옷|빈티지|앤티크|쇼핑|패션|코디|스타일|clothes|vintage|fashion/i, 'rack'],
  [/책|독서|읽|사주|일기|read|book/i, 'read'],
  [/창|노을|하늘|멍|산책|발코니|window|sky/i, 'window'],
];
const actOf = s => (MATCH.find(([r]) => r.test(s)) || [0, 'window'])[1];
const items = s =>
  String(s || '')
    .split(/[\n,、·]+/)
    .map(v => v.trim())
    .filter(Boolean);

/* ---------- clothes ---------- */
const INK = '#17161a';
const HOME = {
  pj: {
    top: { k: 'gown', c: '#f7ebe3', p: 'plain' },
    sleeve: { k: 'puff', c: '#f7ebe3' },
    bow: '#d98f98',
    shoes: { k: 'fluffy', c: '#e9b3b6' },
  },
  towel: {
    top: { k: 'towel', c: '#fbe9ea', p: 'plain' },
    hair: { k: 'towel', c: '#fbe9ea' },
    shoes: { k: 'fluffy', c: '#f2dfe0' },
  },
  bath: { top: { k: 'towel', c: '#ffffff', p: 'plain' }, hair: { k: 'up', bow: INK } },
};
const LOOKS = [
  {
    name: '분홍 새틴 홀터에 검정 리본',
    tags: '로맨틱 코케트 리본 coquette romantic ribbon 여성스러운',
    parts: ['분홍 새틴 홀터 블라우스', '검정 벨벳 미니스커트', '검정 타이즈', '메리제인'],
    top: { k: 'halter', c: '#d39a97', p: 'satin' },
    ribbon: INK,
    skirt: { c: '#1b1a1e', p: 'velvet', len: 0.27, flare: 0.22 },
    legs: { c: '#2a2529' },
    shoes: { k: 'jane', c: INK },
  },
  {
    name: '크림 니트에 버건디 체크',
    tags: '빈티지 프렌치 파리 프레피 vintage french paris preppy 아카데미아',
    parts: ['크림 꽈배기 니트', '버건디 체크 스커트', '아이보리 니삭스', '베레모'],
    top: { k: 'knit', c: '#efe4d6', p: 'knit', c2: '#d8c5ae' },
    sleeve: { k: 'long' },
    skirt: { c: '#7c2d3d', p: 'plaid', c2: '#2b1a20', len: 0.28, flare: 0.23, folds: 18, rx: 3 },
    legs: { c: '#efe6df', k: 'sock' },
    shoes: { k: 'jane', c: '#3a1a20' },
    hair: { beret: '#7c2d3d' },
  },
  {
    name: '버건디 벨벳에 콜라주 타이즈',
    tags: '앤티크 앤틱 휨지고스 고딕 빈티지 whimsigoth antique goth velvet 콜라주',
    parts: ['버건디 벨벳 원피스', '레이스 칼라', 'cartooneyes 콜라주 타이즈', '검정 리본'],
    top: { k: 'dress', c: '#6f2336', p: 'velvet' },
    collar: '#fff6ee',
    sleeve: { k: 'puff' },
    skirt: { c: '#6f2336', p: 'velvet', len: 0.32, flare: 0.25, hem: '#fff6ee' },
    legs: { c: '#efdccb', p: 'collage', c2: '#fff' },
    shoes: { k: 'jane', c: INK },
    hair: { bow: INK },
  },
  {
    name: '은색 재킷에 검정 코르셋',
    tags: '테크노 베를린 실버 사이버 레이브 y2k techno berlin silver cyber rave',
    parts: ['검정 코르셋', '은색 새틴 스커트', '퍼 칼라 은색 재킷', '검정 롱부츠'],
    top: { k: 'corset', c: '#191820', p: 'velvet', strap: '#191820' },
    skirt: { c: '#b9bdc8', p: 'satin', len: 0.27, flare: 0.19 },
    outer: { c: '#aeb2bf', p: 'satin', len: -0.02, fur: '#2b2a30' },
    legs: { c: '#1a191e' },
    shoes: { k: 'boot', c: '#121116' },
  },
  {
    name: '세이지 슬립에 크림 가디건',
    tags: '셰비시크 코티지 내추럴 shabby chic cottage 편안',
    parts: ['세이지 새틴 슬립 원피스', '크림 가디건', '레이스 양말', '크림 플랫'],
    top: { k: 'dress', c: '#a3b196', p: 'satin' },
    skirt: { c: '#a3b196', p: 'satin', len: 0.44, flare: 0.23, depth: 0.05 },
    outer: { c: '#f4eadc', p: 'knit', c2: '#e0cfba', len: -0.1 },
    legs: { c: '#fffaf5', k: 'sock' },
    shoes: { k: 'jane', c: '#efe2d3', sole: '#b79f88' },
    hair: { bow: '#f4eadc', side: 1 },
  },
  {
    name: '라벤더 블라우스에 레이스 스커트',
    tags: '로코코 공주 rococo princess 레이스 lace angelcore 엔젤',
    parts: ['라벤더 퍼프 블라우스', '아이보리 레이스 스커트', '흰 타이즈', '핑크 리본'],
    top: { k: 'blouse', c: '#cdbfe0', p: 'plain' },
    sleeve: { k: 'puff', c: '#cdbfe0' },
    collar: '#fff',
    bow: '#d98f98',
    skirt: { c: '#fbf1e8', p: 'lace', c2: '#e7cfc6', len: 0.36, flare: 0.29, folds: 14, hem: '#fff' },
    legs: { c: '#fff6f3' },
    shoes: { k: 'jane', c: '#d98f98' },
    hair: { bow: '#d98f98' },
  },
  {
    name: '흰 티에 데님, 빨간 플랫',
    tags: '브랜디멜빌 brandy melville 캐주얼 편한 미니멀 casual minimal denim 데님',
    parts: ['흰 반팔 티', '와이드 데님', '버건디 플랫', '새틴 스크런치'],
    top: { k: 'tee', c: '#ffffff', p: 'plain' },
    sleeve: { k: 'short', c: '#ffffff' },
    pants: { c: '#7488a6', w: 1.25, flare: 1.15 },
    shoes: { k: 'jane', c: '#8a2536' },
    hair: { k: 'up', bow: '#8a2536' },
  },
  {
    name: '하늘색 베이비티에 체크 미니',
    tags: '브랜디멜빌 brandy melville 캐주얼 하이틴 걸리시 casual y2k girly',
    parts: ['하늘색 베이비티', '회색 체크 미니스커트', '흰 니삭스', '검정 메리제인'],
    top: { k: 'tee', c: '#bcd6ea', p: 'plain' },
    sleeve: { k: 'short', c: '#bcd6ea' },
    skirt: { c: '#8d9097', p: 'plaid', c2: '#4d5159', len: 0.25, flare: 0.22, folds: 16, rx: 3 },
    legs: { c: '#ffffff', k: 'sock' },
    shoes: { k: 'jane', c: INK },
    hair: { bow: '#ffffff' },
  },
  {
    name: '크롭 가디건에 연청 데님',
    tags: '브랜디멜빌 brandy melville 캐주얼 편한 프레피 casual preppy denim 데님',
    parts: ['흰 탱크', '남색 크롭 가디건', '연청 와이드 데님', '빨간 메리제인'],
    top: { k: 'tank', c: '#ffffff', p: 'plain' },
    outer: { c: '#2f3d5c', p: 'knit', c2: '#243049', len: 0 },
    pants: { c: '#8fa6c4', w: 1.25, flare: 1.1 },
    shoes: { k: 'jane', c: '#a5283a' },
    hair: { k: 'up', bow: '#a5283a' },
  },
  {
    name: '꽃무늬 원피스에 니삭스',
    tags: '빈티지 플로럴 vintage floral 걸리시 셰비시크',
    parts: ['빈티지 꽃무늬 원피스', '퍼프 소매', '버건디 니삭스', '갈색 메리제인'],
    top: { k: 'dress', c: '#f6e6dc', p: 'floral', c2: '#c8646f' },
    sleeve: { k: 'puff' },
    skirt: { c: '#f6e6dc', p: 'floral', c2: '#c8646f', len: 0.33, flare: 0.26, belt: '#7c2d3d' },
    legs: { c: '#7c2d3d', k: 'sock' },
    shoes: { k: 'jane', c: '#4b271a' },
  },
  {
    name: '검정 원피스에 흰 칼라',
    tags: '고딕 클래식 호러 goth classic 포크호러 단정',
    parts: ['검정 벨벳 원피스', '흰 레이스 칼라', '흰 타이즈', '검정 헤어 리본'],
    top: { k: 'dress', c: '#1d1b20', p: 'velvet' },
    collar: '#ffffff',
    sleeve: { k: 'bell', c: '#1d1b20' },
    skirt: { c: '#1d1b20', p: 'velvet', len: 0.34, flare: 0.27, folds: 16 },
    legs: { c: '#f7efec' },
    shoes: { k: 'jane', c: INK },
    hair: { bow: INK },
  },
  {
    name: '빈티지 퍼 코트에 미니 드레스',
    tags: '퍼 겨울 럭셔리 글램 fur glam winter 헐리우드',
    parts: ['브라운 퍼 코트', '샴페인 새틴 드레스', '검정 타이즈', '롱부츠'],
    top: { k: 'dress', c: '#d9bf9c', p: 'satin' },
    skirt: { c: '#d9bf9c', p: 'satin', len: 0.27, flare: 0.2 },
    outer: { c: '#6b4634', p: 'knit', c2: '#553527', len: -0.26, fur: '#4e3226', cuff: '#4e3226' },
    legs: { c: '#2a2529' },
    shoes: { k: 'boot', c: '#2c1a16' },
  },
  {
    name: '핑크 트위드 셋업',
    tags: '파리 시크 트위드 클래식 chic tweed 올드머니 오피스',
    parts: ['핑크 트위드 재킷', '같은 원단 미니스커트', '검정 타이즈', '진주 단추'],
    top: { k: 'tee', c: '#fff8f4' },
    skirt: { c: '#d99aa4', p: 'plaid', c2: '#b76877', len: 0.26, flare: 0.2, folds: 8, depth: 0.03 },
    outer: { c: '#d99aa4', p: 'plaid', c2: '#b76877', len: -0.08, cuff: INK },
    legs: { c: '#2a2529' },
    shoes: { k: 'jane', c: '#f2e6da', sole: INK },
    hair: { bow: INK, side: 1 },
  },
  {
    name: '검정 탱크에 카고 팬츠',
    tags: '스트릿 힙 street grunge 그런지 작업복 레이브',
    parts: ['검정 크롭 탱크', '카키 카고', '체인 벨트', '검정 부츠'],
    top: { k: 'tank', c: '#1b1a1f' },
    pants: { c: '#7a7a68', w: 1.35, flare: 1.1 },
    shoes: { k: 'boot', c: '#1a181c' },
    hair: { k: 'up' },
  },
];
const HEX = /^#[0-9a-f]{6}$/i,
  pick1 = (v, list, d) => (list.includes(v) ? v : d),
  hx = (v, d) => (HEX.test(v) ? v : d),
  PT = ['plain', 'satin', 'velvet', 'plaid', 'floral', 'dots', 'lace', 'knit', 'stripe', 'collage'];
function cleanLook(o) {
  /* only shapes and colours the sewing code knows */
  if (!o || typeof o !== 'object' || !o.top) return null;
  const r = {
      name: String(o.name || '오늘의 착장').slice(0, 40),
      parts: (Array.isArray(o.parts) ? o.parts : []).slice(0, 5).map(v => String(v).slice(0, 30)),
    },
    n = (v, a, b, d) => (Number.isFinite(+v) ? clamp(+v, a, b) : d);
  r.top = {
    k: pick1(o.top.k, ['halter', 'tank', 'tee', 'blouse', 'knit', 'corset', 'dress'], 'blouse'),
    c: hx(o.top.c, '#f4e6df'),
    p: pick1(o.top.p, PT, 'plain'),
    c2: hx(o.top.c2),
  };
  if (r.top.k === 'corset') r.top.strap = r.top.c;
  if (r.top.k === 'halter') r.ribbon = hx(o.ribbon, INK);
  if (o.sleeve && !['halter', 'corset', 'tank'].includes(r.top.k))
    r.sleeve = { k: pick1(o.sleeve.k, ['puff', 'short', 'long', 'bell'], 'long'), c: hx(o.sleeve.c, r.top.c) };
  if (o.pants && o.pants.c && r.top.k !== 'dress')
    r.pants = { c: hx(o.pants.c, '#7488a6'), w: n(o.pants.w, 0.9, 1.4, 1.2), flare: 1.1 };
  else {
    const k = o.skirt || {};
    r.skirt = {
      c: r.top.k === 'dress' ? r.top.c : hx(k.c, '#1b1a1e'),
      p: r.top.k === 'dress' ? r.top.p : pick1(k.p, PT, 'plain'),
      c2: hx(k.c2, r.top.c2),
      len: n(k.len, 0.22, 0.56, 0.3),
      flare: n(k.flare, 0.17, 0.32, 0.24),
      folds: 12,
    };
    if (HEX.test(k.hem)) r.skirt.hem = k.hem;
  }
  if (o.outer && o.outer.c) {
    r.outer = {
      c: hx(o.outer.c, '#f4eadc'),
      p: pick1(o.outer.p, PT, 'plain'),
      c2: hx(o.outer.c2),
      len: n(o.outer.len, -0.3, 0, -0.1),
    };
    if (HEX.test(o.outer.fur)) r.outer.fur = o.outer.fur;
  }
  if (o.legs && o.legs.c)
    r.legs = {
      c: hx(o.legs.c, '#2a2529'),
      p: pick1(o.legs.p, PT, 'plain'),
      c2: hx(o.legs.c2),
      k: o.legs.k === 'sock' ? 'sock' : undefined,
    };
  const s = o.shoes || {};
  r.shoes = { k: pick1(s.k, ['jane', 'boot', 'fluffy'], 'jane'), c: hx(s.c, INK) };
  if (HEX.test(o.collar)) r.collar = o.collar;
  if (HEX.test(o.bow)) r.bow = o.bow;
  const h = o.hair || {};
  r.hair = { k: h.k === 'up' ? 'up' : 'down' };
  if (HEX.test(h.bow)) {
    r.hair.bow = h.bow;
    r.hair.side = !!h.side;
  }
  if (HEX.test(h.beret)) r.hair.beret = h.beret;
  return r;
}
const wearFor = (act, look) => {
  const w = ACTS[act].wear;
  return w === 'apron'
    ? { ...look, outer: null, apron: '#f3c9cc', hair: { ...(look.hair || {}), beret: null } }
    : w
      ? HOME[w]
      : look;
};

/* ---------- where she lives ---------- */
const CITIES = {
  paris: { n: '파리', tz: 'Europe/Paris', la: 48.9, lo: 2.35, sky: 'roofs' },
  newyork: { n: '뉴욕', tz: 'America/New_York', la: 40.7, lo: -74, sky: 'towers' },
  la: { n: 'LA', tz: 'America/Los_Angeles', la: 34, lo: -118.2, sky: 'palms' },
  london: { n: '런던', tz: 'Europe/London', la: 51.5, lo: -0.1, sky: 'roofs' },
  berlin: { n: '베를린', tz: 'Europe/Berlin', la: 52.5, lo: 13.4, sky: 'roofs' },
  tokyo: { n: '도쿄', tz: 'Asia/Tokyo', la: 35.7, lo: 139.7, sky: 'towers' },
  seoul: { n: '서울', tz: 'Asia/Seoul', la: 37.6, lo: 127, sky: 'hills' },
  austin: { n: '오스틴', tz: 'America/Chicago', la: 30.3, lo: -97.7, sky: 'hills' },
};
function clockIn(tz, d = new Date()) {
  const p = {};
  for (const q of new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(d))
    p[q.type] = q.value;
  return { key: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute + +p.second / 60 };
}
function sunAlt(city, d) {
  const u = d.getUTCHours() + d.getUTCMinutes() / 60,
    n = Math.floor((d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5),
    R = PI / 180,
    dec = -23.44 * Math.cos(((R * 360) / 365) * (n + 10)) * R,
    H = (u + city.lo / 15 - 12) * 15 * R,
    la = city.la * R;
  return Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H)) / R;
}
const hm = m => {
  m = ((Math.round(m) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60),
    q = String(m % 60).padStart(2, '0');
  return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${q}`;
};
const hm24 = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;

/* ---------- her lists ---------- */
/* heather.js says who she is; the rest is what gets remembered while the app is used */
const LISTS = ['persona', 'like', 'work', 'home', 'dream', 'style'];
const START = { ...HEATHER, wish: '', liked: [], disliked: [], salt: 0 };

/* a day without Claude: built from the lists, different every date */
function localDay(cfg, key) {
  const r = rng(key + cfg.salt + cfg.like + cfg.work + cfg.home + cfg.dream + cfg.style),
    used = new Set(),
    pool = { like: items(cfg.like), work: items(cfg.work), home: items(cfg.home), dream: items(cfg.dream) };
  const take = (...ks) => {
    const all = ks.flatMap(k => pool[k]).filter(t => !used.has(t));
    const src = all.length ? all : ks.flatMap(k => pool[k]);
    if (!src.length) return null;
    const t = src[Math.floor(r() * src.length)];
    used.add(t);
    return t;
  };
  const line = a => LINES[a][Math.floor(r() * LINES[a].length)],
    B = [],
    put = (m, act, text) => B.push({ m: Math.round(m), act, text: text || ACTS[act].t, say: line(act) });
  const verb = (t, a) =>
    /[기]$/.test(t)
      ? t
      : {
          read: `${t} 책 읽기`,
          rack: `${t} 꺼내보기`,
          collage: `${t} 콜라주 만들기`,
          dance: ACTS.dance.t,
          film: ACTS.film.t,
          records: ACTS.records.t,
        }[a] || `${t} 생각하면서 ${ACTS[a].t}`;
  const free = (m, alt, ...ks) => {
      const t = take(...ks);
      let a = t ? actOf(t) : alt;
      if (a === 'sleep') a = 'records';
      put(m, a, t ? verb(t, a) : ACTS[alt].t);
    },
    j = n => (r() - 0.5) * 2 * n;
  free(0, 'film', 'like');
  put(58 + j(10), 'skincare');
  put(88 + j(10), 'sleep');
  put(552 + j(25), 'wake');
  put(590 + j(8), 'coffee');
  put(628 + j(8), 'rack', '오늘 뭐 입지 고민하기');
  put(652 + j(6), 'outfit');
  put(676 + j(6), 'makeup');
  free(712 + j(8), 'code', 'work');
  put(812 + j(14), 'cook', '늦은 점심 만들기');
  put(850 + j(8), 'tea', '점심 먹기');
  free(886 + j(10), 'collage', 'work');
  free(975 + j(12), 'photo', 'home');
  free(1018 + j(10), 'window', 'dream');
  free(1074 + j(12), 'records', 'like');
  put(1142 + j(12), 'cook', '저녁 만들기');
  put(1186 + j(8), 'tea', '저녁 먹기');
  free(1222 + j(10), 'music', 'work', 'home');
  free(1290 + j(10), 'dance', 'dream', 'like');
  put(1352 + j(10), 'bath');
  put(1396 + j(8), 'write');
  return { key, by: 'local', blocks: B.sort((a, b) => a.m - b.m), ...chooseLook(cfg, key) };
}
function chooseLook(cfg, key, skip) {
  const r = rng('look' + key + cfg.salt),
    words = items(cfg.style)
      .flatMap(w => [w, ...w.split(' ')])
      .filter(w => w.length > 1);
  const best = LOOKS.map((l, i) => {
    const hit = words.find(w => l.tags.toLowerCase().includes(w.toLowerCase()));
    return {
      l,
      i,
      hit,
      s:
        (hit ? 1.1 : 0) +
        r() +
        (cfg.liked.includes(l.name) ? 0.25 : 0) -
        (cfg.disliked.includes(l.name) ? 2 : 0) -
        (l.name === skip ? 9 : 0),
    };
  }).sort((a, b) => b.s - a.s)[0];
  const why = best.hit
    ? [
        `"${best.hit}" 좋아한다며. 그래서 이걸로 골랐어.`,
        `오늘은 "${best.hit}" 쪽으로 가고 싶었어.`,
        `"${best.hit}"라고 적어둔 거 보고 바로 이거 꺼냄.`,
      ]
    : ['오늘은 그냥 이게 당겼어.', '가끔은 딴 것도 입어야지.'];
  return { look: best.l, why: why[Math.floor(r() * why.length)] };
}
const blockAt = (day, m) => {
  let c = day.blocks[day.blocks.length - 1],
    i = day.blocks.length - 1;
  for (let k = 0; k < day.blocks.length; k++)
    if (day.blocks[k].m <= m) {
      c = day.blocks[k];
      i = k;
    }
  return { b: c, i, end: (day.blocks[i + 1] || { m: 1440 }).m };
};
function cleanDay(d, key, cfg) {
  const B = (Array.isArray(d?.blocks) ? d.blocks : [])
    .map(b => {
      const t = /^(\d{1,2}):(\d{2})$/.exec(b.t || ''),
        m = t ? +t[1] * 60 + +t[2] : Number.isFinite(b.m) ? b.m : NaN;
      return ACTS[b.act] && m >= 0 && m < 1440
        ? { m, act: b.act, text: String(b.text || ACTS[b.act].t).slice(0, 40), say: String(b.say || '').slice(0, 60) }
        : null;
    })
    .filter(Boolean)
    .sort((a, b) => a.m - b.m);
  if (B.length < 8) return null;
  if (B[0].m > 0) B.unshift({ ...B[B.length - 1], m: 0 });
  const look = cleanLook(d.look);
  return {
    key,
    by: 'claude',
    blocks: B,
    look: look || chooseLook(cfg, key).look,
    why: String(d.why || '').slice(0, 140) || '오늘은 이게 당겼어.',
    diary: String(d.diary || '').slice(0, 400),
  };
}

/* ---------- prompts ---------- */
const who = c =>
  `너는 "AI Heather"야. 진짜 Heather의 또 다른 나이고, 인형의 집에서 실시간으로 살아. 성격: ${c.persona}\n좋아하는 것: ${c.like}\n하는 일: ${c.work}\n집에서 하는 일: ${c.home}\n드림홈에서 하고 싶은 일: ${c.dream}\n좋아하는 스타일: ${c.style}`;
const dayPrompt = (
  c,
  key,
) => `${who(c)}\n\n${CITIES[c.city].n}에 사는 네 ${key} 하루를 짜줘. 위 목록을 구체적으로 섞고, 매일 똑같지 않게, 진짜 사람이 사는 것처럼 작은 일이 이어지게 해줘.
전에 좋아한 착장: ${c.liked.slice(-6).join(' / ') || '없음'}. 별로였던 착장: ${c.disliked.slice(-6).join(' / ') || '없음'}.

JSON 하나만 답해:
{"blocks":[{"t":"00:00","act":"film","text":"벽에 영화 틀어놓고 보기","say":"이 장면 색감 봐"}, ...],"look":{...},"why":"이 옷을 고른 이유 한 문장","diary":"밤에 쓸 일기 두세 문장"}
- blocks는 00:00부터 하루 끝까지 16~20개, 시간 순서. 자는 시간도 넣어.
- act는 이 중에서만: ${Object.entries(ACTS)
  .map(([k, v]) => `${k}(${v.t})`)
  .join(', ')}
- text는 지금 뭘 하는지 20자 안쪽 한국어("~하기"로 끝내기). say는 혼잣말 20자 안쪽, 반말, 이모지 없이.
- look은 오늘 입을 옷이고 스타일에 맞게 새로 만들어. 형식: {"name":"짧은 이름","parts":["옷 이름 3~4개"],"top":{"k":"halter|tank|tee|blouse|knit|corset|dress","c":"#hex","p":"무늬","c2":"#hex"},"sleeve":{"k":"puff|short|long|bell","c":"#hex"},"skirt":{"c":"#hex","p":"무늬","c2":"#hex","len":0.22~0.56,"flare":0.17~0.32,"hem":"#hex(레이스 단, 선택)"},"pants":{"c":"#hex","w":1.2},"outer":{"c":"#hex","p":"무늬","len":-0.3~0,"fur":"#hex(선택)"},"legs":{"c":"#hex","p":"무늬","c2":"#hex","k":"sock(선택)"},"shoes":{"k":"jane|boot","c":"#hex"},"collar":"#hex(선택)","bow":"#hex(선택)","hair":{"k":"down|up","bow":"#hex(선택)","beret":"#hex(선택)"}}. 무늬: ${PT.join(', ')}. skirt와 pants는 하나만. 안 쓰는 건 빼.`;
const chatPrompt = (c, now, log) =>
  `${who(c)}\n\n지금 ${CITIES[c.city].n} ${hm(now.m)}, 너는 ${ROOMS[now.room].name}에서 "${now.text}" 하고 있고 ${now.look}을(를) 입고 있어. 진짜 Heather가 말을 걸었어.\n${log.map(l => (l.me ? 'Heather: ' : 'AI Heather: ') + l.t).join('\n')}\n\nAI Heather의 다음 말만 써. 한두 문장, 반말, 이모지 없이. 지금 하고 있는 일이 자연스럽게 묻어나게.`;
const housePrompt = t =>
  `인형의 집 색을 정해줘. 원하는 집: "${t}"\nJSON 하나만 답해: {"name":"집 이름 8자 안쪽","facade":"#외벽","trim":"#몰딩(아주 밝거나 금빛)","roof":"#지붕","metal":"#금속","wood":"#가구 나무","floor":"#마루","fabric":"#주 천","fabric2":"#진한 포인트 천","leaf":"#식물","walls":{"bedroom":["무늬","#바탕","#무늬색"],"closet":[...],"kitchen":[...],"bath":[...],"studio":[...]},"tile":["#","#"],"tile2":["#","#"]}\n무늬는 plain, floral, stripe, ribbonstripe, damask, stars, dots 중 하나. 벽 바탕색은 방마다 다르지만 서로 어울리게, 바탕과 무늬색은 은은하게 차이 나게.`;
function cleanHouse(h) {
  const B = STYLES.romantic;
  if (!h || !HEX.test(h.facade)) return null;
  const r = { name: String(h.name || '내 집').slice(0, 12), ink: B.ink, walls: {} };
  for (const k of ['facade', 'trim', 'roof', 'metal', 'wood', 'floor', 'fabric', 'fabric2', 'leaf']) r[k] = hx(h[k], B[k]);
  for (const k in B.walls) {
    const w = h.walls?.[k] || [];
    r.walls[k] = [
      pick1(w[0], ['plain', 'floral', 'stripe', 'ribbonstripe', 'damask', 'stars', 'dots'], 'plain'),
      hx(w[1], B.walls[k][1]),
      hx(w[2], B.walls[k][2]),
    ];
  }
  for (const k of ['tile', 'tile2']) r[k] = [hx(h[k]?.[0], B[k][0]), hx(h[k]?.[1], B[k][1])];
  return r;
}
