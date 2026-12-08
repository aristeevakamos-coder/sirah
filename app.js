{
// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = {
  get(k, d) { try { const v = localStorage.getItem('sirah.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('sirah.' + k, JSON.stringify(v)); } catch (e) {} }
};
const pad = (n) => String(n).padStart(2, '0');
const dayStr = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => dayStr(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); const x = new Date(y, m - 1, d); x.setDate(x.getDate() + n); return dayStr(x); };
const weekStart = (s) => { const [y, m, d] = s.split('-').map(Number); const x = new Date(y, m - 1, d); const k = (x.getDay() + 6) % 7; x.setDate(x.getDate() - k); return dayStr(x); };
const app = $('#app');

// ---------- UI strings ----------
const UI = {
  ms: { back: 'Kembali', stage: 'Peringkat', question: 'Soalan', pts: 'mata', cont: 'Teruskan', tryAgain: 'Belum tepat. Fikir semula dan pilih jawapan lain.', fun: 'Fakta menarik', again: 'Main semula', home: 'Kembali ke kad rahsia', rating: 'Lihat kedudukan', firstTry: 'betul pada cubaan pertama', checkpoint: 'Checkpoint',
    login: 'Masuk', profile: 'Profil', rank: 'Kedudukan', logout: 'Keluar', loginIntro: 'Masuk dengan nama dan kod 4 angka. Kali pertama? Akaun anda dibuka secara automatik.', nameLabel: 'Nama pemain', namePh: 'Contoh: Ahmad', pinLabel: 'Kod 4 angka', enter: 'Masuk / Daftar', pinNote: 'Ingat kod anda. Jangan gunakan kod kad bank atau telefon.', needName: 'Sila masukkan nama.', needPin: 'Kod mesti 4 angka.', badPin: 'Nama ini sudah didaftarkan dengan kod lain.', del: 'Padam', welcome: 'Akaun baharu dibuka. Selamat datang!',
    streakTitle: 'Pokok kurma anda', days: 'hari berturut-turut', freeze: 'kurma simpanan', week: 'Minggu ini', played: 'Bermain', saved: 'Kurma simpanan', missed: 'Tidak bermain', hadith: '“Amalan yang paling disukai Allah ialah yang berterusan walaupun sedikit.”', hadithSrc: 'Riwayat Bukhari dan Muslim', total: 'Jumlah mata', rankNow: 'Kedudukan', history: 'Sejarah permainan', noHistory: 'Belum ada permainan. Pilih satu kad rahsia untuk bermula.', weekP: 'Minggu ini', allP: 'Sepanjang masa', streakSub: 'hari', stages: ['Benih', 'Anak pokok', 'Pokok muda', 'Pokok berbuah'], empty: 'Belum ada pemain dalam senarai ini. Jadilah yang pertama!', loading: 'Memuatkan…',
    shared: 'Mata dan kedudukan dikongsi bersama semua pemain.', device: 'Mata disimpan dalam peranti ini sahaja. Kedudukan bersama belum disambungkan.', saveHint: 'Masuk untuk menyimpan mata ini ke akaun anda.', savedOk: 'Mata disimpan ke akaun anda.', freezeUsed: 'Sebiji kurma simpanan digunakan supaya pokok anda tidak layu.', earned: 'Anda mendapat sebiji kurma simpanan!', saveErr: 'Mata tidak dapat disimpan sekarang.', you: 'anda', share: 'Kongsi permainan', shareText: 'Imbas kod QR untuk bermain di telefon anda.', copy: 'Salin pautan', copied: 'Pautan disalin' },
  en: { back: 'Back', stage: 'Stage', question: 'Question', pts: 'pts', cont: 'Continue', tryAgain: 'Not quite. Think again and choose another answer.', fun: 'Fun fact', again: 'Play again', home: 'Back to secret cards', rating: 'See the ranking', firstTry: 'correct on the first try', checkpoint: 'Checkpoint',
    login: 'Sign in', profile: 'Profile', rank: 'Ranking', logout: 'Sign out', loginIntro: 'Sign in with your name and a 4-digit code. First time? Your account is created automatically.', nameLabel: 'Player name', namePh: 'e.g. Ahmad', pinLabel: '4-digit code', enter: 'Sign in / Join', pinNote: 'Remember your code. Do not reuse a bank card or phone code.', needName: 'Please enter a name.', needPin: 'The code must be 4 digits.', badPin: 'This name is already registered with another code.', del: 'Delete', welcome: 'New account created. Welcome!',
    streakTitle: 'Your date palm', days: 'days in a row', freeze: 'stored dates', week: 'This week', played: 'Played', saved: 'Stored date', missed: 'Missed', hadith: '“The deeds most beloved to Allah are those done consistently, even if small.”', hadithSrc: 'Bukhari and Muslim', total: 'Total points', rankNow: 'Rank', history: 'Game history', noHistory: 'No games yet. Pick a secret card to begin.', weekP: 'This week', allP: 'All time', streakSub: 'days', stages: ['Seed', 'Seedling', 'Young palm', 'Fruiting palm'], empty: 'No players in this list yet. Be the first!', loading: 'Loading…',
    shared: 'Points and ranking are shared by all players.', device: 'Points are saved on this device only. The shared ranking is not connected yet.', saveHint: 'Sign in to save these points to your account.', savedOk: 'Points saved to your account.', freezeUsed: 'A stored date was used so your palm did not wilt.', earned: 'You earned a stored date!', saveErr: 'Points could not be saved right now.', you: 'you', share: 'Share the game', shareText: 'Scan the QR code to play on your phone.', copy: 'Copy link', copied: 'Link copied' },
  kk: { back: 'Артқа', stage: 'Кезең', question: 'Сұрақ', pts: 'ұпай', cont: 'Жалғастыру', tryAgain: 'Дұрыс емес. Ойланып, басқа жауапты таңда.', fun: 'Қызық дерек', again: 'Қайта ойнау', home: 'Құпия карточкаларға оралу', rating: 'Рейтингті көру', firstTry: 'бірінші талпыныста дұрыс', checkpoint: 'Бекет',
    login: 'Кіру', profile: 'Профиль', rank: 'Рейтинг', logout: 'Шығу', loginIntro: 'Атың мен 4 таңбалы кодпен кір. Алғаш рет пе? Аккаунт өздігінен ашылады.', nameLabel: 'Ойыншы аты', namePh: 'Мысалы: Ахмет', pinLabel: '4 таңбалы код', enter: 'Кіру / Тіркелу', pinNote: 'Кодыңды есте сақта. Банк картасының не телефонның кодын қолданба.', needName: 'Атыңды жаз.', needPin: 'Код 4 саннан тұруы керек.', badPin: 'Бұл атпен басқа код тіркелген.', del: 'Өшіру', welcome: 'Жаңа аккаунт ашылды. Қош келдің!',
    streakTitle: 'Құрма ағашың', days: 'күн қатарынан', freeze: 'сақталған құрма', week: 'Осы апта', played: 'Ойнады', saved: 'Сақталған құрма', missed: 'Өткізіп алды', hadith: '«Аллаһқа ең сүйікті амал – аз болса да тұрақты жасалғаны.»', hadithSrc: 'Бұхари мен Муслим', total: 'Жалпы ұпай', rankNow: 'Орын', history: 'Ойын тарихы', noHistory: 'Әзірге ойын жоқ. Бастау үшін құпия карточканы таңда.', weekP: 'Осы апта', allP: 'Барлық уақыт', streakSub: 'күн', stages: ['Дән', 'Өскін', 'Жас ағаш', 'Жеміс берген ағаш'], empty: 'Бұл тізімде әзірге ойыншы жоқ. Бірінші бол!', loading: 'Жүктелуде…',
    shared: 'Ұпай мен рейтинг барлық ойыншыға ортақ.', device: 'Ұпай тек осы құрылғыда сақталады. Ортақ рейтинг әлі қосылмаған.', saveHint: 'Бұл ұпайды аккаунтыңа сақтау үшін кір.', savedOk: 'Ұпай аккаунтыңа сақталды.', freezeUsed: 'Ағашың солып қалмас үшін бір сақталған құрма жұмсалды.', earned: 'Сен бір сақталған құрма алдың!', saveErr: 'Ұпайды қазір сақтау мүмкін болмады.', you: 'сен', share: 'Ойынмен бөлісу', shareText: 'Телефонда ойнау үшін QR кодты сканерле.', copy: 'Сілтемені көшіру', copied: 'Сілтеме көшірілді' }
};
const DAYN = { ms: ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], kk: ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сн', 'Жс'] };
const ROUTES = ['hijrah', 'madinah', 'badr', 'uhud', 'khandaq', 'hudaibiyah', 'garis-masa', 'sahabat'];
const SHARE_URL = window.SIRAH_URL || '';

// ---------- state ----------
let D = null;
const st = { lang: LS.get('lang', 'ms'), open: {}, active: null, sound: LS.get('sound', 'rain'), soundOn: false, me: null, meKey: null, acctTab: 'profile', period: 'week', pin: '', name: '', msg: '', note: '', board: null, boardFor: '' };
let game = null;
let raf = 0;
const U = () => UI[st.lang];

// ---------- storage: shared db when it can write, else this device ----------
const Store = {
  db: null, mode: 'device',
  api: window.SIRAH_API || '',
  async call(action, body) {
    const r = await fetch(this.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ action }, body)) });
    const j = await r.json();
    if (!j || !j.ok) { const e = new Error((j && j.err) || 'api'); e.code = (j && j.err) || 'api'; throw e; }
    return j;
  },
  async init() {
    if (this.api) {
      try { await this.call('ping', {}); this.mode = 'api'; } catch (e) { this.mode = 'device'; }
      return;
    }
    try {
      if (window.claude && claude.use) {
        const db = await claude.use('db');
        if (db) { this.db = db; this.mode = 'shared'; }
        const user = await claude.use('user');
        if (user && user.can) { const w = await user.can('data.write'); if (w === false) this.mode = 'device'; }
      }
    } catch (e) { this.mode = 'device'; }
  },
  key(name) {
    const b = new TextEncoder().encode(name.trim().toLowerCase().replace(/\s+/g, ' '));
    return 'p' + Array.from(b.slice(0, 60), (x) => x.toString(16).padStart(2, '0')).join('');
  },
  local() { return LS.get('players', {}); },
  async login(key, name, h) {
    if (this.mode === 'api') {
      try {
        const j = await this.call('login', { key, doc: newPlayer(name, h), pinHash: h });
        return { player: j.player, created: !!j.created };
      } catch (e) { if (e.code === 'pin') return { bad: true }; this.mode = 'device'; }
    }
    let p = await this.get(key);
    if (p && p.pinHash !== h) return { bad: true };
    if (!p) { p = newPlayer(name, h); await this.put(key, p); return { player: p, created: true }; }
    return { player: p, created: false };
  },
  async get(key) {
    if (this.mode === 'api') {
      try { const j = await this.call('get', { key, pinHash: LS.get('meh', '') }); return j.player || null; } catch (e) { return null; }
    }
    if (this.mode === 'shared') {
      try { const s = await this.db.doc('players/' + key).get(); return s.exists ? Object.assign({}, s.data()) : null; }
      catch (e) { this.mode = 'device'; }
    }
    return this.local()[key] || null;
  },
  async put(key, doc) {
    if (this.mode === 'api') {
      try { await this.call('save', { key, doc }); return true; } catch (e) { return false; }
    }
    if (this.mode === 'shared') {
      try { await this.db.doc('players/' + key).set(doc); return true; }
      catch (e) { if (!e || e.code !== 'unavailable') this.mode = 'device'; else return false; }
    }
    const all = this.local(); all[key] = doc; LS.set('players', all); return true;
  },
  async board(period) {
    const wk = weekStart(today());
    let list = [];
    if (this.mode === 'api') {
      try { const j = await this.call('board', { period, week: wk }); return j.list || []; } catch (e) { return []; }
    }
    if (this.mode === 'shared') {
      try {
        const q = period === 'week' ? this.db.collection('players').where('week', '==', wk).orderBy('weekPts', 'desc').limit(50) : this.db.collection('players').orderBy('total', 'desc').limit(50);
        const snap = await q.get();
        list = snap.docs.map((d) => Object.assign({ key: d.id }, d.data()));
      } catch (e) { this.mode = 'device'; }
    }
    if (this.mode !== 'shared') {
      list = Object.entries(this.local()).map(([key, v]) => Object.assign({ key }, v));
      if (period === 'week') list = list.filter((p) => p.week === wk).sort((a, b) => (b.weekPts || 0) - (a.weekPts || 0));
      else list.sort((a, b) => (b.total || 0) - (a.total || 0));
    }
    return list;
  }
};
async function hashPin(key, pin) {
  const s = key + ':' + pin + ':sirah';
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf), (x) => x.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 'f' + (h >>> 0).toString(16);
  }
}
function newPlayer(name, pinHash) {
  return { name: name.trim().slice(0, 24), pinHash, total: 0, week: weekStart(today()), weekPts: 0, streak: 0, last: '', freezes: 0, days: [], frozen: [], history: [], created: today() };
}
function applyResult(p, gameId, pts) {
  const t = today(), msgs = [];
  if (p.week !== weekStart(t)) { p.week = weekStart(t); p.weekPts = 0; }
  p.total = (p.total || 0) + pts; p.weekPts = (p.weekPts || 0) + pts;
  if (p.last !== t) {
    if (p.last === addDays(t, -1)) p.streak = (p.streak || 0) + 1;
    else if (p.last === addDays(t, -2) && (p.freezes || 0) > 0) { p.freezes--; p.streak = (p.streak || 0) + 1; p.frozen = (p.frozen || []).concat([addDays(t, -1)]).slice(-14); msgs.push(U().freezeUsed); }
    else p.streak = 1;
    p.last = t;
    p.days = (p.days || []).concat([t]).slice(-14);
    if (p.streak % 7 === 0 && (p.freezes || 0) < 2) { p.freezes = (p.freezes || 0) + 1; msgs.push(U().earned); }
  }
  p.history = [{ g: gameId, pts, d: t }].concat(p.history || []).slice(0, 30);
  return msgs;
}

