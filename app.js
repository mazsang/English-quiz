/* 영어수업 단어 퀴즈 — 앱 로직 */
(function () {
  'use strict';

  var STORE_KEY = 'engQuiz.v1';
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];
  var app = document.getElementById('app');

  var BY_ID = new Map(WORDS.map(function (w) { return [w.id, w]; }));
  var CAT_BY_ID = new Map(CATEGORIES.map(function (c) { return [c.id, c]; }));
  if (typeof CURRENT_WEEK !== 'undefined' && CURRENT_WEEK) {
    CAT_BY_ID.set(CURRENT_WEEK.id, CURRENT_WEEK);
  }

  /* ───────── 저장소 ───────── */
  var store = { rec: {} };
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.rec) store = parsed;
    }
  } catch (e) { /* 저장소를 못 쓰면 세션만으로 동작 */ }
  if (!store.rec) store.rec = {};

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
  }

  function saveQuizProgress(paused) {
    var s = state.session;
    if (!s || !s.queue || !s.queue.length) return;
    store.savedQuiz = {
      catId: s.catId,
      mode: s.mode,
      idx: s.idx,
      answered: !!s.answered,
      chosen: s.chosen,
      answers: s.answers.slice(),
      paused: !!paused,
      updatedAt: Date.now(),
      queue: s.queue.map(function (q) {
        return { wid: q.w.id, type: q.type, opts: q.opts.slice(), correct: q.correct, answer: q.answer };
      })
    };
    persist();
  }

  function clearSavedQuiz() {
    if (store.savedQuiz) {
      store.savedQuiz = null;
      persist();
    }
  }

  function restoreSavedQuiz() {
    var sq = store.savedQuiz;
    if (!sq || !Array.isArray(sq.queue) || !sq.queue.length) return null;
    if (typeof sq.idx !== 'number' || sq.idx < 0 || sq.idx >= sq.queue.length) return null;
    var queue = [];
    for (var i = 0; i < sq.queue.length; i++) {
      var item = sq.queue[i];
      var w = BY_ID.get(item.wid);
      if (!w) return null;
      queue.push({ w: w, type: item.type, opts: item.opts, correct: item.correct, answer: item.answer });
    }
    return {
      queue: queue,
      idx: sq.idx,
      answered: !!sq.answered,
      chosen: sq.chosen,
      answers: Array.isArray(sq.answers) ? sq.answers.slice() : [],
      catId: sq.catId || 'all',
      mode: sq.mode || 'normal'
    };
  }

  function getRec(id, create) {
    var r = store.rec[id];
    if (!r) {
      if (!create) return null;
      r = store.rec[id] = { c: 0, w: 0, last: null, t: 0 };
    }
    return r;
  }

  function wrongIds() {
    return Object.keys(store.rec)
      .filter(function (id) { return BY_ID.has(id) && store.rec[id].last === 'w'; })
      .sort(function (a, b) { return (store.rec[b].t || 0) - (store.rec[a].t || 0); });
  }

  function stats() {
    var studied = 0, c = 0, w = 0;
    Object.keys(store.rec).forEach(function (id) {
      if (!BY_ID.has(id)) return;
      var r = store.rec[id];
      if ((r.c || 0) + (r.w || 0) > 0) studied++;
      c += r.c || 0; w += r.w || 0;
    });
    return { studied: studied, total: WORDS.length, c: c, w: w, acc: c + w ? Math.round((c / (c + w)) * 100) : null };
  }

  /* ───────── 상태 ───────── */
  var state = { screen: 'home', mode: 'quiz', catId: 'all', limit: 20, session: null, flash: null };

  /* ───────── 유틸 ───────── */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function hl(s) {
    return esc(s).replace(/\{([^}]*)\}/g, '<b>$1</b>');
  }
  function clozeHTML(s) {
    var done = false;
    return esc(s).replace(/\{([^}]*)\}/g, function () {
      if (done) return esc(arguments[1]);
      done = true;
      return '<span class="blank">______</span>';
    });
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function picked(a, n) { return a.slice(0, n); }

  /* ───────── 문제 만들기 ───────── */
  /* 보기는 같은 카테고리에서 먼저 고르고, 모자랄 때만 다른 카테고리로 채웁니다. */
  function pickDistractors(w, field, n) {
    var used = {};
    used[w[field]] = true;
    var out = [];

    function take(list) {
      var vals = [];
      list.forEach(function (x) {
        var v = x[field];
        if (!v || used[v]) return;
        used[v] = true;
        vals.push(v);
      });
      shuffle(vals);
      out = out.concat(vals);
    }

    take(WORDS.filter(function (x) { return x.id !== w.id && x.cat === w.cat; }));
    if (out.length < n) take(WORDS.filter(function (x) { return x.id !== w.id; }));
    return out.slice(0, n);
  }

  function makeQuestion(w) {
    var hasCloze = /\{[^}]+\}/.test(w.ex);
    var r = Math.random();
    var type;
    if (hasCloze) type = r < 0.32 ? 't2k' : (r < 0.66 ? 'd2t' : 'cloze');
    else type = r < 0.45 ? 't2k' : 'd2t';

    var field = type === 't2k' ? 'ko' : 't';
    var correct = w[field];
    var opts = [correct].concat(pickDistractors(w, field, 3));
    shuffle(opts);
    return { w: w, type: type, opts: opts, correct: correct, answer: opts.indexOf(correct) };
  }

  /* ───────── 세션 ───────── */
  function poolFor(catId) {
    if (catId === 'all') return WORDS.slice();
    if (typeof CURRENT_WEEK !== 'undefined' && CURRENT_WEEK && catId === CURRENT_WEEK.id) {
      if (CURRENT_WEEK.cats && CURRENT_WEEK.cats.length) {
        return WORDS.filter(function (w) { return CURRENT_WEEK.cats.indexOf(w.cat) !== -1; });
      }
      return WORDS.filter(function (w) { return w.week === CURRENT_WEEK.id || CURRENT_WEEK.cats ? CURRENT_WEEK.cats.indexOf(w.cat) !== -1 : true; });
    }
    return WORDS.filter(function (w) { return w.cat === catId; });
  }

  function startQuiz(catId) {
    var items = shuffle(poolFor(catId));
    if (state.limit && items.length > state.limit) items = picked(items, state.limit);
    launch(items, catId, 'normal');
  }

  function startWrong() {
    var ids = wrongIds();
    var items = ids.map(function (id) { return BY_ID.get(id); }).filter(Boolean);
    if (!items.length) return;
    launch(shuffle(items), 'wrong', 'wrong');
  }

  function launch(items, catId, mode) {
    if (!items.length) return;
    state.session = {
      queue: items.map(makeQuestion), idx: 0,
      answered: false, chosen: null, answers: [], catId: catId, mode: mode
    };
    saveQuizProgress(false);
    state.screen = 'quiz';
    render();
    window.scrollTo(0, 0);
  }

  /* ───────── 화면: 홈 ───────── */
  function homeHTML() {
    var s = stats();
    var wrongN = wrongIds().length;
    var restored = restoreSavedQuiz();
    var resumeCard = '';
    if (restored && state.mode === 'quiz') {
      var rCatName = restored.mode === 'wrong'
        ? '오답 다시 풀기'
        : (restored.catId === 'all' ? '누적 전체 표현' : (CAT_BY_ID.get(restored.catId) ? CAT_BY_ID.get(restored.catId).name : '퀴즈'));
      resumeCard = '<div class="resume-wrap">' +
        '<button class="cat resume" data-act="resume-quiz">' +
          '<div class="cat-body">' +
            '<div class="cat-tag">⏯️ 풀던 퀴즈 이어 풀기</div>' +
            '<div class="cat-name">' + esc(rCatName) + '</div>' +
            '<div class="cat-desc">' + (restored.idx + 1) + ' / ' + restored.queue.length + '문제 진행 중 · 탭하면 바로 이어서 풀어요</div>' +
          '</div>' +
          '<div class="cat-right"><span class="cat-n">' + (restored.idx + 1) + '/' + restored.queue.length + '</span><span class="chev">›</span></div>' +
        '</button>' +
      '</div>';
    }

    var weekCard = '';
    if (typeof CURRENT_WEEK !== 'undefined' && CURRENT_WEEK) {
      var weekItems = poolFor(CURRENT_WEEK.id);
      weekCard = '<button class="cat week-featured" data-act="start" data-cat="' + CURRENT_WEEK.id + '">' +
        '<div class="cat-body">' +
          '<div class="cat-tag">⭐ ' + esc(CURRENT_WEEK.tag || '이번 주 테스트') + '</div>' +
          '<div class="cat-name">' + esc(CURRENT_WEEK.name) + '</div>' +
          '<div class="cat-desc">' + esc(CURRENT_WEEK.desc) + '</div>' +
        '</div>' +
        '<div class="cat-right"><span class="cat-n highlight">' + weekItems.length + '</span><span class="chev">›</span></div>' +
      '</button>' +
      '<div class="section-divider"><span>누적 단어장 및 주제별 복습</span></div>';
    }

    var cards = [{ id: 'all', tag: '누적 전체', name: '누적 전체 표현', desc: '모든 수업 단어를 한곳에 모아 복습', n: WORDS.length }]
      .concat(CATEGORIES.map(function (c) {
        return { id: c.id, tag: c.tag, name: c.name, desc: c.desc, n: poolFor(c.id).length };
      }))
      .map(function (c) {
        return '<button class="cat" data-act="start" data-cat="' + c.id + '">' +
          '<div class="cat-body">' +
            '<div class="cat-tag">' + esc(c.tag) + '</div>' +
            '<div class="cat-name">' + esc(c.name) + '</div>' +
            '<div class="cat-desc">' + esc(c.desc) + '</div>' +
          '</div>' +
          '<div class="cat-right"><span class="cat-n">' + c.n + '</span><span class="chev">›</span></div>' +
        '</button>';
      }).join('');

    var limitRow = state.mode === 'quiz' ? (
      '<div class="limit">' +
        '<span class="label">한 판</span>' +
        [10, 20, 0].map(function (n) {
          var on = state.limit === n ? ' on' : '';
          return '<button class="chip' + on + '" data-act="limit" data-n="' + n + '">' + (n ? n + '문제' : '전체') + '</button>';
        }).join('') +
      '</div>'
    ) : '';

    var wrongCard = state.mode === 'quiz' ? (
      wrongN
        ? '<button class="cat wrong" data-act="start-wrong" style="margin-top:10px">' +
            '<div class="cat-body">' +
              '<div class="cat-tag">오답 노트</div>' +
              '<div class="cat-name">틀린 것만 다시 풀기</div>' +
              '<div class="cat-desc">마지막에 틀린 표현 ' + wrongN + '개</div>' +
            '</div>' +
            '<div class="cat-right"><span class="cat-n">' + wrongN + '</span><span class="chev">›</span></div>' +
          '</button>'
        : '<div class="cat empty" style="margin-top:10px">' +
            '<div class="cat-body">' +
              '<div class="cat-tag">오답 노트</div>' +
              '<div class="cat-name">틀린 것만 다시 풀기</div>' +
              '<div class="cat-desc">퀴즈를 풀면 틀린 표현이 여기 모입니다</div>' +
            '</div>' +
            '<div class="cat-right"><span class="cat-n">0</span></div>' +
          '</div>'
    ) : '';

    var accText = s.acc === null ? '정답률 기록 없음' : '정답률 ' + s.acc + '%';
    var startHint = state.mode === 'quiz'
      ? '카테고리를 고르면 바로 ' + (state.limit ? state.limit + '문제' : '전체 문제') + '가 시작됩니다.'
      : '카테고리를 고르면 카드가 열립니다. 탭해서 뒤집고 좌우로 넘기세요.';

    return '<div class="screen home">' +
      '<header class="hero">' +
        '<div class="eyebrow">1:1 영어수업 복습</div>' +
        '<h1>단어 퀴즈</h1>' +
        '<p>' + ((typeof CURRENT_WEEK !== 'undefined' && CURRENT_WEEK && CURRENT_WEEK.sub) ? CURRENT_WEEK.sub : '1:1 영어수업 복습 단어') + '</p>' +
      '</header>' +
      '<div class="seg" role="tablist">' +
        '<button role="tab" class="' + (state.mode === 'quiz' ? 'on' : '') + '" data-act="mode" data-mode="quiz">4지선다 퀴즈</button>' +
        '<button role="tab" class="' + (state.mode === 'flash' ? 'on' : '') + '" data-act="mode" data-mode="flash">플래시카드</button>' +
      '</div>' +
      limitRow +
      resumeCard +
      '<div class="cats">' + weekCard + cards + '</div>' +
      wrongCard +
      '<p class="footnote">' + esc(startHint) + '</p>' +
      '<div class="statsline">' +
        '<span>학습한 표현 ' + s.studied + ' / ' + s.total + ' · ' + accText + '</span>' +
        '<button class="linkbtn" data-act="reset">기록 초기화</button>' +
      '</div>' +
    '</div>';
  }

  /* ───────── 화면: 퀴즈 ───────── */
  function promptHTML(q) {
    var w = q.w;
    if (q.type === 't2k') {
      return '<div class="kind">이 단어의 뜻은?</div>' +
        '<div class="qterm">' + esc(w.t) + '</div>' +
        (w.pr ? '<div class="qpron">' + esc(w.pr) + '</div>' : '');
    }
    if (q.type === 'd2t') {
      return '<div class="kind">이 영영 뜻에 맞는 표현은?</div>' +
        '<div class="qtext">' + esc(w.en) + '</div>';
    }
    return '<div class="kind">빈칸에 들어갈 표현은?</div>' +
      '<div class="qtext">' + clozeHTML(w.ex) + '</div>';
  }

  function quizHTML() {
    var s = state.session;
    var q = s.queue[s.idx];
    var total = s.queue.length;
    var pct = Math.round((s.idx / total) * 100);
    var okN = s.answers.filter(function (a) { return a.ok; }).length;
    var badN = s.answers.length - okN;
    var catName = s.mode === 'wrong' ? '오답 다시 풀기' : (s.catId === 'all' ? '전체' : CAT_BY_ID.get(s.catId).name);
    var kind = q.type === 't2k' ? '단어 → 뜻' : (q.type === 'd2t' ? '영영 뜻 → 단어' : '빈칸 → 단어');

    var opts = q.opts.map(function (v, i) {
      var cls = 'opt';
      if (s.answered) {
        if (i === q.answer) cls += ' correct';
        else if (i === s.chosen) cls += ' wrong';
        else cls += ' dim';
      }
      return '<button class="' + cls + '" data-act="answer" data-i="' + i + '"' + (s.answered ? ' disabled' : '') + '>' +
        '<span class="key">' + LETTERS[i] + '</span>' +
        '<span class="txt">' + esc(v) + '</span>' +
      '</button>';
    }).join('');

    var explain = '';
    if (s.answered) {
      var ok = s.chosen === q.answer;
      explain = '<div class="explain">' +
        '<div class="verdict ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓ 정답' : '✕ 아쉬워요') + '</div>' +
        '<div class="ex-head">' + esc(q.w.t) + '</div>' +
        (q.w.pr ? '<div class="ex-pron">' + esc(q.w.pr) + '</div>' : '') +
        '<div class="ex-ko">' + esc(q.w.ko) + '</div>' +
        '<div class="ex-en">' + esc(q.w.en) + '</div>' +
        '<div class="ex-line">' + hl(q.w.ex) + '</div>' +
      '</div>';
    }

    var last = s.idx + 1 >= total;
    var bar = '<div class="bottombar"><div class="inner">' +
      '<span class="count">' +
        (s.answered ? '정답 ' + okN + ' · 오답 ' + badN : '정답을 골라 주세요') +
      '</span>' +
      '<button class="primary" data-act="next"' + (s.answered ? '' : ' disabled') + '>' +
        (last ? '결과 보기' : '다음') +
      '</button>' +
    '</div></div>';

    return '<div class="screen quiz">' +
      '<div class="topbar">' +
        '<button class="iconbtn" data-act="quit" aria-label="그만두기">✕</button>' +
        '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
        '<span class="counter">' + (s.idx + 1) + ' / ' + total + '</span>' +
      '</div>' +
      '<div class="qhead">' +
        '<span class="badge">' + kind + '</span>' +
        '<span class="qcat">' + esc(catName) + '</span>' +
      '</div>' +
      '<div class="qcard">' + promptHTML(q) + '</div>' +
      '<div class="options">' + opts + '</div>' +
      explain +
      '<div style="height:86px"></div>' +
      bar +
    '</div>';
  }

  /* ───────── 화면: 결과 ───────── */
  function resultHTML() {
    var s = state.session;
    var answers = s.answers;
    var total = answers.length;
    var okN = answers.filter(function (a) { return a.ok; }).length;
    var pct = total ? Math.round((okN / total) * 100) : 0;
    var missed = answers.filter(function (a) { return !a.ok; })
      .map(function (a) { return BY_ID.get(a.id); })
      .filter(Boolean);

    var msg = pct === 100 ? '완벽해요!' : pct >= 80 ? '좋아요, 거의 다 왔어요' : pct >= 60 ? '한 번 더 돌려 볼까요' : '오답 노트부터 다시';

    var list = missed.length ? (
      '<ul class="missed">' + missed.map(function (w) {
        return '<li><b>' + esc(w.t) + '</b><span>' + esc(w.ko) + '</span></li>';
      }).join('') + '</ul>'
    ) : '';

    return '<div class="screen result">' +
      '<div class="ring" style="--p:' + pct + '"><div class="val">' + pct + '<small>%</small></div></div>' +
      '<h2>' + msg + '</h2>' +
      '<p class="sub">' + total + '문제 중 ' + okN + '개 정답 · 오답 ' + (total - okN) + '개</p>' +
      list +
      '<div class="actions">' +
        (missed.length ? '<button class="primary" data-act="again-wrong">틀린 ' + missed.length + '개 다시 풀기</button>' : '') +
        '<button class="' + (missed.length ? 'ghost' : 'primary') + '" data-act="again">같은 범위 한 판 더</button>' +
        '<button class="ghost" data-act="home">홈으로</button>' +
      '</div>' +
    '</div>';
  }

  /* ───────── 화면: 플래시카드 ───────── */
  function flashHTML() {
    var f = state.flash;
    var w = f.items[f.idx];
    var catName = f.catId === 'all' ? '전체' : CAT_BY_ID.get(f.catId).name;
    var body;

    if (!f.flipped) {
      body = '<div class="fc-front">' +
        '<div class="term">' + esc(w.t) + '</div>' +
        (w.pr ? '<div class="pron">' + esc(w.pr) + '</div>' : '') +
        '<div class="fc-tap">탭해서 뜻 보기</div>' +
      '</div>';
    } else {
      body = '<div class="fc-back">' +
        '<div class="term">' + esc(w.t) + '</div>' +
        '<div class="ko">' + esc(w.ko) + '</div>' +
        '<div class="en">' + esc(w.en) + '</div>' +
        '<div class="ex">' + hl(w.ex) + '</div>' +
      '</div>';
    }

    return '<div class="screen flash">' +
      '<div class="topbar">' +
        '<button class="iconbtn" data-act="home2" aria-label="홈으로">✕</button>' +
        '<div style="flex:1;font-size:14px;font-weight:700">' + esc(catName) + '</div>' +
        '<span class="counter">' + (f.idx + 1) + ' / ' + f.items.length + '</span>' +
      '</div>' +
      '<div class="flashcard' + (f.flipped ? ' flip' : '') + '" data-act="flip">' + body + '</div>' +
      '<div class="flashnav">' +
        '<button class="nav" data-act="prev"' + (f.idx === 0 ? ' disabled' : '') + '>이전</button>' +
        '<span class="flashpos">' + (f.idx + 1) + ' / ' + f.items.length + '</span>' +
        '<button class="nav" data-act="nextcard"' + (f.idx === f.items.length - 1 ? ' disabled' : '') + '>다음</button>' +
      '</div>' +
      '<p class="footnote">카드를 탭해 뒤집고, 좌우로 밀어 넘길 수 있어요.</p>' +
    '</div>';
  }

  /* ───────── 동작 ───────── */
  function render() {
    if (state.screen === 'home') app.innerHTML = homeHTML();
    else if (state.screen === 'quiz') app.innerHTML = quizHTML();
    else if (state.screen === 'result') app.innerHTML = resultHTML();
    else if (state.screen === 'flash') app.innerHTML = flashHTML();
    if (state.screen === 'flash') bindFlash();
  }

  function answer(i) {
    var s = state.session;
    if (!s || s.answered) return;
    var q = s.queue[s.idx];
    var ok = i === q.answer;
    s.answered = true;
    s.chosen = i;
    s.answers.push({ id: q.w.id, ok: ok });

    var r = getRec(q.w.id, true);
    if (ok) { r.c = (r.c || 0) + 1; r.last = 'c'; }
    else { r.w = (r.w || 0) + 1; r.last = 'w'; }
    r.t = Date.now();
    saveQuizProgress(false);

    render();
    requestAnimationFrame(function () {
      var ex = document.querySelector('.explain');
      if (!ex) return;
      var box = ex.getBoundingClientRect();
      var limitY = window.innerHeight - 96;
      if (box.bottom > limitY) {
        window.scrollTo({ top: window.scrollY + (box.bottom - limitY), behavior: 'smooth' });
      }
    });
  }

  function next() {
    var s = state.session;
    if (!s || !s.answered) return;
    if (s.idx + 1 >= s.queue.length) {
      clearSavedQuiz();
      state.screen = 'result';
      render();
      window.scrollTo(0, 0);
      return;
    }
    s.idx += 1;
    s.answered = false;
    s.chosen = null;
    saveQuizProgress(false);
    render();
    window.scrollTo(0, 0);
  }

  function toggleFlip() {
    var f = state.flash;
    if (!f) return;
    f.flipped = !f.flipped;
    render();
  }

  function flashStep(d) {
    var f = state.flash;
    if (!f) return;
    var n = f.idx + d;
    if (n < 0 || n >= f.items.length) return;
    f.idx = n;
    f.flipped = false;
    render();
  }

  var lastTouch = 0;

  function bindFlash() {
    var card = app.querySelector('.flashcard');
    if (!card) return;
    var sx = 0, sy = 0, moved = false;
    card.addEventListener('touchstart', function (e) {
      var t = e.touches[0];
      sx = t.clientX; sy = t.clientY; moved = false;
    }, { passive: true });
    card.addEventListener('touchmove', function (e) {
      var t = e.touches[0];
      if (Math.abs(t.clientX - sx) > 12 || Math.abs(t.clientY - sy) > 12) moved = true;
    }, { passive: true });
    card.addEventListener('touchend', function (e) {
      lastTouch = Date.now();
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
        flashStep(dx < 0 ? 1 : -1);
      } else if (!moved) {
        toggleFlip();
      }
    });
  }

  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'flip' && Date.now() - lastTouch < 700) return;

    switch (act) {
      case 'mode':
        state.mode = el.getAttribute('data-mode');
        render();
        break;
      case 'limit':
        state.limit = Number(el.getAttribute('data-n'));
        render();
        break;
      case 'start':
        state.catId = el.getAttribute('data-cat');
        if (state.mode === 'quiz') startQuiz(state.catId);
        else startFlash(state.catId);
        break;
      case 'start-wrong':
        startWrong();
        break;
      case 'resume-quiz':
        var rq = restoreSavedQuiz();
        if (rq) {
          state.session = rq;
          saveQuizProgress(false);
          state.screen = 'quiz';
          render();
          window.scrollTo(0, 0);
        } else {
          clearSavedQuiz();
          render();
        }
        break;
      case 'answer':
        answer(Number(el.getAttribute('data-i')));
        break;
      case 'next':
        next();
        break;
      case 'quit':
        if (state.session) saveQuizProgress(true);
        state.session = null;
        state.screen = 'home';
        render();
        window.scrollTo(0, 0);
        break;
      case 'again':
        startQuiz(state.session.catId === 'wrong' ? 'all' : state.session.catId);
        break;
      case 'again-wrong':
        startWrong();
        break;
      case 'home':
      case 'home2':
        state.session = null;
        state.flash = null;
        state.screen = 'home';
        render();
        window.scrollTo(0, 0);
        break;
      case 'flip':
        toggleFlip();
        break;
      case 'prev':
        flashStep(-1);
        break;
      case 'nextcard':
        flashStep(1);
        break;
      case 'reset':
        if (window.confirm('학습 기록과 오답을 모두 지울까요?')) {
          store = { rec: {}, savedQuiz: null };
          persist();
          render();
        }
        break;
    }
  });

  function startFlash(catId) {
    var items = poolFor(catId);
    if (!items.length) return;
    state.flash = { catId: catId, items: shuffle(items.slice()), idx: 0, flipped: false };
    state.screen = 'flash';
    render();
    window.scrollTo(0, 0);
  }

  document.addEventListener('keydown', function (e) {
    if (state.screen === 'quiz' && state.session) {
      var s = state.session;
      if (/^[1-4]$/.test(e.key) && !s.answered) {
        var i = Number(e.key) - 1;
        if (i < s.queue[s.idx].opts.length) answer(i);
      } else if (e.key === 'Enter') {
        if (s.answered) { e.preventDefault(); next(); }
      }
    } else if (state.screen === 'flash') {
      if (e.key === 'ArrowRight') flashStep(1);
      else if (e.key === 'ArrowLeft') flashStep(-1);
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleFlip(); }
    }
  });

  var initialResume = restoreSavedQuiz();
  if (initialResume && store.savedQuiz && !store.savedQuiz.paused) {
    state.session = initialResume;
    state.screen = 'quiz';
  }
  render();

  /* 콘솔에서 상태를 확인할 때 쓰는 디버그 핸들 (앱 동작에는 영향 없음) */
  window.__engQuiz = {
    state: state, store: function () { return store; },
    render: render, startQuiz: startQuiz, startWrong: startWrong, startFlash: startFlash,
    answer: answer, next: next, toggleFlip: toggleFlip, flashStep: flashStep, stats: stats
  };
})();
