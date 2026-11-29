/* 极光圣诞树 · 链接祝福层
 * 用法：?to=妈妈&msg=圣诞快乐|愿你被世界温柔以待&from=小明
 * - to/msg/from 均可选；msg 用竖线 | 或 %0A 换行
 * - 不修改 React 树，浮层独立存在，不会被重渲染覆盖
 */
(function () {
  'use strict';
  var q = new URLSearchParams(location.search);
  var to = (q.get('to') || '').trim();
  var msg = (q.get('msg') || '').replace(/\|/g, '\n').trim();
  var from = (q.get('from') || '').trim();
  if (!to && !msg && !from) return;

  var css = document.createElement('style');
  css.textContent = [
    '#bless-card{position:fixed;left:50%;bottom:15%;transform:translateX(-50%);z-index:2147483000;',
    'max-width:min(560px,86vw);padding:20px 26px 18px;border-radius:16px;',
    'background:#0a141f;border:1px solid rgba(230,205,148,.55);',
    'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);',
    'box-shadow:0 18px 50px rgba(0,0,0,.55),inset 0 0 40px rgba(226,198,138,.05);',
    'color:#fbf3e2;text-align:center;font-family:Cormorant,Georgia,"Songti SC",serif;',
    'transition:transform .7s cubic-bezier(.2,.8,.2,1);pointer-events:none;opacity:1;',
    'transform:translateX(-50%) translateY(18px);}',
    '#bless-card.on{transform:translateX(-50%) translateY(0);}',
    '#bless-card .to{font-size:15px;letter-spacing:.28em;color:rgba(240,214,156,1);margin-bottom:10px;}',
    '#bless-card .msg{font-size:clamp(16px,2.1vw,21px);line-height:1.85;white-space:pre-line;',
    'text-shadow:0 0 22px rgba(226,198,138,.25);}',
    '#bless-card .from{margin-top:12px;font-size:13px;letter-spacing:.18em;',
    'color:rgba(243,234,214,.84);font-style:italic;}',
    '#bless-card .line{width:44px;height:1px;margin:12px auto 0;background:linear-gradient(90deg,transparent,rgba(226,198,138,.6),transparent);}',
    '#bless-pill{position:fixed;right:16px;top:16px;z-index:81;display:none;align-items:center;gap:7px;',
    'padding:8px 14px;border-radius:999px;cursor:pointer;user-select:none;',
    'background:rgba(9,16,26,.72);border:1px solid rgba(226,198,138,.4);',
    'color:#f0e4cc;font:12px/1 -apple-system,"PingFang SC",sans-serif;letter-spacing:.1em;',
    'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);}',
    '#bless-pill.show{display:flex;}',
    '@media (max-width:600px){#bless-card{bottom:24%;padding:15px 18px 13px;}}'
  ].join('');
  document.head.appendChild(css);

  var card = document.createElement('div');
  card.id = 'bless-card';
  var inner = document.createElement('div');
  if (to) {
    var elTo = document.createElement('div');
    elTo.className = 'to';
    elTo.textContent = '致 ' + to;
    inner.appendChild(elTo);
  }
  if (msg) {
    var elMsg = document.createElement('div');
    elMsg.className = 'msg';
    elMsg.textContent = msg;
    inner.appendChild(elMsg);
  }
  if (from) {
    var ln = document.createElement('div');
    ln.className = 'line';
    inner.appendChild(ln);
    var elFrom = document.createElement('div');
    elFrom.className = 'from';
    elFrom.textContent = '—— ' + from;
    inner.appendChild(elFrom);
  }
  card.appendChild(inner);
  document.body.appendChild(card);

  var pill = document.createElement('div');
  pill.id = 'bless-pill';
  pill.textContent = '💌 ' + (to || '祝福');
  pill.title = '点击展开 / 收起祝福';
  document.body.appendChild(pill);

  if (to) document.title = '给 ' + to + ' 的圣诞祝福 · Merry Christmas';

  // 首屏淡入
  setTimeout(function () { card.classList.add('on'); }, 700);

  // 进入场景后：卡片收进右上角胶囊
  var entered = false;
  function enter() {
    if (entered) return;
    entered = true;
    setTimeout(function () {
      card.classList.remove('on');
      setTimeout(function () { card.style.display = 'none'; }, 850);
      pill.classList.add('show');
    }, 2600);
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, enter, { once: true, passive: true });
  });

  var open = false;
  pill.addEventListener('click', function (e) {
    e.stopPropagation();
    open = !open;
    if (open) {
      card.style.display = 'block';
      requestAnimationFrame(function () { card.classList.add('on'); });
    } else {
      card.classList.remove('on');
      setTimeout(function () { if (!open) card.style.display = 'none'; }, 800);
    }
  });
})();