// ---------- shared drawing bits ----------
const svgPaths = (list, cls, extra = '') => list.map((d) => '<path ' + (cls ? 'class="' + cls + '" pathLength="1" ' : '') + 'd="' + d + '"' + extra + '></path>').join('');
const motifSvg = (m, size = 64) => {
  const mo = D.motifs[m]; if (!mo) return '';
  return '<svg width="' + size + '" height="' + Math.round(size * 0.68) + '" viewBox="0 0 60 40" fill="none" stroke="#E9DCC0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 ' + size + 'px">' + svgPaths(mo[0], 'draw') + '<g class="mv">' + svgPaths(mo[1], '', ' stroke="#C9A86A"') + '</g></svg>';
};
const backArrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E3B2C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg>';
const langBtns = () => '<div class="langs">' + [['ms', 'BM'], ['en', 'EN'], ['kk', 'ҚАЗ']].map(([id, c]) => '<button type="button" data-a="lang" data-v="' + id + '" aria-pressed="' + (st.lang === id) + '">' + c + '</button>').join('') + '</div>';
const palmIcon = '<svg width="18" height="20" viewBox="0 0 60 70" fill="none" stroke="#1E5B45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 66V46M30 46c-6-5-12-4-16 0M30 46c6-5 12-4 16 0M30 46c-2-5 0-9 4-11"></path></svg>';

// ---------- nature sounds (synthesised, no files) ----------
const Snd = {
  ctx: null, out: null, nodes: [], timer: 0,
  start(kind) {
    this.stop();
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { return; }
    const c = this.ctx;
    const out = c.createGain(); out.gain.value = 0; out.connect(c.destination); this.out = out;
    out.gain.linearRampToValueAtTime(1, c.currentTime + 1.2);
    const noise = () => {
      const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.start(); this.nodes.push(s); return s;
    };
    const lfo = (freq, depth, target, base) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = freq; g.gain.value = depth; o.connect(g); g.connect(target); target.value = base; o.start(); this.nodes.push(o); };
    if (kind === 'rain') {
      const n = noise(), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.value = 5200; g.gain.value = 0.11; n.connect(f); f.connect(g); g.connect(out);
      const n2 = noise(), f2 = c.createBiquadFilter(), g2 = c.createGain(); f2.type = 'bandpass'; f2.frequency.value = 2400; f2.Q.value = 3; g2.gain.value = 0.05; n2.connect(f2); f2.connect(g2); g2.connect(out);
    } else if (kind === 'wind') {
      const n = noise(), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.Q.value = 0.9; n.connect(f); f.connect(g); g.connect(out);
      lfo(0.09, 260, f.frequency, 420); lfo(0.13, 0.08, g.gain, 0.16);
    } else if (kind === 'water') {
      const n = noise(), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.Q.value = 1.6; n.connect(f); f.connect(g); g.connect(out);
      lfo(0.7, 300, f.frequency, 900); lfo(1.3, 0.05, g.gain, 0.1);
    } else if (kind === 'birds') {
      const n = noise(), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = 0.03; n.connect(f); f.connect(g); g.connect(out);
      const chirp = () => {
        const t = c.currentTime, o = c.createOscillator(), e = c.createGain(), base = 2200 + Math.random() * 1600, k = 2 + Math.floor(Math.random() * 3);
        o.type = 'sine'; e.gain.value = 0; o.connect(e); e.connect(out);
        for (let i = 0; i < k; i++) { const s = t + i * 0.16; o.frequency.setValueAtTime(base, s); o.frequency.exponentialRampToValueAtTime(base * 1.45, s + 0.09); e.gain.setValueAtTime(0, s); e.gain.linearRampToValueAtTime(0.06, s + 0.02); e.gain.linearRampToValueAtTime(0, s + 0.11); }
        o.start(t); o.stop(t + k * 0.16 + 0.1);
        this.timer = setTimeout(chirp, 700 + Math.random() * 2200);
      };
      chirp();
    }
  },
  stop() {
    clearTimeout(this.timer);
    const old = this.nodes, out = this.out; this.nodes = [];
    if (out && this.ctx) { try { out.gain.cancelScheduledValues(this.ctx.currentTime); out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2); } catch (e) {} }
    setTimeout(() => { old.forEach((n) => { try { n.stop(); } catch (e) {} }); try { out && out.disconnect(); } catch (e) {} }, 800);
  }
};

// ---------- data shaping ----------
function prep(raw) {
  D = raw;
  D.motifs = Object.assign({}, raw.hijrah.motifs, raw.motifs);
  // Hijrah checkpoints into the common question shape: [q, opts, why, who, fact, place, story]
  D.hijrahQ = { qs: raw.hijrah.cps.map((c) => ({ a: c.a, m: c.m, x: c.x, y: c.y, tr: Object.fromEntries(Object.entries(c.tr).map(([l, t]) => [l, [t[2], t[3], t[4], t[5], t[6], t[0], t[1]]])) })) };
}
const GAME_INFO = {
  hijrah: { idx: 0 }, madinah: { idx: 1, data: 'madinah', quiz: true }, badr: { idx: 2, data: 'badr' }, uhud: { idx: 3, data: 'uhud', quiz: true },
  khandaq: { idx: 4, data: 'khandaq', quiz: true }, hudaibiyah: { idx: 5, data: 'hudaibiyah' }, 'garis-masa': { idx: 6 }, sahabat: { idx: 7, data: 'sahabat' }
};
const gameName = (id) => { const i = GAME_INFO[id] ? GAME_INFO[id].idx : -1; return i >= 0 ? D.hub.games[i].tr[st.lang][0] : id; };

// ---------- router ----------
function route() {
  cancelAnimationFrame(raf); raf = 0;
  const h = decodeURIComponent(location.hash.replace('#', ''));
  if (h !== 'akaun') st.note = '';
  if (ROUTES.includes(h)) startGame(h);
  else { game = null; if (h === 'akaun') { st.view = 'account'; if (st.me) { loadBoard(); loadRank(); } } else st.view = 'home'; render(); }
  window.scrollTo(0, 0);
}
function render() {
  if (!D) return;
  if (game) { app.className = 'v-game'; return renderGame(); }
  app.className = st.view === 'account' ? 'v-acct' : 'v-home';
  app.innerHTML = st.view === 'account' ? viewAccount() : '<div class="home">' + viewHome() + '</div>';
}

