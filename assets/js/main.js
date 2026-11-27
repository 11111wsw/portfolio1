/* ============================================================
   王森山 · 个人作品集网站 — interactions
   ============================================================ */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var STORE_KEY = 'ws.portfolio.works.v1';
  var DEFAULT_WORKS = JSON.parse(JSON.stringify(WORK_DATA));
  var works = load();
  document.documentElement.classList.add('js-reveal');

  /* ---------------- storage ---------------- */
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(WORK_DATA));
      var arr = JSON.parse(raw);
      return Array.isArray(arr) && arr.length ? arr : JSON.parse(JSON.stringify(WORK_DATA));
    } catch (e) {
      return JSON.parse(JSON.stringify(WORK_DATA));
    }
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(works));
      return true;
    } catch (e) {
      /* 隐私模式 / 存储写满：降级为内存态，并明确告诉用户 */
      toast('本地存储放不下了（图片比较多），先点「导出 JSON」保存一份');
      return false;
    }
  }

  /* ---------------- 封面图案 ---------------- */
  var MOTIFS = {
    'cover-a': '<svg viewBox="0 0 220 160" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<g opacity=".28" stroke-width="1"><path d="M18 26v112M70 26v112M122 26v112M174 26v112"/></g>' +
      '<rect x="24" y="98" width="24" height="40" fill="currentColor" stroke="none" opacity=".5"/>' +
      '<rect x="63" y="86" width="24" height="52" fill="currentColor" stroke="none" opacity=".62"/>' +
      '<rect x="102" y="68" width="24" height="70" fill="currentColor" stroke="none" opacity=".76"/>' +
      '<rect x="141" y="48" width="24" height="90" fill="currentColor" stroke="none" opacity=".9"/>' +
      '<rect x="180" y="32" width="24" height="106" fill="currentColor" stroke="none"/>' +
      '<path d="M24 92 L72 78 L114 58 L152 40 L192 24" stroke-width="2.4" stroke-linecap="round" opacity=".95"/>' +
      '<circle cx="192" cy="24" r="4" fill="currentColor" stroke="none"/></svg>',

    'cover-b': '<svg viewBox="0 0 220 160" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<g opacity=".55"><path d="M56 46 L104 74 M104 74 L160 44 M104 74 L86 122 M104 74 L164 108 M56 46 L86 122"/></g>' +
      '<circle cx="56" cy="46" r="9" fill="currentColor" stroke="none" opacity=".85"/>' +
      '<circle cx="160" cy="44" r="6" fill="currentColor" stroke="none" opacity=".6"/>' +
      '<circle cx="86" cy="122" r="7" fill="currentColor" stroke="none" opacity=".7"/>' +
      '<circle cx="164" cy="108" r="5" fill="currentColor" stroke="none" opacity=".5"/>' +
      '<circle cx="104" cy="74" r="17" fill="none" stroke-width="2"/>' +
      '<circle cx="104" cy="74" r="5" fill="currentColor" stroke="none"/>' +
      '<circle cx="104" cy="74" r="27" stroke-width="1" opacity=".4" stroke-dasharray="3 5"/></svg>',

    'cover-c': '<svg viewBox="0 0 220 160" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<circle cx="96" cy="82" r="58" stroke-width="1" opacity=".35" stroke-dasharray="4 6"/>' +
      '<circle cx="96" cy="82" r="40" stroke-width="1.4" opacity=".55"/>' +
      '<circle cx="96" cy="82" r="22" stroke-width="1.8" opacity=".8"/>' +
      '<circle cx="96" cy="82" r="6" fill="currentColor" stroke="none"/>' +
      '<path d="M96 82 L176 30" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M176 30 l-14 2 M176 30 l-3 14" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M40 140h140" stroke-width="1" opacity=".3"/></svg>',

    'cover-d': '<svg viewBox="0 0 220 160" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<path d="M52 62v-10a12 12 0 0 1 12-12h6" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M168 62v-10a12 12 0 0 0-12-12h-6" stroke-width="3" stroke-linecap="round"/>' +
      '<g opacity=".5"><path d="M52 84h116M52 100h96M52 116h108M52 132h64"/></g>' +
      '<circle cx="150" cy="116" r="3.5" fill="currentColor" stroke="none"/></svg>',

    'cover-e': '<svg viewBox="0 0 220 160" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">' +
      '<g opacity=".3"><path d="M30 34h160v96H30z"/><path d="M70 34v96M110 34v96M150 34v96M30 58h160M30 82h160M30 106h160"/></g>' +
      '<rect x="34" y="38" width="32" height="20" fill="currentColor" stroke="none" opacity=".85"/>' +
      '<rect x="74" y="62" width="32" height="20" fill="currentColor" stroke="none" opacity=".55"/>' +
      '<rect x="114" y="86" width="32" height="20" fill="currentColor" stroke="none" opacity=".4"/>' +
      '<rect x="154" y="110" width="32" height="20" fill="currentColor" stroke="none" opacity=".95"/>' +
      '<rect x="34" y="86" width="32" height="20" stroke-width="1.6"/>' +
      '<rect x="114" y="38" width="32" height="20" stroke-width="1.6"/></svg>'
  };

  var COVER_COLORS = {
    'cover-a': 'linear-gradient(135deg,#F3B27A,#E0673A)',
    'cover-b': 'linear-gradient(135deg,#F6E2C2,#C98A55)',
    'cover-c': 'linear-gradient(135deg,#1D5C55,#0A3E3A)',
    'cover-d': 'linear-gradient(135deg,#4A3B31,#7A5A42)',
    'cover-e': 'linear-gradient(135deg,#2E4A52,#0F7A6C)'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function motif(key) { return MOTIFS[key] || MOTIFS['cover-a']; }

  /* 封面内容：有图用图，没图用几何图形 */
  function coverInner(w) {
    if (w.image) {
      return '<img class="cover-img" src="' + esc(w.image) + '" alt="' + esc(w.title || '') + ' 封面">';
    }
    return '<div class="cover-motif">' + motif(w.cover) + '</div>';
  }

  /* ---------------- 渲染作品卡片 ---------------- */
  var grid = $('#workGrid');
  var emptyEl = $('#workEmpty');
  var currentFilter = 'all';

  function renderWorks() {
    var list = currentFilter === 'all' ? works : works.filter(function (w) { return w.tagKey === currentFilter; });
    /* 「全部作品」视图下，项目经历（project）排在最后，其余保持原顺序 */
    if (currentFilter === 'all') {
      list = list.slice().sort(function (a, b) {
        return (a.tagKey === 'project' ? 1 : 0) - (b.tagKey === 'project' ? 1 : 0);
      });
    }
    grid.innerHTML = list.map(function (w, i) {
      var metrics = (w.metrics || []).slice(0, 3).map(function (m) {
        return '<span><b>' + esc(m.v) + '</b> · ' + esc(m.l) + '</span>';
      }).join('');
      return '' +
        '<button class="work-card" type="button" data-id="' + esc(w.id) + '" style="animation-delay:' + (i * 55) + 'ms" aria-label="查看作品：' + esc(w.title) + '">' +
          '<div class="work-cover ' + esc(w.cover || 'cover-a') + (w.image ? ' has-img' : '') + '">' +
            coverInner(w) +
            '<span class="work-tag">' + esc(w.tag || '') + '</span>' +
            '<span class="work-period">' + esc(w.period || '') + '</span>' +
          '</div>' +
          '<div class="work-body">' +
            '<h3>' + esc(w.title) + '</h3>' +
            (w.subtitle ? '<p class="work-sub">' + esc(w.subtitle) + '</p>' : '') +
            '<p class="work-desc">' + esc(w.summary || '') + '</p>' +
            '<div class="work-metrics">' + metrics + '</div>' +
          '</div>' +
          '<span class="work-open" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span>' +
        '</button>';
    }).join('');

    if (list.length % 2 === 1) {
      var lastCard = grid.lastElementChild;
      if (lastCard) lastCard.classList.add('is-solo');
    }
    emptyEl.hidden = list.length > 0;
  }

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.work-card');
    if (!card) return;
    var w = works.filter(function (x) { return x.id === card.dataset.id; })[0];
    if (w) openSheet(w);
  });

  /* ---------------- 筛选 ---------------- */
  $$('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('is-active')) return;
      $$('.tab').forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      currentFilter = btn.dataset.filter;
      renderWorks();
    });
  });

  /* ---------------- 海外社媒标签切换 ---------------- */
  $$('.stab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('is-active')) return;
      $$('.stab').forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      $$('.soc-panel').forEach(function (p) {
        var on = p.dataset.socPanel === btn.dataset.soc;
        p.hidden = !on;
        p.classList.toggle('is-active', on);
      });
    });
  });

  /* ---------------- 详情 ---------------- */
  var sheet = $('#sheet');
  var sheetContent = $('#sheetContent');
  var lastFocus = null;

  function openSheet(w) {
    lastFocus = document.activeElement;
    var metrics = (w.metrics || []).map(function (m) {
      return '<div><b>' + esc(m.v) + '</b><span>' + esc(m.l) + '</span></div>';
    }).join('');
    var process = (w.process || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');

    sheetContent.innerHTML = '' +
      '<div class="dt-hero ' + esc(w.cover || 'cover-a') + (w.image ? ' has-img' : '') + '">' +
        coverInner(w) +
      '</div>' +
      '<div class="dt-body">' +
        '<div class="dt-tagline">' +
          '<span class="mono">' + esc(w.tag || '') + '</span>' +
          '<i class="dot"></i><span class="mono m">' + esc(w.period || '') + '</span>' +
          (w.role ? '<i class="dot"></i><span class="mono m">' + esc(w.role) + '</span>' : '') +
        '</div>' +
        '<h2 id="sheetTitle">' + esc(w.title) + '</h2>' +
        (w.subtitle ? '<p class="dt-sub">' + esc(w.subtitle) + '</p>' : '') +
        (metrics ? '<div class="dt-metrics">' + metrics + '</div>' : '') +
        (w.detail ? '<div class="dt-block"><h4>BACKGROUND / 背景与判断</h4><p>' + esc(w.detail) + '</p></div>' : '') +
        (process ? '<div class="dt-block"><h4>PROCESS / 我做了什么</h4><ul class="dt-list">' + process + '</ul></div>' : '') +
        '<div class="dt-foot">' +
          '<a class="btn-primary sm" href="#contact" data-close-sheet>想聊聊类似的事 →</a>' +
          '<button class="btn-ghost sm" type="button" data-close-sheet>关闭</button>' +
        '</div>' +
      '</div>';

    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
    sheet.querySelector('.sheet-body').scrollTop = 0;
    var closeBtn = sheet.querySelector('.sheet-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeSheet() {
    sheet.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  sheet.addEventListener('click', function (e) {
    if (e.target.closest('[data-close-sheet]')) closeSheet();
  });

  /* ---------------- 管理工作（增删改作品） ---------------- */
  var mgr = $('#mgr');
  var mgrList = $('#mgrList');
  var mgrForm = $('#mgrForm');
  var mgrFormTitle = $('#mgrFormTitle');
  var mgrSubmit = $('#mgrSubmit');
  var mgrCancel = $('#mgrCancelEdit');
  var editingId = null;
  var pendingImage = '';        /* 表单里待保存的封面图（dataURL） */
  var imgInput = $('#mgrImg');
  var imgWrap = $('#mgrImgWrap');
  var imgPreview = $('#mgrImgPreview');

  function setPreview(src) {
    pendingImage = src || '';
    if (pendingImage) {
      imgPreview.src = pendingImage;
      imgWrap.hidden = false;
    } else {
      imgPreview.removeAttribute('src');
      imgWrap.hidden = true;
    }
  }

  /* 图片压缩：最长边 1000px，JPEG 0.8，避免把几 MB 的原图塞进 data.js */
  function readImage(file, done) {
    if (!file || !/^image\//.test(file.type)) { done(''); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 1000;
        var scale = Math.min(1, max / Math.max(img.width, img.height));
        var w = Math.max(1, Math.round(img.width * scale));
        var h = Math.max(1, Math.round(img.height * scale));
        var cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        var ctx = cv.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        done(cv.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = function () { done(''); };
      img.src = reader.result;
    };
    reader.onerror = function () { done(''); };
    reader.readAsDataURL(file);
  }

  imgInput.addEventListener('change', function () {
    var file = imgInput.files && imgInput.files[0];
    if (!file) return;
    toast('正在压缩图片…');
    readImage(file, function (src) {
      if (!src) { toast('这张图片读不出来，换一张试试'); return; }
      setPreview(src);
      var kb = Math.round(src.length / 1024);
      toast('封面已就绪（' + kb + 'KB）');
    });
  });

  $('#mgrImgClear').addEventListener('click', function () {
    imgInput.value = '';
    setPreview('');
    toast('已移除封面图');
  });

  function renderMgr() {
    mgrList.innerHTML = works.map(function (w) {
      return '<div class="mgr-item' + (w.id === editingId ? ' is-editing' : '') + '">' +
        '<span class="swatch" style="background:' + (COVER_COLORS[w.cover] || COVER_COLORS['cover-a']) + '"></span>' +
        '<span class="t"><b>' + esc(w.title) + '</b><span>' + esc(w.tag || '') + ' · ' + esc(w.period || '') + '</span></span>' +
        '<button class="mgr-edit" type="button" data-edit="' + esc(w.id) + '">修改</button>' +
        '<button class="mgr-del" type="button" data-del="' + esc(w.id) + '">删除</button>' +
        '</div>';
    }).join('') || '<p class="mgr-tip">还没有作品，用下面的表单加一个。</p>';
  }

  function openMgr() { mgr.hidden = false; renderMgr(); }
  function closeMgr() { mgr.hidden = true; }

  /* 进入 / 退出「修改」状态 */
  function startEdit(w) {
    editingId = w.id;
    var f = mgrForm.elements;
    f.title.value = w.title || '';
    f.tagKey.value = w.tagKey || 'content';
    f.period.value = w.period || '';
    f.subtitle.value = w.subtitle || '';
    f.role.value = w.role || '';
    f.summary.value = w.summary || '';
    f.metrics.value = (w.metrics || []).map(function (m) { return m.v + ' | ' + m.l; }).join('\n');
    f.detail.value = w.detail || '';
    f.process.value = (w.process || []).join('\n');
    f.cover.value = w.cover || '';
    imgInput.value = '';
    setPreview(w.image || '');

    mgrFormTitle.textContent = '✎ 正在修改：' + w.title;
    mgrSubmit.textContent = '保存修改';
    mgrCancel.hidden = false;
    renderMgr();
    mgr.scrollTo({ top: mgrForm.offsetTop - 20, behavior: 'smooth' });
    mgrForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    f.title.focus({ preventScroll: true });
  }

  function endEdit() {
    editingId = null;
    mgrForm.reset();
    imgInput.value = '';
    setPreview('');
    mgrFormTitle.textContent = '＋ 新增一个作品';
    mgrSubmit.textContent = '加入作品';
    mgrCancel.hidden = true;
    renderMgr();
  }

  $('#mgrFab').addEventListener('click', function () { mgr.hidden ? openMgr() : closeMgr(); });
  $$('[data-close-mgr]').forEach(function (b) { b.addEventListener('click', closeMgr); });
  mgrCancel.addEventListener('click', function () { endEdit(); toast('已退出修改'); });

  mgr.addEventListener('click', function (e) {
    var editBtn = e.target.closest('[data-edit]');
    if (editBtn) {
      var target = works.filter(function (x) { return x.id === editBtn.dataset.edit; })[0];
      if (target) startEdit(target);
      return;
    }

    var del = e.target.closest('[data-del]');
    if (!del) return;
    var id = del.dataset.del;
    var w = works.filter(function (x) { return x.id === id; })[0];
    if (!w) return;
    if (!confirm('删除「' + w.title + '」？\n（只影响本机浏览器，点「恢复默认」可以还原）')) return;
    works = works.filter(function (x) { return x.id !== id; });
    if (editingId === id) endEdit();
    save(); renderWorks(); renderMgr(); toast('已删除，可在「恢复默认」还原');
  });

  /* 新增 / 保存修改 */
  mgrForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = mgrForm.elements;
    var title = (f.title.value || '').trim();
    if (!title) return;

    var tagMap = { intern: '实习经历', venture: '创业项目', project: '项目经历', content: '内容运营', community: '社群运营' };
    var coverMap = { intern: 'cover-a', venture: 'cover-c', project: 'cover-d', content: 'cover-e', community: 'cover-b' };
    var tagKey = f.tagKey.value;

    /* 数据按行解析：「0 → 1,000 | 粉丝增长」，避免数字里的逗号被当成分隔符 */
    var metrics = (f.metrics.value || '').split('\n').map(function (line) {
      line = line.trim().replace(/^[-•·]\s*/, '');
      if (!line) return null;
      var cut = line.lastIndexOf('|');
      if (cut < 0) cut = line.lastIndexOf('｜');
      if (cut < 0) cut = line.lastIndexOf('：');
      if (cut < 0) cut = line.lastIndexOf(':');
      if (cut < 0) return { v: line, l: '结果' };
      var v = line.slice(0, cut).trim();
      var l = line.slice(cut + 1).trim();
      return v ? { v: v, l: l || '结果' } : null;
    }).filter(Boolean).slice(0, 3);

    var process = (f.process.value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);

    var item = {
      id: editingId || ('w-' + Date.now()),
      tag: tagMap[tagKey],
      tagKey: tagKey,
      title: title,
      subtitle: (f.subtitle.value || '').trim(),
      period: (f.period.value || '').trim(),
      role: (f.role.value || '').trim(),
      cover: f.cover.value || coverMap[tagKey] || 'cover-a',
      summary: (f.summary.value || '').trim(),
      metrics: metrics,
      detail: (f.detail.value || '').trim(),
      process: process,
      link: ''
    };
    if (pendingImage) item.image = pendingImage;

    if (editingId) {
      works = works.map(function (x) { return x.id === editingId ? item : x; });
    } else {
      works.unshift(item);
    }
    save();

    currentFilter = 'all';
    $$('.tab').forEach(function (b) {
      var on = b.dataset.filter === 'all';
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    var wasEditing = !!editingId;
    endEdit();
    renderWorks();
    toast(wasEditing ? '修改已保存，记得导出 JSON' : '已加入作品，记得导出 JSON 保存');
  });

  /* 导出 */
  $('#mgrExport').addEventListener('click', function () {
    var json = JSON.stringify(works, null, 2);
    var kb = Math.round(json.length / 1024);
    var withImg = works.some(function (w) { return !!w.image; });
    if (withImg) {
      copy(json, '已复制 ' + kb + 'KB（含封面图）。粘到 data.js 的 WORK_DATA 即可，文件变大是正常的');
    } else {
      copy(json, 'JSON 已复制，粘贴到 assets/js/data.js 的 const WORK_DATA = [...] 里即可永久保存');
    }
  });

  /* 恢复默认 */
  $('#mgrReset').addEventListener('click', function () {
    if (!confirm('恢复成 data.js 里的默认 4 个作品？本机新增的内容会被清掉。')) return;
    works = JSON.parse(JSON.stringify(DEFAULT_WORKS));
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    endEdit();
    renderWorks();
    toast('已恢复默认作品');
  });

  /* ---------------- 复制 / toast ---------------- */
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }

  function copy(text, okMsg) {
    var done = function () { toast(okMsg || '已复制'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败，请手动选择'); }
      document.body.removeChild(ta);
    }
  }

  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copy(btn.dataset.copy, '已复制：' + btn.dataset.copy);
    });
  });

  /* ---------------- 主题 ---------------- */
  var themeBtn = $('#themeBtn');
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('ws.theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}
  try {
    var qt = new URLSearchParams(location.search).get('theme');
    if (qt === 'dark' || qt === 'light') root.setAttribute('data-theme', qt);
  } catch (e) {}
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('ws.theme', next); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#141210' : '#FAF5EC');
  });

  /* ---------------- 导航 / 进度 / 进场 ---------------- */
  var nav = $('#nav');
  var bar = $('#progressBar');

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle('is-stuck', y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal').forEach(function (el) { revealIO.observe(el); });

  /* 兜底：已进入视口但监听没触发的元素，2.4s 后直接显示 */
  setTimeout(function () {
    $$('.reveal:not(.in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
    });
  }, 2400);

  /* 数字滚动 */
  var counts = $$('.count');
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      var target = parseInt(el.dataset.count, 10) || 0;
      var t0 = null;
      var dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * e).toLocaleString('en-US');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  counts.forEach(function (c) { countIO.observe(c); });

  /* 当前分区高亮 */
  var navLinks = $$('.nav-links a');
  var sectionIds = ['about', 'work', 'process', 'social', 'contact'];
  var secIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var id = en.target.id;
      navLinks.forEach(function (a) { a.classList.toggle('is-active', a.dataset.nav === id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) secIO.observe(el);
  });

  /* 面板轻微跟随鼠标（科技感的细节，不强） */
  var panel = $('.hero-panel');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (panel && !reduce && window.matchMedia('(hover:hover)').matches) {
    var hero = $('.hero');
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      panel.style.transform = 'perspective(900px) rotateY(' + (dx * 5).toFixed(2) + 'deg) rotateX(' + (-dy * 5).toFixed(2) + 'deg) translateY(' + (dy * 4).toFixed(1) + 'px)';
    });
    hero.addEventListener('mouseleave', function () { panel.style.transform = ''; });
  }

  /* Esc 关闭 */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!sheet.hidden) closeSheet();
    else if (!mgr.hidden) closeMgr();
  });

  /* ---------------- init ---------------- */
  renderWorks();
  renderMgr();

  /* 深链：?work=作品id 直接打开详情，?manage=1 打开管理面板，?clean=1 隐藏编辑入口 */
  try {
    var qs = new URLSearchParams(location.search);
    if (qs.get('manage') === '1') openMgr();
    if (qs.get('clean') === '1') $('#mgrFab').hidden = true;
    var deep = qs.get('work');
    if (deep) {
      var hit = works.filter(function (x) { return x.id === deep; })[0];
      if (hit) openSheet(hit);
    }
  } catch (e) {}
})();
