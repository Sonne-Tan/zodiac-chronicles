(function () {
  'use strict';

  const ZODIAC = [
    { name: '子鼠', alias: '灵鼠', wx: '水', accent: '#3ecbff', en: 'The Rat & Star Chronicles', tag: '机敏 · 好奇',
      desc: '灵鼠机敏而好奇，眼睛总盯着别人忽略的角落。它靠观察与巧思先人一步，是十二灵肖里的探路者。' },
    { name: '丑牛', alias: '灵牛', wx: '土', accent: '#ffb300', en: 'The Ox & Star Chronicles', tag: '踏实 · 守规',
      desc: '灵牛踏实稳重，认准的路一走到底。它守着规则却不呆板，是值得托付的实干派。' },
    { name: '寅虎', alias: '灵虎', wx: '木', accent: '#2ee06a', en: 'The Tiger & Star Chronicles', tag: '热情 · 果敢',
      desc: '灵虎外放而率真，行动全凭一股热忱。它敢闯敢拼，是天生的行动派。' },
    { name: '卯兔', alias: '灵兔', wx: '木', accent: '#4be3b0', en: 'The Rabbit & Star Chronicles', tag: '温柔 · 细腻',
      desc: '灵兔温和敏锐，心思细腻。它在意身边的情绪，也最容易在安静里攒出创造力。' },
    { name: '辰龙', alias: '灵龙', wx: '土', accent: '#ffcf3d', en: 'The Dragon & Star Chronicles', tag: '气场 · 开创',
      desc: '灵龙自带气场，目光放在更大的局上。它擅长统筹与开创，认准目标是天生的领路人。' },
    { name: '巳蛇', alias: '灵蛇', wx: '火', accent: '#ff7a45', en: 'The Snake & Star Chronicles', tag: '冷静 · 深思',
      desc: '灵蛇沉静警觉，习惯先看懂再出手。它外表疏离，内心冷静而有主见。' },
    { name: '午马', alias: '灵马', wx: '火', accent: '#ff5252', en: 'The Horse & Star Chronicles', tag: '自由 · 洒脱',
      desc: '灵马自由洒脱，热爱奔跑与远方。它热情坦荡，到哪里都能把气氛带起来。' },
    { name: '未羊', alias: '灵羊', wx: '土', accent: '#ffd166', en: 'The Goat & Star Chronicles', tag: '温润 · 重情',
      desc: '灵羊温润善良，重情义。它不抢风头，却总能稳稳接住身边人的情绪。' },
    { name: '申猴', alias: '灵猴', wx: '金', accent: '#ffe066', en: 'The Monkey & Star Chronicles', tag: '灵动 · 巧思',
      desc: '灵猴机灵跳脱，脑洞不断。它擅长变通，遇到难题总能绕出一条新路。' },
    { name: '酉鸡', alias: '灵鸡', wx: '金', accent: '#ffc61a', en: 'The Rooster & Star Chronicles', tag: '勤勉 · 细致',
      desc: '灵鸡勤勉认真，对自己有要求。它做事有章法，爱把细节做到周全。' },
    { name: '戌狗', alias: '灵狗', wx: '土', accent: '#ff9e4a', en: 'The Dog & Star Chronicles', tag: '赤诚 · 可靠',
      desc: '灵狗赤诚可靠，最看重承诺。它愿意守护，也总能让人安心。' },
    { name: '亥猪', alias: '灵猪', wx: '水', accent: '#6aa8ff', en: 'The Pig & Star Chronicles', tag: '乐观 · 通透',
      desc: '灵猪憨厚乐观，懂得享受当下。它看似慢半拍，其实心里自有通透。' },
  ];

  const DISTRACTORS = [
    { name: '青蛙', img: 'assets/distractors/01.webp' },
    { name: '狐狸', img: 'assets/distractors/02.webp' },
    { name: '熊猫', img: 'assets/distractors/03.webp' },
    { name: '浣熊', img: 'assets/distractors/04.webp' },
    { name: '猫咪', img: 'assets/distractors/05.webp' },
    { name: '哈吉米', img: 'assets/distractors/06.webp' },
    { name: '仓鼠', img: 'assets/distractors/07.webp' },
  ];

  const pad = (n) => String(n + 1).padStart(2, '0');

  // ---------- 屏幕切换 ----------
  const screens = {
    home: document.getElementById('screen-home'),
    explore: document.getElementById('screen-explore'),
    game: document.getElementById('screen-game'),
    end: document.getElementById('screen-end'),
  };
  function showScreen(name) {
    Object.keys(screens).forEach((k) => screens[k].classList.toggle('active', k === name));
  }

  // ---------- 探索页 ----------
  const explore = screens.explore;
  const track = document.getElementById('explore-track');
  const dotsEl = document.getElementById('explore-dots');
  const sheet = document.getElementById('sheet');
  const sheetEls = {
    animal: document.getElementById('sheet-animal'),
    name: document.getElementById('sheet-name'),
    en: document.getElementById('sheet-en'),
    tag: document.getElementById('sheet-tag'),
    text: document.getElementById('sheet-text'),
    next: document.getElementById('sheet-next'),
  };
  let cur = 0;
  let sheetOpen = false;

  ZODIAC.forEach((z, i) => {
    const s = document.createElement('section');
    s.className = 'explore-slide';
    s.style.top = (i * 100) + '%';
    track.appendChild(s);

    const dot = document.createElement('i');
    dotsEl.appendChild(dot);
  });

  // 按需加载页图：先只拉当前页与下一页
  function loadSlide(i) {
    if (i < 0 || i >= ZODIAC.length) return;
    const s = track.children[i];
    if (s.dataset.loaded) return;
    s.dataset.loaded = '1';
    s.style.backgroundImage = 'url("assets/explore/' + pad(i) + '.webp")';
  }

  function go(i) {
    cur = Math.max(0, Math.min(ZODIAC.length - 1, i));
    track.style.transform = 'translateY(' + (-cur * 100) + '%)';
    Array.prototype.forEach.call(dotsEl.children, (d, k) => d.classList.toggle('on', k === cur));
    explore.classList.toggle('last', cur === ZODIAC.length - 1);
    explore.style.setProperty('--z-accent', ZODIAC[cur].accent);
    loadSlide(cur);
    loadSlide(cur + 1);
  }

  function openSheet(i) {
    const z = ZODIAC[i];
    sheetEls.animal.src = 'assets/animals/' + pad(i) + '.webp';
    sheetEls.name.textContent = z.alias + ' · 星象叙志';
    sheetEls.en.textContent = z.en;
    sheetEls.tag.textContent = z.name + ' · ' + z.wx + ' · ' + z.tag;
    sheetEls.text.textContent = z.desc;
    sheetEls.next.textContent = i === ZODIAC.length - 1
      ? '踏入十二生肖试炼 →'
      : '下一肖 · ' + ZODIAC[i + 1].alias + ' →';
    sheetEls.next.dataset.index = i;
    sheet.classList.add('open');
    sheetOpen = true;
    // 重播文字渐入
    sheetEls.text.style.animation = 'none';
    void sheetEls.text.offsetWidth;
    sheetEls.text.style.animation = '';
  }
  function closeSheet() {
    sheet.classList.remove('open');
    sheetOpen = false;
  }

  // 触摸 / 鼠标 滑动翻页 + 轻点弹出解读
  let pd = null;
  explore.addEventListener('pointerdown', (e) => {
    if (sheetOpen) return;
    if (e.target.closest('button')) return;
    pd = { x: e.clientX, y: e.clientY, moved: false };
  });
  explore.addEventListener('pointermove', (e) => {
    if (!pd) return;
    if (Math.abs(e.clientX - pd.x) > 12 || Math.abs(e.clientY - pd.y) > 12) pd.moved = true;
  });
  explore.addEventListener('pointerup', (e) => {
    if (!pd) return;
    const dx = e.clientX - pd.x;
    const dy = e.clientY - pd.y;
    const moved = pd.moved;
    pd = null;
    if (sheetOpen) return;
    if (e.target.closest('button')) return;
    if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx)) {
      go(cur + (dy < 0 ? 1 : -1));
      return;
    }
    if (!moved) openSheet(cur);
  });
  explore.addEventListener('pointercancel', () => { pd = null; });

  // 滚轮（桌面）
  let wheelLock = 0;
  explore.addEventListener('wheel', (e) => {
    if (sheetOpen) return;
    const now = Date.now();
    if (now - wheelLock < 600) return;
    if (Math.abs(e.deltaY) > 24) {
      wheelLock = now;
      go(cur + (e.deltaY > 0 ? 1 : -1));
    }
  }, { passive: true });

  // 键盘
  window.addEventListener('keydown', (e) => {
    if (!explore.classList.contains('active') || sheetOpen) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { go(cur + 1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { go(cur - 1); e.preventDefault(); }
  });

  document.getElementById('sheet-close').addEventListener('click', closeSheet);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
  sheetEls.next.addEventListener('click', () => {
    const i = parseInt(sheetEls.next.dataset.index, 10);
    closeSheet();
    if (i === ZODIAC.length - 1) startGame();
    else go(i + 1);
  });

  document.getElementById('btn-start').addEventListener('click', () => {
    go(0);
    showScreen('explore');
  });

  // ---------- 小游戏 ----------
  const tray = document.getElementById('tray');
  const progEl = document.getElementById('game-progress');
  const dingZone = document.getElementById('ding-zone');
  const cntEl = document.getElementById('cnt');
  const cntTotalEl = document.getElementById('cnt-total');
  const quiz = document.getElementById('quiz');
  const feedback = document.getElementById('quiz-feedback');
  const quizNext = document.getElementById('quiz-next');
  let collected = new Set();
  let selected = null;
  let drag = null;
  let round = { list: [], target: 0, zodiacs: [] };
  // 本局成绩
  let wrongCount = 0;
  let quizWrongs = 0;
  let quizSolved = false;
  let quizFirstTry = false;
  let roundStart = 0;

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // 每轮 12 张牌：随机挑 5–7 只生肖，其余用干扰动物补足
  function newRound() {
    const k = 5 + Math.floor(Math.random() * 3);
    const zIdx = shuffled(ZODIAC.map((_, i) => i)).slice(0, k).sort((a, b) => a - b);
    const dIdx = shuffled(DISTRACTORS.map((_, i) => i)).slice(0, 12 - k);
    const items = [];
    zIdx.forEach((i) => items.push({ zi: i, img: 'assets/animals/' + pad(i) + '.webp', name: ZODIAC[i].name, color: ZODIAC[i].accent }));
    dIdx.forEach((i) => items.push({ zi: -1, img: DISTRACTORS[i].img, name: DISTRACTORS[i].name, color: '#c8d6d4' }));
    round = { list: shuffled(items), target: k, zodiacs: zIdx };
    cntTotalEl.textContent = k;
    Array.prototype.slice.call(progEl.children).forEach((c) => c.remove());
    zIdx.forEach((i) => {
      const d = document.createElement('i');
      d.dataset.zi = i;
      d.style.setProperty('--c', ZODIAC[i].accent);
      progEl.appendChild(d);
    });
  }
  function renderTray() {
    Array.prototype.slice.call(tray.children).forEach((c) => c.remove());
    round.list.forEach((tk, id) => {
      const t = document.createElement('div');
      t.className = 'token' + (tk.zi < 0 ? ' distractor' : '');
      t.dataset.id = id;
      t.style.setProperty('--c', tk.color);
      t.innerHTML = '<div class="token-pic"><img src="' + tk.img + '" alt="' + tk.name + '"></div><span style="color:' + tk.color + '">' + tk.name + '</span>';
      tray.appendChild(t);
    });
  }
  let toastTimer = null;
  function wrongDrop(id) {
    const tk = round.list[id];
    if (!tk) return;
    wrongCount++;
    const el = tokenEl(id);
    if (el) {
      el.classList.remove('shake');
      void el.offsetWidth;
      el.classList.add('shake');
      setTimeout(() => el.classList.remove('shake'), 450);
    }
    if (selected === id) selected = null;
    if (el) el.classList.remove('selected');
    const toast = document.getElementById('game-toast');
    if (toast) {
      toast.textContent = '「' + tk.name + '」不是十二生肖，再想想';
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 1700);
    }
  }
  newRound();
  renderTray();

  function tokenEl(id) { return tray.querySelector('.token[data-id="' + id + '"]'); }
  function selectToken(id) {
    const tk = round.list[id];
    if (!tk || (tk.zi >= 0 && collected.has(tk.zi))) return;
    selected = (selected === id) ? null : id;
    Array.prototype.forEach.call(tray.children, (t) => {
      t.classList.toggle('selected', +t.dataset.id === selected);
    });
  }
  function isOverDing(e) {
    const r = dingZone.getBoundingClientRect();
    const padPx = 16;
    return e.clientX > r.left - padPx && e.clientX < r.right + padPx &&
           e.clientY > r.top - padPx && e.clientY < r.bottom + padPx;
  }
  function collect(id) {
    const tk = round.list[id];
    if (!tk || tk.zi < 0) { wrongDrop(id); return; }
    const zi = tk.zi;
    if (collected.has(zi)) return;
    collected.add(zi);
    const el = tokenEl(id);
    el.classList.remove('selected');
    el.classList.add('done');
    if (selected === id) selected = null;
    cntEl.textContent = collected.size;
    Array.prototype.forEach.call(progEl.children, (d) => d.classList.toggle('on', collected.has(+d.dataset.zi)));
    dingZone.classList.remove('pulse');
    void dingZone.offsetWidth;
    dingZone.classList.add('pulse');
    if (collected.size >= round.target) {
      setTimeout(() => { quiz.classList.add('show'); }, 850);
    }
  }

  tray.addEventListener('pointerdown', (e) => {
    const t = e.target.closest('.token');
    if (!t || t.classList.contains('done')) return;
    e.preventDefault();
    const id = parseInt(t.dataset.id, 10);
    drag = { id: id, el: t, x: e.clientX, y: e.clientY, moved: false };
    try { t.setPointerCapture(e.pointerId); } catch (err) {}
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && (Math.abs(dx) + Math.abs(dy) > 8)) {
      drag.moved = true;
      drag.el.classList.add('dragging');
    }
    if (drag.moved) {
      drag.el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.08)';
      dingZone.classList.toggle('over', isOverDing(e));
    }
  });
  window.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    d.el.classList.remove('dragging');
    d.el.style.transform = '';
    dingZone.classList.remove('over');
    if (d.moved) {
      if (isOverDing(e)) collect(d.id);
    } else {
      selectToken(d.id);
    }
  });
  window.addEventListener('pointercancel', () => {
    if (!drag) return;
    drag.el.classList.remove('dragging');
    drag.el.style.transform = '';
    dingZone.classList.remove('over');
    drag = null;
  });

  dingZone.addEventListener('click', () => {
    if (selected !== null) collect(selected);
  });

  // 小问答
  Array.prototype.forEach.call(document.querySelectorAll('.opt'), (btn) => {
    btn.addEventListener('click', () => {
      if (quizSolved) return;
      if (btn.dataset.opt === 'B') {
        quizSolved = true;
        quizFirstTry = quizWrongs === 0;
        btn.classList.add('correct');
        Array.prototype.forEach.call(document.querySelectorAll('.opt'), (b) => {
          if (b !== btn) b.classList.add('dim');
        });
        feedback.textContent = '答对了！牛 · ISTJ，踏实稳重、守规则。';
        quizNext.classList.add('show');
      } else {
        quizWrongs++;
        btn.classList.add('wrong');
        feedback.textContent = '再想一想，牛的特质是？';
        setTimeout(() => btn.classList.remove('wrong'), 600);
      }
    });
  });

  function formatTime(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function renderEnd() {
    document.getElementById('stat-count').textContent = collected.size;
    document.getElementById('stat-time').textContent = formatTime(Date.now() - roundStart);
    document.getElementById('stat-wrong').textContent = wrongCount;
    let title = '星象行者';
    if (wrongCount === 0 && quizFirstTry) title = '星象宗师';
    else if (wrongCount <= 2) title = '星象达人';
    document.getElementById('end-title').textContent = title;
    const qEl = document.getElementById('end-quiz');
    if (quizFirstTry) qEl.textContent = '星盘问答 · 一次答对';
    else if (quizWrongs > 0) qEl.textContent = '星盘问答 · 错 ' + quizWrongs + ' 次后答对';
    else qEl.textContent = '星盘问答 · 已答对';
    const wall = document.getElementById('end-zodiacs');
    wall.innerHTML = '';
    round.zodiacs.forEach((zi) => {
      const d = document.createElement('div');
      d.className = 'ez';
      d.style.setProperty('--c', ZODIAC[zi].accent);
      d.innerHTML = '<img src="assets/animals/' + pad(zi) + '.webp" alt="' + ZODIAC[zi].name + '">';
      wall.appendChild(d);
    });
  }
  quizNext.addEventListener('click', () => { renderEnd(); showScreen('end'); });

  function resetGame() {
    collected = new Set();
    selected = null;
    drag = null;
    wrongCount = 0;
    quizWrongs = 0;
    quizSolved = false;
    quizFirstTry = false;
    roundStart = Date.now();
    newRound();
    cntEl.textContent = '0';
    quiz.classList.remove('show');
    quizNext.classList.remove('show');
    feedback.textContent = '';
    renderTray();
    const toast = document.getElementById('game-toast');
    if (toast) toast.classList.remove('show');
    dingZone.classList.remove('over', 'pulse');
    Array.prototype.forEach.call(document.querySelectorAll('.opt'), (b) => {
      b.classList.remove('correct', 'wrong', 'dim');
    });
  }
  function startGame() {
    resetGame();
    showScreen('game');
  }

  document.getElementById('btn-enter-game').addEventListener('click', startGame);
  document.getElementById('btn-again').addEventListener('click', startGame);
  document.getElementById('btn-home').addEventListener('click', () => {
    go(0);
    closeSheet();
    showScreen('home');
  });
  document.getElementById('btn-explore-home').addEventListener('click', () => {
    closeSheet();
    go(0);
    showScreen('home');
  });
  document.getElementById('btn-game-back').addEventListener('click', () => {
    quiz.classList.remove('show');
    showScreen('explore');
  });
  document.getElementById('btn-end-explore').addEventListener('click', () => {
    showScreen('explore');
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && screens.game.classList.contains('active')) {
      quiz.classList.remove('show');
      showScreen('explore');
    }
  });

  // 预加载全部素材：首页加载完后在后台拉，滑到哪张都不用等
  function preloadAll() {
    for (let i = 0; i < ZODIAC.length; i++) {
      const img = new Image();
      img.src = 'assets/explore/' + pad(i) + '.webp';
    }
    for (let i = 0; i < ZODIAC.length; i++) {
      const img = new Image();
      img.src = 'assets/animals/' + pad(i) + '.webp';
    }
    DISTRACTORS.forEach((d) => { const img = new Image(); img.src = d.img; });
    const ding = new Image(); ding.src = 'assets/ding.webp';
  }
  window.addEventListener('load', preloadAll);

  // 初始
  go(0);
})();