// ---------- home ----------
function viewHome() {
  const T = D.hub.text[st.lang], u = U();
  const chip = st.me ? palmIcon + '<span>' + (st.me.streak || 0) + '</span>' : '<span>' + u.login + '</span>';
  const soundIcon = st.soundOn ? 'M4 9h4l5-4v14l-5-4H4zM17 8a5 5 0 0 1 0 8M19.5 5.5a9 9 0 0 1 0 13' : 'M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6';
  const sounds = D.hub.sounds.map(([id, icon, lab]) => {
    const on = st.soundOn && st.sound === id;
    return '<button type="button" data-a="sound" data-v="' + id + '" aria-pressed="' + on + '" style="min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:12px;padding:6px 2px;border:1px solid ' + (on ? '#0E3B2C' : '#D6C9AC') + ';color:' + (on ? '#F5F0E6' : '#1E5B45') + ';background:' + (on ? '#0E3B2C' : '#FBF8F1') + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + icon + '"></path></svg><span style="font-size:11px;font-weight:500">' + esc(lab[st.lang]) + '</span></button>';
  }).join('');
  const nOpen = Object.values(st.open).filter(Boolean).length;
  const cards = D.hub.games.map((g, i) => {
    const on = !!st.open[i], tr = g.tr[st.lang];
    return '<div class="card" style="perspective:1000px;height:150px"><div style="position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.22,.7,.2,1);transform:rotateY(' + (on ? 180 : 0) + 'deg)">' +
      '<button type="button" data-a="flip" data-i="' + i + '" aria-label="' + esc(T.secret + ' ' + (i + 1)) + '" style="position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border:0;border-radius:14px;padding:8px;background:#0E3B2C;display:flex"><span style="flex:1;border:1px solid #5E7A5E;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;position:relative"><svg style="position:absolute;inset:0;margin:auto" width="96" height="96" viewBox="0 0 100 100" fill="none" stroke="#2D5A47" stroke-width="1" aria-hidden="true"><path d="M50 6l12 30 30-12-12 30 12 12-30 0 12 30-30-12-12 30-12-30-30 12 12-30-12-12 30 0-12-30 30 12z"></path></svg><span style="position:relative;font-family:Amiri,serif;font-size:40px;line-height:1;color:#C9A86A">' + g.ar + '</span><span style="position:relative;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#B9C8BC">' + esc(T.secret) + '</span></span></button>' +
      '<div style="position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateY(180deg);border-radius:14px;background:#FBF8F1;border:1px solid #DCCFB4;padding:10px 12px;display:flex;flex-direction:column;gap:4px">' +
      (on ? '<svg width="100%" height="58" viewBox="0 0 160 80" fill="none" stroke="#1E5B45" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svgPaths(g.paths, 'draw') + g.dots.map((d) => '<circle class="tw" cx="' + d.x + '" cy="' + d.y + '" r="1.6" fill="#A8854D" stroke="none"></circle>').join('') + '</svg>' : '<div style="height:58px"></div>') +
      '<div class="serif" style="font-size:16px;font-weight:700;line-height:1.1;color:#0E3B2C">' + esc(tr[0]) + '</div>' +
      '<button type="button" data-a="view" data-i="' + i + '" style="margin-top:auto;min-height:32px;border:0;background:transparent;padding:0;text-align:left;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#7A5E2E">' + esc(T.explore) + ' →</button></div></div></div>';
  }).join('');
  let sheet = '';
  if (st.active !== null) {
    const g = D.hub.games[st.active], tr = g.tr[st.lang];
    sheet = '<div class="veil" data-a="close-bg"><div class="sheet" role="dialog" aria-label="' + esc(tr[0]) + '"><div style="display:flex;justify-content:space-between;align-items:center"><div class="kick">' + esc(tr[1]) + '</div><button type="button" class="circ" style="border:0" data-a="close" aria-label="' + esc(T.close) + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E3B2C" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>' +
      '<div class="scene" style="height:170px"><svg width="300" height="150" viewBox="0 0 160 80" fill="none" stroke="#E9DCC0" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svgPaths(g.paths, 'draw') + g.dots.map((d) => '<circle class="tw" cx="' + d.x + '" cy="' + d.y + '" r="1.2" fill="#C9A86A" stroke="none"></circle>').join('') + '</svg></div>' +
      '<h2 class="serif" style="margin:4px 0 0;font-size:30px;font-weight:600;line-height:1.05;color:#0E3B2C">' + esc(tr[0]) + '</h2><p style="margin:0;font-size:14px;line-height:1.6;color:#3E4D45">' + esc(tr[2]) + '</p>' +
      '<a class="btn" href="#' + ROUTES[st.active] + '" style="margin-top:6px;min-height:50px">' + esc(T.start) + '</a></div></div>';
  }
  return '<div class="top h-top">' + langBtns() + '<div style="display:flex;gap:8px"><a href="#akaun" aria-label="' + esc(T.account) + '" style="min-height:44px;padding:0 12px;border-radius:999px;border:1px solid #C9B88F;display:flex;align-items:center;gap:6px;text-decoration:none;color:#0E3B2C;font-size:13px;font-weight:600">' + chip + '</a>' +
    '<button type="button" class="circ" data-a="mute" aria-label="' + esc(T.soundLabel) + '" aria-pressed="' + st.soundOn + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E3B2C" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + soundIcon + '"></path></svg></button></div></div>' +
    '<section class="h-intro" style="padding:14px 28px 6px;text-align:center;display:flex;flex-direction:column;align-items:center"><div style="font-family:Amiri,serif;font-size:30px;line-height:1.3;color:#1E5B45" lang="ar" dir="rtl">السيرة النبوية</div><svg width="150" height="12" viewBox="0 0 150 12" fill="none" stroke="#A8854D" stroke-width="1" aria-hidden="true"><path d="M0 6h62M88 6h62M75 1l5 5-5 5-5-5z"></path></svg><h1 class="serif" style="margin:10px 0 0;font-size:38px;font-weight:600;line-height:1.05;color:#0E3B2C;text-wrap:balance">' + esc(T.title) + '</h1><p style="margin:10px 0 0;max-width:320px;font-size:14px;line-height:1.55;color:#4F5E56">' + esc(T.sub) + '</p></section>' +
    '<section class="h-sound" style="margin:16px 22px 0;padding-top:14px;border-top:1px solid #DED3BC"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="kick">' + esc(T.soundTitle) + '</div><div style="font-size:12px;color:#5C6B63">' + esc(st.soundOn ? T.on : T.off) + '</div></div><div style="margin-top:10px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">' + sounds + '</div></section>' +
    '<section class="h-cards" style="margin:22px 22px 0"><div style="display:flex;justify-content:space-between;align-items:baseline"><h2 class="serif" style="margin:0;font-size:22px;font-weight:600;color:#0E3B2C">' + esc(T.cardsTitle) + '</h2><div style="font-size:12px;color:#5C6B63">' + nOpen + ' / 8 ' + esc(T.opened) + '</div></div><div class="cardgrid" style="margin-top:12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">' + cards + '</div></section>' +
    '<section class="h-fact" style="margin:20px 22px 0;padding:14px 16px;border:1px solid #DCCFB4;border-radius:12px;background:#FBF8F1"><div class="kick">' + esc(T.factTitle) + '</div><div class="serif" style="margin-top:6px;font-size:16px;line-height:1.4">' + esc(T.fact) + '</div></section>' +
    shareBlock() +
    '<p class="h-note" style="margin:16px 22px 24px;font-size:12px;line-height:1.5;color:#6B7A72">' + esc((Store.mode === 'shared' || Store.mode === 'api') ? U().shared : U().device) + '</p>' + sheet;
}
function shareBlock() {
  if (!SHARE_URL) return '';
  const u = U();
  return '<section class="h-share" style="margin:20px 22px 0;padding:16px;border-radius:14px;background:#0E3B2C;color:#F5F0E6;display:flex;gap:14px;align-items:center"><img src="qr.png" width="104" height="104" alt="QR" style="background:#fff;border-radius:8px;padding:4px;flex:none"><div><div class="kick" style="color:#C9A86A">' + esc(u.share) + '</div><p style="margin:4px 0 8px;font-size:13px;line-height:1.45;color:#E3F2EA">' + esc(u.shareText) + '</p><button type="button" data-a="copy" style="min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #C9A86A;background:transparent;color:#F5E6B8;font-size:13px;font-weight:600">' + esc(st.copied ? u.copied : u.copy) + '</button></div></section>';
}

// ---------- account ----------
const PALM = [
  ['M30 66v-6', 'M30 60c-3-2-5-2-7 0M30 60c3-2 5-2 7 0'],
  ['M30 66V46', 'M30 46c-6-5-12-4-16 0M30 46c6-5 12-4 16 0', 'M30 46c-2-5 0-9 4-11'],
  ['M30 66C31 52 31 38 30 26', 'M30 26c-8-7-18-6-24 0M30 26c8-7 18-6 24 0', 'M30 26c-5-1-11 3-13 10M30 26c5-1 11 3 13 10', 'M30 26c-2-6 0-12 5-15'],
  ['M30 66C31 50 31 32 30 16', 'M30 16c-9-8-20-7-26 0M30 16c9-8 20-7 26 0', 'M30 16c-6-1-12 3-15 11M30 16c6-1 12 3 15 11', 'M30 16c-2-6 0-11 5-14']
];
const stageOf = (s) => (s >= 14 ? 3 : s >= 7 ? 2 : s >= 3 ? 1 : 0);
function liveStreak(p) { const t = today(); return p.last === t || p.last === addDays(t, -1) || (p.last === addDays(t, -2) && p.freezes > 0) ? p.streak || 0 : 0; }
function viewAccount() {
  const u = U();
  const head = '<div class="top"><a class="circ" href="#" aria-label="' + esc(u.back) + '">' + backArrow + '</a><div class="serif" style="flex:1;text-align:center;font-size:20px;font-weight:700;color:#0E3B2C">' + esc(st.me ? st.me.name : u.login) + '</div>' + langBtns() + '</div>';
  if (!st.me) {
    const dots = [0, 1, 2, 3].map((i) => '<div style="width:16px;height:16px;border-radius:50%;' + (i < st.pin.length ? 'background:#0E3B2C' : 'border:1.5px solid #A8854D') + '"></div>').join('');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((k) => k ? '<button type="button" data-a="key" data-v="' + k + '" aria-label="' + (k === 'del' ? esc(u.del) : k) + '" style="min-height:56px;border-radius:14px;border:1px solid #D6C9AC;background:#FBF8F1;color:#0E3B2C;font-size:22px;font-family:\'Cormorant Garamond\',serif;font-weight:600">' + (k === 'del' ? '⌫' : k) + '</button>' : '<span></span>').join('');
    return head + '<form data-f="login" class="login" style="padding:10px 26px 28px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px" class="rise">' +
      '<div style="font-family:Amiri,serif;font-size:26px;color:#1E5B45" lang="ar" dir="rtl">السيرة النبوية</div><p style="margin:0;max-width:320px;font-size:14px;line-height:1.55;color:#4F5E56">' + esc(u.loginIntro) + '</p>' +
      '<label for="pname" class="kick" style="align-self:stretch;text-align:left">' + esc(u.nameLabel) + '</label><input id="pname" name="pname" type="text" maxlength="24" autocomplete="nickname" value="' + esc(st.name) + '" placeholder="' + esc(u.namePh) + '" style="align-self:stretch;min-height:50px;padding:0 14px;border-radius:12px;border:1px solid #C9B88F;background:#FBF8F1;font-size:16px;color:#1B2B24">' +
      '<div class="kick" style="align-self:stretch;text-align:left">' + esc(u.pinLabel) + '</div><div class="' + (st.shake ? 'shake' : '') + '" role="status" aria-label="' + st.pin.length + ' / 4" style="display:flex;gap:14px">' + dots + '</div>' +
      '<div style="width:264px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">' + keys + '</div>' +
      '<div role="status" style="min-height:20px;font-size:13px;color:#7A2E14">' + esc(st.msg) + '</div><button type="submit" class="btn" style="min-height:52px">' + esc(u.enter) + '</button><p style="margin:0;font-size:12px;line-height:1.5;color:#6B7A72">' + esc(u.pinNote) + '</p><p style="margin:0;font-size:12px;line-height:1.5;color:#6B7A72">' + esc((Store.mode === 'shared' || Store.mode === 'api') ? u.shared : u.device) + '</p></form>';
  }
  const tabs = '<nav class="acctabs" aria-label="' + esc(u.profile) + '" style="padding:4px 22px 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">' + [['profile', u.profile], ['rank', u.rank], ['logout', u.logout]].map(([id, l]) => '<button type="button" data-a="tab" data-v="' + id + '" aria-pressed="' + (st.acctTab === id) + '" style="min-height:44px;border-radius:12px;font-size:13px;font-weight:600;' + (st.acctTab === id ? 'background:#0E3B2C;color:#F5F0E6;border:0' : 'background:transparent;color:#0E3B2C;border:1px solid #C9B88F') + '">' + esc(l) + '</button>').join('') + '</nav>';
  const note = st.note ? '<div class="rise" role="status" style="margin:12px 22px 0;padding:10px 12px;border-radius:10px;background:#E6F0EA;color:#14523A;font-size:13px">' + esc(st.note) + '</div>' : '';
  return head + tabs + note + (st.acctTab === 'rank' ? viewRank() : viewProfile());
}
function viewProfile() {
  const u = U(), p = st.me, s = liveStreak(p), sg = stageOf(s);
  const dates = sg === 3 ? [[26, 22], [29, 24], [33, 22], [31, 20]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.8" fill="#C9864A" stroke="none"></circle>').join('') : '';
  const ws = weekStart(today());
  const week = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const d = addDays(ws, i), played = (p.days || []).includes(d), fr = (p.frozen || []).includes(d);
    const sty = played ? 'background:#1E5B45;color:#F5E6B8' : fr ? 'background:#F0E3C6;color:#8A6A35;border:1px solid #C9A86A' : 'border:1px solid #C9B88F;color:#A8B3AC';
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><div style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;' + sty + '">' + (played ? '●' : fr ? '◆' : '○') + '</div><div style="font-size:10px;color:#5C6B63">' + DAYN[st.lang][i] + '</div></div>';
  }).join('');
  const hist = (p.history || []).length ? p.history.slice(0, 12).map((h) => '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:10px 0;border-bottom:1px solid #E3DBC8"><div><div style="font-size:14px;font-weight:500">' + esc(gameName(h.g)) + '</div><div style="font-size:11px;color:#6B7A72">' + esc(h.d) + '</div></div><div class="serif" style="font-size:20px;font-weight:600;color:#1E5B45">+' + Number(h.pts) + '</div></div>').join('') : '<p style="font-size:13px;color:#6B7A72">' + esc(u.noHistory) + '</p>';
  const myRank = st.myRank ? '#' + st.myRank : '–';
  return '<div class="rise prof" style="padding:14px 22px 28px;display:flex;flex-direction:column;gap:14px"><div class="pl" style="display:flex;flex-direction:column;gap:14px">' +
    '<div style="border-radius:18px;background:#0E3B2C;color:#F5F0E6;padding:18px;display:flex;gap:14px;align-items:center"><svg width="110" height="130" viewBox="0 0 60 70" fill="none" stroke="#E9DCC0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 110px"><path d="M8 66h44" stroke="#2D5A47"></path><g class="sway">' + svgPaths(PALM[sg], 'draw') + dates + '</g></svg>' +
    '<div><div class="kick" style="color:#C9A86A">' + esc(u.streakTitle) + '</div><div class="serif" style="font-size:44px;font-weight:600;line-height:1">' + s + '</div><div style="font-size:13px;color:#C9D8CE">' + esc(u.days) + ' · ' + esc(u.stages[sg]) + '</div><div style="margin-top:10px;font-size:12px;color:#F5E6B8">◆ ' + (p.freezes || 0) + ' ' + esc(u.freeze) + '</div></div></div>' +
    '<div><div class="kick">' + esc(u.week) + '</div><div style="margin-top:8px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px">' + week + '</div><div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px 14px;font-size:11px;color:#5C6B63"><span>● ' + esc(u.played) + '</span><span style="color:#8A6A35">◆ ' + esc(u.saved) + '</span><span>○ ' + esc(u.missed) + '</span></div></div>' +
    '<div style="padding:12px 14px;border-radius:12px;border:1px solid #DCCFB4;background:#FBF8F1"><div class="serif" style="font-size:16px;line-height:1.4">' + esc(u.hadith) + '</div><div style="margin-top:4px;font-size:11px;color:#7A5E2E">' + esc(u.hadithSrc) + '</div></div>' +
    '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><div style="padding:12px;border-radius:12px;background:#FBF8F1;border:1px solid #DCCFB4"><div style="font-size:11px;color:#5C6B63">' + esc(u.total) + '</div><div class="serif" style="font-size:28px;font-weight:600;color:#0E3B2C">' + (p.total || 0) + '</div></div><div style="padding:12px;border-radius:12px;background:#FBF8F1;border:1px solid #DCCFB4"><div style="font-size:11px;color:#5C6B63">' + esc(u.rankNow) + '</div><div class="serif" style="font-size:28px;font-weight:600;color:#0E3B2C">' + myRank + '</div></div></div>' +
    '</div><div class="pr"><div class="kick">' + esc(u.history) + '</div><div style="margin-top:6px">' + hist + '</div></div></div>';
}
function viewRank() {
  const u = U();
  const per = '<div style="display:flex;gap:6px">' + [['week', u.weekP], ['all', u.allP]].map(([id, l]) => '<button type="button" data-a="period" data-v="' + id + '" aria-pressed="' + (st.period === id) + '" style="flex:1;min-height:40px;border-radius:999px;font-size:13px;font-weight:600;' + (st.period === id ? 'background:#0E3B2C;color:#F5F0E6;border:0' : 'background:transparent;color:#0E3B2C;border:1px solid #C9B88F') + '">' + esc(l) + '</button>').join('') + '</div>';
  let rows;
  if (!st.board || st.boardFor !== st.period) rows = '<p style="font-size:13px;color:#6B7A72">' + esc(u.loading) + '</p>';
  else if (!st.board.length) rows = '<p style="font-size:13px;color:#6B7A72">' + esc(u.empty) + '</p>';
  else rows = st.board.map((r, i) => {
    const mine = r.key === st.meKey, pts = st.period === 'week' ? r.weekPts || 0 : r.total || 0, s = liveStreak(r);
    return '<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;' + (mine ? 'background:#E6F0EA;border:1px solid #1E5B45' : 'background:#FBF8F1;border:1px solid #E3DBC8') + '"><div style="flex:0 0 30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;' + (i < 3 ? 'background:#0E3B2C;color:#E9C46A' : 'background:#F0E8D6;color:#7A5E2E') + '">' + (i + 1) + '</div><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(r.name) + (mine ? ' (' + esc(u.you) + ')' : '') + '</div><div style="font-size:11px;color:#6B7A72">' + s + ' ' + esc(u.streakSub) + ' · ' + esc(u.stages[stageOf(s)]) + '</div></div><div class="serif" style="font-size:20px;font-weight:600;color:#0E3B2C">' + Number(pts) + '</div></div>';
  }).join('');
  return '<div class="rise rankw" style="padding:14px 22px 28px;display:flex;flex-direction:column;gap:10px">' + per + '<p style="margin:0;font-size:12px;color:#6B7A72">' + esc((Store.mode === 'shared' || Store.mode === 'api') ? u.shared : u.device) + '</p>' + rows + '</div>';
}
async function loadBoard() {
  const p = st.period; st.board = null; st.boardFor = '';
  const list = await Store.board(p);
  if (st.period === p) { st.board = list; st.boardFor = p; if (!game) render(); }
}
async function loadRank() {
  const list = await Store.board('all');
  const i = list.findIndex((r) => r.key === st.meKey);
  st.myRank = i >= 0 ? i + 1 : 0;
  if (!game && st.view === 'account') render();
}
async function doLogin() {
  const u = U(), name = ($('#pname') ? $('#pname').value : st.name).trim();
  st.name = name;
  if (!name) { st.msg = u.needName; st.shake = 1; return render(); }
  if (st.pin.length !== 4) { st.msg = u.needPin; st.shake = 1; return render(); }
  const key = Store.key(name), h = await hashPin(key, st.pin);
  const res = await Store.login(key, name, h);
  if (res.bad) { st.msg = u.badPin; st.pin = ''; st.shake = 1; return render(); }
  const p = res.player;
  let note = res.created ? u.welcome : '';
  st.me = p; st.meKey = key; st.pin = ''; st.msg = ''; st.shake = 0; st.acctTab = 'profile';
  LS.set('me', key); LS.set('meh', h);
  if (st.pending) { const r = st.pending; st.pending = null; await record(r.g, r.pts); note = U().savedOk; }
  st.note = note;
  loadBoard(); loadRank();
  render();
}
async function record(gameId, pts) {
  if (!st.me) { st.pending = { g: gameId, pts }; return { saved: false, msgs: [] }; }
  const fresh = (await Store.get(st.meKey)) || JSON.parse(JSON.stringify(st.me));
  const msgs = applyResult(fresh, gameId, pts);
  const ok = await Store.put(st.meKey, fresh);
  st.me = fresh;
  return { saved: ok, msgs };
}

