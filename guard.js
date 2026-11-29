/* 极光圣诞树 · 加载守卫
 * 1) 进入时显示「正在加载 3D 场景…」，避免弱网下白屏被误认为崩溃
 * 2) 捕获动态 import(scene)失败 / WebGL 创建失败，给出可点的重试提示
 */
(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent = [
    '#load-guard{position:fixed;left:50%;bottom:16%;transform:translateX(-50%);z-index:90;',
    'padding:10px 18px;border-radius:999px;background:rgba(8,16,26,.82);',
    'border:1px solid rgba(226,198,138,.32);color:#e8f0f7;',
    'font:13px/1.4 -apple-system,"PingFang SC",sans-serif;letter-spacing:.1em;',
    'display:none;align-items:center;gap:9px;backdrop-filter:blur(8px);',
    '-webkit-backdrop-filter:blur(8px);}',
    '#load-guard .dot{width:7px;height:7px;border-radius:50%;background:#e9d09a;',
    'animation:lg-pulse 1s ease-in-out infinite;}',
    '@keyframes lg-pulse{0%,100%{opacity:.35;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}',
    '#load-guard.err{background:rgba(38,10,10,.9);border-color:rgba(255,140,120,.5);}',
    '#load-guard .btn{margin-left:6px;padding:5px 11px;border-radius:999px;cursor:pointer;',
    'background:rgba(226,198,138,.9);color:#221806;font-weight:600;}'
  ].join('');
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.id = 'load-guard';
  document.body.appendChild(box);

  var timer = null;
  function showLoading() {
    if (box.classList.contains('err')) return;
    box.innerHTML = '<span class="dot"></span><span>正在加载 3D 场景…</span>';
    box.style.display = 'flex';
    clearTimeout(timer);
    timer = setTimeout(function () { hide(); }, 22000);
  }
  function hide() {
    box.style.display = 'none';
    clearTimeout(timer);
  }
  function showError() {
    clearTimeout(timer);
    box.classList.add('err');
    box.style.display = 'flex';
    box.innerHTML = '<span>场景加载失败（网络不稳）</span>';
    var b = document.createElement('span');
    b.className = 'btn';
    b.textContent = '重试';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      location.reload();
    });
    box.appendChild(b);
  }

  // 进入时显示加载中（真实点击后由场景接管）
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function once() {
      showLoading();
      setTimeout(hide, 6000);   // 6 秒后自动收起，不干扰观看
    }, { once: true, passive: true });
  });

  // 捕获动态 import 失败（scene 包）
  window.addEventListener('unhandledrejection', function (e) {
    var msg = String((e.reason && (e.reason.message || e.reason)) || '');
    if (/dynamically imported module|Importing a module script failed|scene-/i.test(msg)) {
      showError();
    }
  });
  window.addEventListener('error', function (e) {
    var msg = String((e.message || '') + ' ' + ((e.target && e.target.src) || ''));
    if (/scene-BaFkoqbC|Failed to fetch/i.test(msg)) showError();
    if (/WebGL|context/i.test(msg) && /webgl/i.test(msg)) {
      showError();
      var t = box.querySelector('span');
      if (t) t.textContent = '浏览器 WebGL 不可用';
    }
  }, true);
})();