// ---------- games: common pieces ----------
function gameHeader(title, status) {
  return '<div class="top"><a class="circ" href="#" aria-label="' + esc(U().back) + '">' + backArrow + '</a><div style="flex:1;text-align:center"><div class="kick" style="font-size:10px">' + esc(title) + '</div><div class="serif" style="font-size:18px;font-weight:700;color:#0E3B2C">' + esc(status) + '</div></div>' + langBtns() + '</div>';
}
function progressBar(n, cur, done) {
  return '<div style="padding:0 22px;display:flex;gap:4px;align-items:center" aria-hidden="true">' + Array.from({ length: n }, (_, i) => '<div style="flex:1;height:3px;border-radius:2px;background:' + (i < cur || done ? '#1E5B45' : i === cur ? '#A8854D' : '#DED3BC') + '"></div>').join('') + '<div style="margin-left:8px;font-size:12px;font-weight:600;color:#7A5E2E;white-space:nowrap">' + game.points + ' ' + esc(U().pts) + '</div></div>';
}
const qTr = (Q) => Q.tr[st.lang];
function optsHtml(Q, marks2) {
  const g = game, tr = qTr(Q), mk = marks2 || ['A', 'B', 'C', 'D'];
  return tr[1].map((text, i) => {
    const right = i === Q.a, wr = g.wrong.includes(i);
    const cls = g.solved && right ? ' ok' : wr ? ' no' : '';
    const m = g.solved && right ? '✓' : wr ? '✕' : mk[i];
    return '<button type="button" class="opt' + cls + '" data-a="opt" data-i="' + i + '"' + (g.solved || wr ? ' disabled' : '') + '><span class="m">' + m + '</span><span style="flex:1;font-size:14px;line-height:1.4">' + esc(text) + '</span></button>';
  }).join('');
}
function feedbackHtml(Q) {
  const g = game, tr = qTr(Q), u = U();
  if (!g.solved) return g.wrong.length ? '<div class="rise" style="font-size:13px;line-height:1.5;color:#7A2E14">' + esc(u.tryAgain) + '</div>' : '';
  const fact = Q.m && tr[4] ? '<div class="fact">' + motifSvg(Q.m) + '<div style="flex:1"><div class="kick" style="font-size:10px;color:#C9A86A">' + esc(u.fun) + ' · ' + esc(tr[3]) + '</div><div style="margin-top:3px;font-size:13px;line-height:1.5">' + esc(tr[4]) + '</div></div></div>' : '';
  return '<div class="rise" style="display:flex;flex-direction:column;gap:10px"><div class="kick" style="color:#1E5B45">+' + g.gain + ' ' + esc(u.pts) + '</div><div style="font-size:13px;line-height:1.55;color:#3E4D45">' + esc(tr[2]) + '</div>' + fact + '<button type="button" class="btn" data-a="resume">' + esc(u.cont) + '</button></div>';
}
function quizSheet(Q, label) {
  return '<div class="veil"><div class="sheet" role="dialog" aria-label="' + esc(qTr(Q)[0]) + '"><div class="kick" style="font-size:10px">' + esc(label) + '</div>' + (qTr(Q)[6] ? '<p style="margin:0;font-size:14px;line-height:1.55;color:#3E4D45">' + esc(qTr(Q)[6]) + '</p>' : '') + '<div class="serif" style="font-size:21px;font-weight:700;line-height:1.2;color:#0E3B2C">' + esc(qTr(Q)[0]) + '</div>' + optsHtml(Q) + feedbackHtml(Q) + '</div></div>';
}
function endHtml(T, endPaths, total) {
  const u = U(), g = game;
  const saveLine = g.saveState === 'saving' ? u.loading : g.saveState === 'saved' ? u.savedOk : g.saveState === 'err' ? u.saveErr : g.saveState === 'need' ? u.saveHint : '';
  return '<div class="rise gend" style="position:absolute;inset:0;z-index:6;background:#F5F0E6;padding:28px 24px 24px;overflow-y:auto;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px">' +
    '<div class="scene" style="width:100%;height:180px;flex:none"><svg width="300" height="150" viewBox="0 0 160 80" fill="none" stroke="#E9DCC0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svgPaths(endPaths, 'draw') + '</svg></div>' +
    '<div class="kick">' + esc(T.endKicker) + '</div><h1 class="serif" style="margin:0;font-size:32px;font-weight:600;line-height:1.05;color:#0E3B2C">' + esc(T.endTitle) + '</h1><div class="serif" style="font-size:48px;font-weight:600;line-height:1;color:#1E5B45">' + g.points + ' ' + esc(u.pts) + '</div><div style="font-size:12px;color:#5C6B63">' + g.firstTry + ' / ' + total + ' ' + esc(u.firstTry) + '</div>' +
    (saveLine ? '<div role="status" style="font-size:13px;color:' + (g.saveState === 'need' ? '#7A5E2E' : '#14523A') + '">' + esc(saveLine) + '</div>' : '') + (g.msgs || []).map((m) => '<div style="font-size:13px;color:#8A6A35">◆ ' + esc(m) + '</div>').join('') +
    '<p style="margin:0;max-width:320px;font-size:14px;line-height:1.6;color:#3E4D45">' + esc(T.endText) + '</p><div style="margin-top:6px;width:100%;display:flex;flex-direction:column;gap:8px"><button type="button" class="btn ghost" data-a="restart">' + esc(u.again) + '</button><a class="btn gold" href="#akaun">' + esc(st.me ? u.rating : u.saveHint) + '</a><a class="btn" href="#">' + esc(u.home) + '</a></div></div>';
}
async function finishGame() {
  const g = game; g.phase = 'end'; g.saveState = st.me ? 'saving' : 'need'; render();
  const r = await record(g.id, g.points);
  if (game !== g) return;
  g.saveState = st.me ? (r.saved ? 'saved' : 'err') : 'need'; g.msgs = r.msgs;
  render();
}
function answer(i) {
  const g = game, Q = g.qs[g.stage];
  if (g.solved || g.phase === 'end') return;
  if (i === Q.a) {
    g.gain = [10, 5, 2, 0][Math.min(g.wrong.length, 3)] + (g.cfg.bonus ? g.cfg.bonus(g) : 0);
    g.points += g.gain; if (!g.wrong.length) g.firstTry++; g.solved = true;
  } else if (!g.wrong.includes(i)) { g.wrong.push(i); g.shakeN = (g.shakeN || 0) + 1; }
  render();
}
function resume() {
  const g = game;
  if (g.stage >= g.qs.length - 1) {
    if (g.cfg.last) { g.cfg.last(g); render(); return startLoop(); }
    return finishGame();
  }
  g.stage++; g.phase = 'act'; g.wrong = []; g.solved = false;
  if (g.cfg.next) g.cfg.next(g);
  render();
  if (g.cfg.loop) startLoop();
}
function shuffleQ(Q) {
  const n = (Q.tr && Q.tr.ms && Q.tr.ms[1] || []).length;
  if (n < 3) return Q;
  const perm = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const tr = {};
  for (const [l, t] of Object.entries(Q.tr)) { const c = t.slice(); c[1] = perm.map((i) => t[1][i]); tr[l] = c; }
  return Object.assign({}, Q, { a: perm.indexOf(Q.a), tr });
}
function startGame(id) {
  const cfg = CFG[id];
  game = { id, cfg, stage: 0, phase: 'act', wrong: [], solved: false, points: 0, firstTry: 0, qs: cfg.qs().map(shuffleQ) };
  cfg.init(game);
  render();
  if (cfg.loop) startLoop();
}
function startLoop() {
  cancelAnimationFrame(raf);
  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!game || !game.cfg.loop) return;
    game.cfg.loop(game, dt);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}
function renderGame() {
  const g = game, html = g.cfg.view(g);
  app.innerHTML = '<div class="gw" style="position:relative;min-height:100vh;display:flex;flex-direction:column;padding-bottom:28px">' + html + '</div>';
  if (WIDE.matches) splitCols(app.firstElementChild);
  if (g.cfg.after) g.cfg.after(g);
}
// desktop: stage on the left, everything else on the right
const WIDE = window.matchMedia('(min-width: 900px)');
WIDE.addEventListener && WIDE.addEventListener('change', () => render());
function splitCols(w) {
  const stage = w.querySelector(':scope > .gstage');
  if (!stage) return;
  const cols = document.createElement('div'); cols.className = 'gcols';
  const L = document.createElement('div'); L.className = 'gl';
  const R = document.createElement('div'); R.className = 'gr';
  const kids = Array.from(w.children);
  w.insertBefore(cols, kids[2] || null);
  cols.append(L, R); L.append(stage);
  kids.slice(2).forEach((k) => { if (k === stage || k.classList.contains('veil') || k.classList.contains('gend')) return; R.append(k); });
}
const dataT = (k) => D[k].text[st.lang];
const stdTop = (g, k) => gameHeader(dataT(k).game, g.phase === 'end' ? dataT(k).endTitle : U().stage + ' ' + (g.stage + 1) + ' / ' + g.qs.length) + progressBar(g.qs.length, g.stage, g.phase === 'end');
const stdTail = (g, k, quiz) => (quiz && g.phase === 'quiz' ? quizSheet(g.qs[g.stage], U().question + ' ' + (g.stage + 1) + ' / ' + g.qs.length) : '') + (g.phase === 'end' ? endHtml(dataT(k), D[k].endPaths, g.qs.length) : '');

// ---------- game configs ----------
const CFG = {};

// Hijrah: joystick map with checkpoints
CFG.hijrah = {
  qs: () => D.hijrahQ.qs,
  init(g) { Object.assign(g, { x: 160, y: 444, sx: 160, sy: 444, t: 0, toast: 0, kx: 0, ky: 0 }); },
  scouts(t) { return [[225 + Math.sin(t * 0.9) * 25, 372], [150, 325 + Math.sin(t * 0.7 + 1) * 35], [105 + Math.sin(t * 0.8 + 2) * 45, 262], [110 + Math.sin(t * 0.6) * 30, 160 + Math.cos(t * 0.6) * 30]]; },
  loop(g, dt) {
    g.t += dt;
    const sc = this.scouts(g.t);
    if (g.phase === 'act') {
      g.x = Math.max(8, Math.min(342, g.x + g.kx * 70 * dt)); g.y = Math.max(8, Math.min(462, g.y + g.ky * 70 * dt));
      if (g.t > g.toast - 1.2 && sc.some(([x, y]) => Math.hypot(x - g.x, y - g.y) < 16)) { g.x = g.sx; g.y = g.sy; g.toast = g.t + 2; $('#toast') && ($('#toast').hidden = false); }
      if (g.stage < g.qs.length && !g.reached) {
        const c = g.qs[g.stage];
        if (Math.hypot(c.x - g.x, c.y - g.y) < 14) { g.phase = 'quiz'; g.wrong = []; g.solved = false; g.kx = g.ky = 0; return render(); }
      } else if (g.reached && Math.hypot(228 - g.x, 50 - g.y) < 18) { return finishGame(); }
    }
    if ($('#toast') && g.t > g.toast) $('#toast').hidden = true;
    const p = $('#pl'), pg = $('#plg');
    if (p) { p.setAttribute('cx', g.x); p.setAttribute('cy', g.y); pg.setAttribute('cx', g.x); pg.setAttribute('cy', g.y); }
    sc.forEach(([x, y], i) => { const a = $('#sc' + i), b = $('#sg' + i); if (a) { a.setAttribute('cx', x); a.setAttribute('cy', y); b.setAttribute('cx', x); b.setAttribute('cy', y); } });
  },
  next(g) { const c = g.qs[g.stage - 1]; g.sx = g.x = c.x; g.sy = g.y = c.y; g.kx = g.ky = 0; },
  last(g) { const c = g.qs[g.stage]; g.sx = g.x = c.x; g.sy = g.y = c.y; g.kx = g.ky = 0; g.reached = true; g.phase = 'act'; g.wrong = []; g.solved = false; },
  view(g) {
    const T = D.hijrah.text[st.lang], u = U();
    const pts = [[160, 444]].concat(g.qs.map((c) => [c.x, c.y])).concat([[228, 50]]);
    const cps = g.qs.map((c, i) => {
      const done = i < g.stage || g.reached, cur = i === g.stage && !g.reached;
      return (cur && g.phase === 'act' ? '<circle class="ring" cx="' + c.x + '" cy="' + c.y + '" r="12" fill="none" stroke="#C9A86A" stroke-width="1.5"></circle>' : '') + '<circle cx="' + c.x + '" cy="' + c.y + '" r="9" fill="' + (done ? '#C9A86A' : cur ? '#1E5B45' : '#0E3B2C') + '" stroke="' + (done || cur ? '#C9A86A' : '#5E7A5E') + '" stroke-width="1.2"></circle><text x="' + c.x + '" y="' + (c.y + 3) + '" fill="' + (done ? '#0E3B2C' : cur ? '#F5E6B8' : '#5E7A5E') + '" font-size="9" font-weight="600" text-anchor="middle">' + (i + 1) + '</text>';
    }).join('');
    const stars = [[60, 30], [120, 60], [300, 40], [270, 120], [90, 180], [320, 220], [200, 250], [140, 420]].map(([x, y], i) => '<circle class="tw" cx="' + x + '" cy="' + y + '" r="1" fill="#C9A86A" style="animation-delay:' + (i * 0.37).toFixed(2) + 's"></circle>').join('');
    const scouts = this.scouts(g.t).map(([x, y], i) => '<circle id="sg' + i + '" cx="' + x + '" cy="' + y + '" r="22" fill="#E07A3A" opacity="0.16"></circle><circle id="sc' + i + '" cx="' + x + '" cy="' + y + '" r="5" fill="#E07A3A"></circle>').join('');
    const nextName = g.reached ? T.goalEnd : T.goalNext + ' ' + (g.stage + 1) + ': ' + qTr(g.qs[g.stage])[5];
    const status = g.phase === 'end' ? T.endTitle : T.checkpoint + ' ' + Math.min(g.stage + 1, 10) + ' / 10';
    return gameHeader(T.game, status) + progressBar(10, g.reached ? 10 : g.stage, g.phase === 'end') +
      '<div class="gstage gmap" style="margin:10px 20px 0;position:relative;border-radius:16px;overflow:hidden;background:#0E3B2C"><svg viewBox="0 0 350 470" role="img" aria-label="' + esc(T.mapLabel) + '" style="display:block;width:100%;height:auto">' +
      '<path d="M0 0h38c-8 40 6 80-4 120s8 90 0 130 6 100-2 140 4 60 0 80H0z" fill="#123E48"></path><path d="M180 90c30-10 60 0 80 20M120 250c40-20 90-10 120 10M260 300c20 10 40 30 50 60" fill="none" stroke="#1A4A38" stroke-width="10" stroke-linecap="round"></path>' + stars +
      '<path d="M' + pts.map((p) => p.join(' ')).join(' L') + '" fill="none" stroke="#5E7A5E" stroke-width="1.4" stroke-dasharray="2 5" stroke-linecap="round"></path>' +
      '<text x="14" y="250" fill="#6F9AA3" font-size="9" letter-spacing="2" transform="rotate(-90 14 250)">' + esc(T.sea) + '</text><path d="M216 44a12 12 0 0 1 24 0M212 44h32v12h-32zM250 56V30M247 30h6" fill="none" stroke="#E9DCC0" stroke-width="1.2"></path><text x="228" y="72" fill="#E9DCC0" font-size="10" text-anchor="middle">' + esc(T.quba) + '</text>' +
      '<path d="M182 404h24v14h-24zM186 404l8-6 8 6" fill="none" stroke="#9FB6A8" stroke-width="1"></path><text x="170" y="436" fill="#9FB6A8" font-size="10" text-anchor="middle">' + esc(T.makkah) + '</text><path d="M296 452c0-14 10-22 20-22s20 8 20 22" fill="none" stroke="#9FB6A8" stroke-width="1"></path><text x="316" y="466" fill="#9FB6A8" font-size="9" text-anchor="middle">' + esc(T.thawr) + '</text>' +
      cps + scouts + '<circle id="plg" cx="' + g.x + '" cy="' + g.y + '" r="16" fill="#F5E6B8" opacity="0.18"></circle><circle id="pl" cx="' + g.x + '" cy="' + g.y + '" r="6" fill="#F5E6B8" stroke="#0E3B2C" stroke-width="1.5"></circle></svg>' +
      '<div id="toast" role="status" hidden style="position:absolute;left:12px;right:12px;top:12px;padding:10px 12px;border-radius:10px;background:rgba(245,240,230,.95);font-size:13px;color:#7A2E14">' + esc(T.caught) + '</div></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 24px 0"><div style="max-width:190px"><div class="kick" style="font-size:10px">' + esc(T.goalTitle) + '</div><div style="margin-top:4px;font-size:13px;line-height:1.45;color:#3E4D45">' + esc(nextName) + '</div><div style="margin-top:8px;display:flex;align-items:center;gap:6px;font-size:11px;color:#5C6B63"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="#E07A3A"></circle></svg>' + esc(T.legend) + '</div></div>' +
      '<div data-p="joy" role="application" aria-label="' + esc(T.joystick) + '" style="width:132px;height:132px;flex:none;border-radius:50%;background:#E9E1CF;border:1px solid #C9B88F;position:relative;touch-action:none;user-select:none;-webkit-user-select:none"><svg width="132" height="132" viewBox="0 0 132 132" fill="none" stroke="#B5A47F" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="position:absolute;inset:0"><path d="M60 16l6-6 6 6M60 116l6 6 6-6M16 60l-6 6 6 6M116 60l6 6-6 6"></path></svg><div id="knob" style="position:absolute;left:44px;top:44px;width:44px;height:44px;border-radius:50%;background:#0E3B2C;box-shadow:0 2px 6px rgba(14,59,44,.35);pointer-events:none"></div></div></div>' +
      '<p style="margin:12px 24px 0;font-size:12px;color:#6B7A72">' + esc(st.lang === 'kk' ? 'Компьютерде көрсеткі пернелерін де қолдануға болады.' : st.lang === 'en' ? 'On a computer you can also use the arrow keys.' : 'Di komputer, anda juga boleh menggunakan kekunci anak panah.') + '</p>' +
      (g.phase === 'quiz' ? quizSheet(g.qs[g.stage], T.checkpoint + ' ' + (g.stage + 1) + ' / 10 · ' + qTr(g.qs[g.stage])[5]) : '') +
      (g.phase === 'end' ? endHtml(T, ['M0 68h160', 'M62 48a18 18 0 0 1 36 0', 'M56 48h48v20H56z', 'M116 68V32M112 32h8', 'M28 68c1-12 1-20 0-28M28 40c-6-6-14-5-18-1M28 40c6-6 14-5 18-1'], 10) : '');
  }
};

// Madinah: collect materials, build the mosque
CFG.madinah = {
  qs: () => D.madinah.qs,
  init(g) { g.got = 0; g.bad = -1; },
  next(g) { g.got = 0; g.bad = -1; },
  view(g) {
    const M = D.madinah, T = dataT('madinah'), S = M.stages, s = Math.min(g.stage, 9), need = 3, R = M.res[st.lang];
    let built = '';
    S.forEach((p, i) => { const fresh = i === g.stage && g.solved; if (i < g.stage || fresh || g.phase === 'end') built += svgPaths(p.paths, fresh ? 'draw' : ''); });
    const ghost = g.phase !== 'end' && !g.solved ? S[s].paths.map((d) => '<path d="' + d + '" stroke="#C9A86A" stroke-dasharray="2 3" opacity=".7"></path>').join('') : '';
    const res = R.map((l, i) => '<button type="button" data-a="res" data-i="' + i + '" class="' + (g.bad === i ? (g.shakeN % 2 ? 'shake' : 'shake2') : '') + '" style="min-height:96px;border-radius:14px;border:1px solid #D6C9AC;background:#FBF8F1;color:#1B2B24;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1E5B45" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + M.icons[i] + '"></path></svg><span style="font-size:12px;font-weight:500;line-height:1.25;text-align:center">' + esc(l) + '</span></button>').join('');
    return stdTop(g, 'madinah') +
      '<div class="scene gstage" style="margin:12px 22px 0;height:220px"><svg width="330" height="186" viewBox="0 0 160 90" fill="none" stroke="#E9DCC0" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="max-width:100%"><path d="M0 80h160" stroke="#2D5A47"></path>' + ghost + built + '</svg><div style="position:absolute;left:14px;bottom:10px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#C9A86A">' + esc(S[s].name[st.lang]) + '</div></div>' +
      '<div style="padding:16px 22px 0"><div class="kick" style="font-size:10px">' + esc(T.taskTitle) + '</div><div style="margin-top:4px;display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div class="serif" style="font-size:22px;font-weight:700;line-height:1.15;color:#0E3B2C">' + esc(T.collect.replace('{n}', need).replace('{r}', R[S[s].res].toLowerCase())) + '</div><div class="serif" style="font-size:24px;font-weight:600;color:#1E5B45">' + Math.min(g.got, need) + ' / ' + need + '</div></div></div>' +
      '<div style="padding:14px 22px 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">' + res + '</div><p style="margin:14px 22px 0;font-size:13px;line-height:1.5;color:#5C6B63">' + esc(T.hint) + '</p>' + stdTail(g, 'madinah', true);
  },
  res(g, i) {
    if (g.phase !== 'act') return;
    if (D.madinah.stages[Math.min(g.stage, 9)].res === i) { g.got++; g.bad = -1; if (g.got >= 3) { g.phase = 'quiz'; g.wrong = []; g.solved = false; } }
    else { g.bad = i; g.shakeN = (g.shakeN || 0) + 1; }
    render();
  }
};

// Badr: hear all three opinions, then decide
CFG.badr = {
  qs: () => D.badr.qs,
  init(g) { g.heard = [false, false, false]; },
  next(g) { g.heard = [false, false, false]; },
  view(g) {
    const T = dataT('badr'), Q = g.qs[g.stage], tr = qTr(Q), all = g.heard.every(Boolean);
    const level = g.phase === 'end' ? 10 : g.stage + (g.solved ? 1 : 0);
    const ear = 'M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5s-1 3-3 4M9 9a3 3 0 0 1 6 0', hand = 'M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5a1.5 1.5 0 0 1 3 0v8c0 4-3 7-6 7s-5-2-6-4l-2-4a1.5 1.5 0 0 1 2.5-1.5L8 13';
    const voices = tr[1].map((text, i) => {
      const shown = g.heard[i], right = i === Q.a, wr = g.wrong.includes(i);
      const bd = g.solved && right ? '#1E5B45' : wr ? '#B4552F' : '#D6C9AC', bg = g.solved && right ? '#E6F0EA' : wr ? '#F8EDE6' : '#FBF8F1';
      return '<button type="button" data-a="voice" data-i="' + i + '" class="' + (wr && i === g.wrong[g.wrong.length - 1] ? (g.shakeN % 2 ? 'shake' : 'shake2') : '') + '"' + (g.solved || wr ? ' disabled' : '') + ' style="min-height:58px;display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;border:1px solid ' + bd + ';background:' + bg + ';color:#1B2B24;text-align:left;width:100%"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="' + (shown ? '#1E5B45' : '#A8854D') + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 26px"><path d="' + (all ? hand : ear) + '"></path></svg><span style="flex:1"><span style="display:block;font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#7A5E2E">' + esc(T.voice + ' ' + (i + 1)) + '</span><span style="display:block;margin-top:2px;font-size:14px;line-height:1.4;color:' + (shown ? '#1B2B24' : '#7D8A83') + '">' + esc(shown ? text : T.tapToHear) + '</span></span></button>';
    }).join('');
    return stdTop(g, 'badr') +
      '<div class="scene gstage" style="margin:12px 22px 0;height:150px"><svg width="330" height="140" viewBox="0 0 160 68" fill="none" stroke="#E9DCC0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="max-width:100%"><path d="M0 60h160" stroke="#2D5A47"></path><path d="M10 22a8 3 0 1 0 16 0a8 3 0 1 0-16 0M34 30a8 3 0 1 0 16 0a8 3 0 1 0-16 0M58 22a8 3 0 1 0 16 0a8 3 0 1 0-16 0"></path><path class="flow" d="M18 26c10 14 40 18 74 20M42 34c10 8 30 10 50 12M66 26c6 10 16 16 26 20"></path><path d="M92 40h44v18H92z"></path><rect x="93" y="' + (57 - 16 * level / 10).toFixed(1) + '" width="42" height="' + (16 * level / 10).toFixed(1) + '" fill="#2F7E9A" stroke="none" opacity=".85"></rect><path d="M146 58V20M146 20h12l-3 4 3 4h-12"></path></svg><div style="position:absolute;left:14px;bottom:10px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#C9A86A">' + esc(T.cistern) + ' · ' + level * 10 + '%</div></div>' +
      '<div style="padding:14px 22px 0"><div class="kick" style="font-size:10px">' + esc(T.council) + ' · ' + esc(U().question) + ' ' + (g.stage + 1) + ' / 10</div><div class="serif" style="margin-top:4px;font-size:21px;font-weight:700;line-height:1.2;color:#0E3B2C">' + esc(tr[0]) + '</div><div style="margin-top:6px;font-size:13px;line-height:1.45;color:#5C6B63">' + esc(g.solved ? '' : all ? T.nowChoose : T.listenFirst) + '</div></div>' +
      '<div style="padding:10px 22px 0;display:flex;flex-direction:column;gap:8px">' + voices + '</div><div style="padding:10px 22px 0">' + feedbackHtml(Q) + '</div>' + stdTail(g, 'badr', false);
  },
  voice(g, i) { if (!g.heard.every(Boolean)) { g.heard[i] = true; render(); } else answer(i); }
};

// Uhud: press and hold, ignore the temptations
CFG.uhud = {
  qs: () => D.uhud.qs,
  init(g) { Object.assign(g, { holding: false, prog: 0, failed: false, ht: 0 }); },
  next(g) { Object.assign(g, { holding: false, prog: 0, failed: false, ht: 0 }); },
  need: (g) => 3 + Math.min(g.stage, 9) * 0.3,
  loop(g, dt) {
    if (g.phase !== 'act' || !g.holding) return;
    g.prog += dt / this.need(g); g.ht += dt;
    if (g.prog >= 1) { g.holding = false; g.prog = 1; g.phase = 'quiz'; g.wrong = []; g.solved = false; return render(); }
    const r = $('#ring'), s = $('#secs'), b = $('#bubble');
    if (r) r.setAttribute('stroke-dashoffset', (465 * (1 - g.prog)).toFixed(1));
    if (s) s.textContent = Math.max(0, this.need(g) * (1 - g.prog)).toFixed(1) + ' s';
    if (b) { const D2 = D.uhud.distract[st.lang]; b.hidden = g.ht < 0.6; b.textContent = D2[Math.floor(g.ht / 1.4) % D2.length]; }
  },
  view(g) {
    const T = dataT('uhud');
    const spoils = [[96, 84], [104, 80], [112, 86], [120, 82], [128, 86], [88, 86]].map(([x, y], i) => '<circle class="pop" cx="' + x + '" cy="' + y + '" r="1.8" fill="#E9C46A" stroke="none" style="animation-delay:' + (i * 0.25).toFixed(2) + 's"></circle>').join('');
    const msg = g.failed ? T.failed : g.holding ? T.holding : T.ready;
    return stdTop(g, 'uhud') +
      '<div class="scene gstage" style="margin:12px 22px 0;height:230px"><svg width="330" height="200" viewBox="0 0 160 96" fill="none" stroke="#E9DCC0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="max-width:100%"><path d="M0 90L60 22L92 58L112 40L160 90"></path><path d="M10 90L40 54L70 90" stroke="#C9A86A"></path><path d="M36 50c6 3 6 9 0 12M36 50v12M36 56h10" stroke="#C9A86A" stroke-width="1.4"></path>' + spoils + '<path d="M0 90h160" stroke="#2D5A47"></path></svg>' +
      '<div id="bubble" hidden style="position:absolute;right:14px;bottom:16px;max-width:200px;padding:8px 12px;border-radius:12px 12px 2px 12px;background:#F5F0E6;font-size:13px;line-height:1.35;color:#7A2E14"></div><div style="position:absolute;left:14px;top:12px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#C9A86A">' + esc(T.place) + '</div></div>' +
      '<div style="padding:14px 22px 0"><div class="kick" style="font-size:10px">' + esc(T.taskTitle) + '</div><div class="serif" style="margin-top:4px;font-size:21px;font-weight:700;line-height:1.2;color:#0E3B2C">' + esc(T.taskText) + '</div><div id="hmsg" role="status" style="margin-top:6px;min-height:20px;font-size:13px;line-height:1.45;color:' + (g.failed ? '#7A2E14' : '#5C6B63') + '">' + esc(msg) + '</div></div>' +
      '<div style="display:flex;justify-content:center;padding:18px 0 8px"><button type="button" data-p="hold" aria-label="' + esc(T.hold) + '" style="position:relative;width:168px;height:168px;border-radius:50%;border:0;background:#0E3B2C;color:#F5F0E6;touch-action:none;user-select:none;-webkit-user-select:none"><svg width="168" height="168" viewBox="0 0 168 168" aria-hidden="true" style="position:absolute;inset:0;pointer-events:none"><circle cx="84" cy="84" r="74" fill="none" stroke="#2D5A47" stroke-width="6"></circle><circle id="ring" cx="84" cy="84" r="74" fill="none" stroke="#C9A86A" stroke-width="6" stroke-linecap="round" stroke-dasharray="465" stroke-dashoffset="' + (465 * (1 - g.prog)).toFixed(1) + '" transform="rotate(-90 84 84)"></circle></svg><span class="serif" style="position:relative;display:block;font-size:22px;font-weight:700;line-height:1.1;padding:0 22px;pointer-events:none">' + esc(T.hold) + '</span><span id="secs" style="position:relative;display:block;margin-top:4px;font-size:12px;color:#C9D8CE;pointer-events:none">' + this.need(g).toFixed(1) + ' s</span></button></div>' + stdTail(g, 'uhud', true);
  },
  down(g) { if (g.phase !== 'act') return; Object.assign(g, { holding: true, failed: false, prog: 0, ht: 0 }); const m = $('#hmsg'); if (m) { m.textContent = dataT('uhud').holding; m.style.color = '#5C6B63'; } },
  up(g) { if (!g.holding) return; Object.assign(g, { holding: false, failed: g.prog < 1, prog: 0, ht: 0 }); render(); }
};

// Khandaq: tap to dig before morale and supplies run out
CFG.khandaq = {
  qs: () => D.khandaq.qs,
  init(g) { Object.assign(g, { dig: 0, morale: 100, food: 100, tired: false }); },
  next(g) { Object.assign(g, { dig: 0, morale: 100, food: 100, tired: false }); },
  need: (g) => (Math.min(g.stage, 9) === 4 ? 24 : 12),
  loop(g, dt) {
    if (g.phase !== 'act') return;
    g.morale -= 4.5 * dt; g.food -= 2.5 * dt;
    if (g.morale <= 0 || g.food <= 0) { Object.assign(g, { dig: 0, morale: 100, food: 100, tired: true }); return render(); }
    const bar = (id, v, c) => { const e = $(id); if (e) { e.style.width = Math.max(0, v).toFixed(1) + '%'; e.style.background = v < 30 ? '#B4552F' : c; } };
    bar('#bm', g.morale, '#1E5B45'); bar('#bf', g.food, '#A8854D');
  },
  view(g) {
    const T = dataT('khandaq'), s = Math.min(g.stage, 9), rock = s === 4 && g.phase === 'act', need = this.need(g);
    let segs = '';
    for (let i = 0; i < 10; i++) {
      const full = i < g.stage || g.phase === 'end' || (i === g.stage && g.phase !== 'act');
      const w = full ? 15 : i === g.stage && g.phase === 'act' ? 15 * Math.min(1, g.dig / need) : 0;
      if (w > 0) segs += '<rect x="' + (5 + i * 15) + '" y="46" width="' + w.toFixed(1) + '" height="10" fill="#2D5A47" stroke="' + (i === g.stage ? '#C9A86A' : '#E9DCC0') + '"></rect>';
    }
    const rx = 5 + s * 15;
    const rockSvg = rock ? '<path d="M' + (rx + 2) + ' 56l3-8 6-2 4 5-1 5z" fill="#5E6B63" stroke="#E9DCC0"></path><path class="pop" d="M' + (rx + 8) + ' 42v-5M' + (rx + 3) + ' 43l-3-4M' + (rx + 13) + ' 43l3-4" stroke="#E9C46A" stroke-width="1.2"></path>' : '';
    const bars = [[T.morale, 'bm', g.morale, '#1E5B45'], [T.food, 'bf', g.food, '#A8854D']].map(([l, id, v, c]) => '<div style="display:flex;align-items:center;gap:10px"><div style="flex:0 0 92px;font-size:12px;font-weight:600;color:#3E4D45">' + esc(l) + '</div><div style="flex:1;height:8px;border-radius:4px;background:#E3DBC8;overflow:hidden"><div id="' + id + '" style="height:100%;border-radius:4px;width:' + Math.max(0, v).toFixed(1) + '%;background:' + (v < 30 ? '#B4552F' : c) + '"></div></div></div>').join('');
    return stdTop(g, 'khandaq') +
      '<div class="scene gstage" style="margin:12px 22px 0;height:190px"><svg width="330" height="170" viewBox="0 0 160 82" fill="none" stroke="#E9DCC0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="max-width:100%"><path d="M8 22l5-7 5 7zM24 22l5-7 5 7zM40 22l5-7 5 7zM110 22l5-7 5 7zM126 22l5-7 5 7zM142 22l5-7 5 7z" stroke="#9FB6A8"></path><path d="M0 44h160" stroke="#2D5A47"></path>' + segs + '<path d="M40 74V64h10v10M56 74V60h12v14M74 74V66h8v8M100 74V62h12v12" stroke="#9FB6A8"></path>' + rockSvg + '</svg><div style="position:absolute;left:14px;bottom:8px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#C9A86A">' + esc(T.place) + '</div></div>' +
      '<div style="padding:12px 22px 0;display:flex;flex-direction:column;gap:8px">' + bars + '</div>' +
      '<div style="padding:14px 22px 0"><div class="kick" style="font-size:10px">' + esc(T.taskTitle) + '</div><div style="margin-top:4px;display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div class="serif" style="font-size:21px;font-weight:700;line-height:1.2;color:#0E3B2C">' + esc(rock ? T.rockTask : T.task) + '</div><div class="serif" style="font-size:24px;font-weight:600;color:#1E5B45">' + Math.min(g.dig, need) + ' / ' + need + '</div></div><div role="status" style="margin-top:6px;min-height:20px;font-size:13px;line-height:1.45;color:' + (g.tired ? '#7A2E14' : '#5C6B63') + '">' + esc(g.tired ? T.tired : rock ? T.rockHint : T.hint) + '</div></div>' +
      '<div style="padding:12px 22px 0"><button type="button" class="btn" data-a="dig" style="min-height:72px;border-radius:16px;font-size:18px;touch-action:manipulation"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C9A86A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19L15 9M13 5l6 6-3 3-6-6z"></path></svg>' + esc(T.dig) + '</button></div>' + stdTail(g, 'khandaq', true);
  },
  dig(g) {
    if (g.phase !== 'act') return;
    g.dig++; g.food = Math.max(1, g.food - 0.6); g.tired = false;
    if (g.dig >= this.need(g)) { g.phase = 'quiz'; g.wrong = []; g.solved = false; }
    render();
  }
};

// Hudaibiyah: swipe true / false
CFG.hudaibiyah = {
  qs: () => D.hudaibiyah.qs,
  init(g) { g.dx = 0; }, next(g) { g.dx = 0; },
  view(g) {
    const T = dataT('hudaibiyah'), Q = g.qs[g.stage], tr = qTr(Q);
    return stdTop(g, 'hudaibiyah') +
      '<div style="padding:14px 22px 0"><div class="kick" style="font-size:10px">' + esc(T.kicker) + ' · ' + (g.stage + 1) + ' / 10</div><div style="margin-top:4px;font-size:13px;line-height:1.45;color:#5C6B63">' + esc(T.howto) + '</div></div>' +
      '<div class="gstage" style="margin:14px 22px 0;height:270px;position:relative"><div style="position:absolute;inset:0;display:flex;justify-content:space-between;align-items:center;padding:0 4px;pointer-events:none"><span id="hl" style="font-size:12px;font-weight:600;text-transform:uppercase;color:#B4552F;opacity:.35">✕ ' + esc(T.no) + '</span><span id="hr" style="font-size:12px;font-weight:600;text-transform:uppercase;color:#1E5B45;opacity:.35">' + esc(T.yes) + ' ✓</span></div>' +
      '<div id="card" data-p="card" class="' + (g.wrong.length ? (g.shakeN % 2 ? 'shake' : 'shake2') : '') + '" style="position:absolute;left:26px;right:26px;top:8px;bottom:8px;border-radius:18px;border:1px solid ' + (g.solved ? '#1E5B45' : '#D6C9AC') + ';background:' + (g.solved ? '#E6F0EA' : '#FBF8F1') + ';box-shadow:0 10px 24px rgba(14,59,44,.12);padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;touch-action:none;user-select:none;cursor:grab;transition:transform .3s ease"><svg width="64" height="40" viewBox="0 0 60 40" fill="none" stroke="#1E5B45" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 38V22M30 22c-12 0-14-12-6-14c2-6 10-6 12 0c8 2 6 14-6 14M10 38h40"></path></svg><div class="serif" style="font-size:22px;font-weight:600;line-height:1.25;color:#0E3B2C;text-align:center">' + esc(tr[0]) + '</div></div></div>' +
      '<div style="padding:12px 22px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">' + optsHtml(Q, ['✓', '✕']) + '</div><div style="padding:10px 22px 0">' + feedbackHtml(Q) + '</div>' + stdTail(g, 'hudaibiyah', false);
  }
};

// Sahabat: who am I? clues reveal over time
CFG.sahabat = {
  qs: () => D.sahabat.qs,
  init(g) { g.el = 0; }, next(g) { g.el = 0; },
  bonus: (g) => (g.el < 4 ? 5 : g.el < 8 ? 3 : 0),
  loop(g, dt) {
    if (g.phase !== 'act' || g.solved || g.el >= 12) return;
    const before = (g.el >= 4) + (g.el >= 8); g.el += dt; const after = (g.el >= 4) + (g.el >= 8);
    if (after !== before) return render();
    const b = $('#bonus'); if (b) b.textContent = this.bonusText(g);
  },
  bonusText(g) { const T = dataT('sahabat'), b = this.bonus(g); return g.solved ? '' : b ? '+' + b + ' ' + T.bonus : T.noBonus; },
  view(g) {
    const T = dataT('sahabat'), Q = g.qs[g.stage], tr = qTr(Q), mo = D.motifs[Q.who] || [[], []];
    const shown = g.solved ? 3 : 1 + (g.el >= 4) + (g.el >= 8);
    const clues = tr[5].slice(0, shown).map((c, i) => '<div class="rise" style="display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45"><span style="flex:0 0 22px;height:22px;border-radius:50%;background:#F0E8D6;color:#7A5E2E;font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><span>' + esc(c) + '</span></div>').join('');
    return stdTop(g, 'sahabat') +
      '<div class="scene gstage" style="margin:12px 22px 0;height:190px"><svg width="240" height="160" viewBox="0 0 60 40" fill="none" stroke="#E9DCC0" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svgPaths(mo[0], 'draw' + (g.solved ? '' : ' slow')) + '<g class="mv">' + svgPaths(mo[1], 'draw' + (g.solved ? '' : ' slow'), ' stroke="#C9A86A"') + '</g></svg><div id="bonus" style="position:absolute;right:12px;top:12px;padding:4px 10px;border-radius:999px;background:#1E5B45;font-size:11px;font-weight:600;color:#F5E6B8">' + esc(this.bonusText(g)) + '</div></div>' +
      '<div style="padding:14px 22px 0"><div class="kick" style="font-size:10px">' + esc(U().question) + ' ' + (g.stage + 1) + ' / 10</div><h1 class="serif" style="margin:2px 0 0;font-size:26px;font-weight:600;color:#0E3B2C">' + esc(T.who) + '</h1></div>' +
      '<div style="padding:8px 22px 0;display:flex;flex-direction:column;gap:6px">' + clues + (shown < 3 ? '<div style="font-size:12px;color:#7D8A83">' + esc(T.more) + '</div>' : '') + '</div>' +
      '<div style="padding:12px 22px 0;display:flex;flex-direction:column;gap:8px">' + optsHtml(Q) + '</div><div style="padding:10px 22px 0">' + feedbackHtml(Q) + '</div>' + stdTail(g, 'sahabat', false);
  }
};

// Timeline: tap events in order
CFG['garis-masa'] = {
  qs: () => D.timeline.events.map(() => ({})),
  init(g) { Object.assign(g, { placed: 0, mistakes: 0, bad: -1, miss: false }); },
  view(g) {
    const T = D.timeline.text[st.lang], E = D.timeline.events, done = g.placed >= E.length, u = U();
    const slots = E.map((e, i) => {
      const f = i < g.placed;
      return '<div style="display:flex;gap:12px;align-items:stretch"><div style="flex:0 0 18px;display:flex;flex-direction:column;align-items:center"><div style="width:12px;height:12px;border-radius:50%;margin-top:4px;' + (f ? 'background:#C9A86A' : 'border:1px solid #5E7A5E') + '"></div><div style="flex:1;width:1px;margin-top:4px;background:' + (i === E.length - 1 ? 'transparent' : i < g.placed - 1 ? '#C9A86A' : '#2D5A47') + '"></div></div><div class="' + (f && i === g.placed - 1 ? 'rise' : '') + '" style="flex:1;min-height:36px;padding-bottom:6px"><div class="serif" style="font-size:18px;font-weight:700;color:#C9A86A">' + esc(f ? e.y : '· · ·') + '</div><div style="font-size:13px;line-height:1.4;color:#F5F0E6">' + esc(f ? e[st.lang] : '') + '</div></div></div>';
    }).join('');
    const pool = D.timeline.order.filter((i) => i >= g.placed).map((i) => '<button type="button" data-a="tl" data-i="' + i + '" class="' + (g.bad === i ? (g.shakeN % 2 ? 'shake' : 'shake2') : '') + '" style="min-height:46px;padding:9px 14px;border-radius:12px;text-align:left;font-size:14px;line-height:1.35;color:#1B2B24;border:1px solid ' + (g.bad === i ? '#B4552F' : '#D6C9AC') + ';background:' + (g.bad === i ? '#F8EDE6' : '#FBF8F1') + '">' + esc(E[i][st.lang]) + '</button>').join('');
    return gameHeader(T.game, g.placed + ' / ' + E.length + ' ' + T.placedL) + progressBar(E.length, g.placed, done) +
      '<div style="padding:12px 22px 0"><h1 class="serif" style="margin:0;font-size:28px;font-weight:600;line-height:1.1;color:#0E3B2C">' + esc(T.title) + '</h1><p style="margin:6px 0 0;font-size:14px;line-height:1.55;color:#3E4D45">' + esc(T.howto) + '</p></div>' +
      '<div class="gstage gslots" style="margin:14px 22px 0;padding:16px 16px 8px;border-radius:16px;background:#0E3B2C">' + slots + '</div>' +
      (done ? '' : '<div style="padding:14px 22px 0;display:flex;flex-direction:column;gap:8px"><div class="kick">' + esc(T.pick) + '</div>' + pool + '</div>') +
      (g.phase === 'end' ? endHtml({ endKicker: T.fun, endTitle: g.mistakes ? g.mistakes + ' ' + T.mis : T.perfect, endText: T.fact }, ['M10 40h140', 'M24 34v12M52 34v12M80 34v12M108 34v12M136 34v12'], E.length) : '');
  },
  tap(g, i) {
    if (g.phase !== 'act') return;
    if (i === g.placed) { const pts = g.miss ? 5 : 10; g.points += pts; if (!g.miss) g.firstTry++; g.placed++; g.bad = -1; g.miss = false; if (g.placed >= D.timeline.events.length) return finishGame(); }
    else { g.mistakes++; g.miss = true; g.bad = i; g.shakeN = (g.shakeN || 0) + 1; }
    render();
  }
};

// ---------- events ----------
app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]');
  if (!el) return;
  const a = el.dataset.a, i = Number(el.dataset.i), v = el.dataset.v;
  if (a === 'close-bg' && e.target !== el) return;
  if (a === 'lang') { st.lang = v; LS.set('lang', v); document.documentElement.lang = v === 'kk' ? 'kk' : v; return render(); }
  if (a === 'flip') { st.open[i] = true; return render(); }
  if (a === 'view') { st.active = i; return render(); }
  if (a === 'close' || a === 'close-bg') { st.active = null; return render(); }
  if (a === 'mute') { st.soundOn = !st.soundOn; st.soundOn ? Snd.start(st.sound) : Snd.stop(); return render(); }
  if (a === 'sound') { st.sound = v; st.soundOn = true; LS.set('sound', v); Snd.start(v); return render(); }
  if (a === 'copy') { try { navigator.clipboard.writeText(SHARE_URL).then(() => { st.copied = true; render(); }, () => {}); } catch (err) {} return; }
  if (a === 'key') { st.name = $('#pname') ? $('#pname').value : st.name; st.shake = 0; st.msg = ''; st.pin = v === 'del' ? st.pin.slice(0, -1) : (st.pin + v).slice(0, 4); return render(); }
  if (a === 'tab') { if (v === 'logout') { st.me = null; st.meKey = null; LS.set('me', null); LS.set('meh', ''); st.note = ''; } else { st.acctTab = v; st.note = ''; if (v === 'rank') loadBoard(); } return render(); }
  if (a === 'period') { st.period = v; render(); return loadBoard(); }
  if (!game) return;
  const g = game;
  if (a === 'opt') return answer(i);
  if (a === 'resume') return resume();
  if (a === 'restart') { cancelAnimationFrame(raf); return startGame(g.id); }
  if (a === 'res') return g.cfg.res(g, i);
  if (a === 'voice') return g.cfg.voice(g, i);
  if (a === 'dig') return g.cfg.dig(g);
  if (a === 'tl') return g.cfg.tap(g, i);
});
app.addEventListener('submit', (e) => { e.preventDefault(); doLogin(); });
let drag = null;
app.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('[data-p]');
  if (!el || !game) return;
  const p = el.dataset.p, g = game;
  try { el.setPointerCapture(e.pointerId); } catch (err) {}
  drag = { p, el, x0: e.clientX };
  if (p === 'hold') g.cfg.down(g);
  if (p === 'joy') joyMove(e);
  if (p === 'card' && g.solved) drag = null;
});
const joyMove = (e) => {
  const r = drag.el.getBoundingClientRect();
  let dx = (e.clientX - (r.left + r.width / 2)) / (r.width * 0.38), dy = (e.clientY - (r.top + r.height / 2)) / (r.height * 0.38);
  const len = Math.hypot(dx, dy); if (len > 1) { dx /= len; dy /= len; }
  game.kx = dx; game.ky = dy;
  const k = $('#knob'); if (k) { k.style.left = (44 + dx * 40).toFixed(1) + 'px'; k.style.top = (44 + dy * 40).toFixed(1) + 'px'; }
};
app.addEventListener('pointermove', (e) => {
  if (!drag || !game) return;
  if (drag.p === 'joy') joyMove(e);
  if (drag.p === 'card') {
    const dx = Math.max(-140, Math.min(140, e.clientX - drag.x0)); drag.dx = dx;
    drag.el.style.transition = 'none'; drag.el.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 18).toFixed(1) + 'deg)';
    const l = $('#hl'), r = $('#hr'); if (l) l.style.opacity = dx < -30 ? 1 : 0.35; if (r) r.style.opacity = dx > 30 ? 1 : 0.35;
  }
});
const endDrag = () => {
  if (!drag || !game) { drag = null; return; }
  const d = drag; drag = null;
  if (d.p === 'hold') game.cfg.up(game);
  if (d.p === 'joy') { game.kx = game.ky = 0; const k = $('#knob'); if (k) { k.style.left = '44px'; k.style.top = '44px'; } }
  if (d.p === 'card') {
    d.el.style.transition = 'transform .3s ease'; d.el.style.transform = '';
    if (d.dx > 80) answer(0); else if (d.dx < -80) answer(1);
  }
};
app.addEventListener('pointerup', endDrag);
app.addEventListener('pointercancel', endDrag);
const keys = {};
document.addEventListener('keydown', (e) => {
  if (!game || game.id !== 'hijrah' || game.phase !== 'act') return;
  const map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (!map[e.key]) return;
  e.preventDefault(); keys[e.key] = true;
  game.kx = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0); game.ky = (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0);
});
document.addEventListener('keyup', (e) => {
  keys[e.key] = false;
  if (!game || game.id !== 'hijrah') return;
  game.kx = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0); game.ky = (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0);
});
window.addEventListener('hashchange', route);

// ---------- boot ----------
(async () => {
  try {
    const r = await fetch('data.json?v=3');
    prep(await r.json());
  } catch (e) { const b = $('#boot'); if (b) b.textContent = 'Permainan tidak dapat dimuatkan. Sila muat semula halaman.'; return; }
  route();
  await Store.init();
  const key = LS.get('me', null);
  if (key) { const p = await Store.get(key); if (p) { st.me = p; st.meKey = key; } }
  if (!game) render();
})();
}
