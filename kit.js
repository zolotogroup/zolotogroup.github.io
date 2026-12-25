/* Единый набор хаба, шаг 1 — телефон (25.12.2026). Один файл на все разделы: стили и мелкие доделки поверх страниц.
   Сами разделы и их данные не меняются. Отключить: убрать строку с kit.js в hub.html. */
(function () {
  if (window.__zgKit) return; window.__zgKit = 1;
  var K = ':not(#zgk):not(#zgk):not(#zgk)', PH = '(max-width:760px)', FIN = 'fin fot kassa taxi lic org paycal'.split(' ');
  var INK = '#1d1d1b', GR = '#5c5c58', LN = '#dcdcd8', LIME = '#b7cd00', RED = '#c40a11', ST = '"Stratos",Arial,sans-serif', ZD = '"Zoloto Display","Stratos",sans-serif', MO = '"Aeroport Mono",ui-monospace,monospace';
  // запись «селектор{свойства}» → каждое свойство с !important, селектору добавлен вес
  function css(t) {
    return t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([^{}]+)\{([^{}]*)\}/g, function (_, s, b) {
      return s.split('|').map(function (x) { x = x.trim(); var m = /^(.*?)(::[a-z-]+)$/.exec(x); return 'html body ' + (m ? m[1] + K + m[2] : x + K); }).join(',') + '{' + b.split(';').filter(function (p) { return p.trim(); }).map(function (p) { return p.trim() + '!important'; }).join(';') + '}\n';
    });
  }
  var ONE = 'display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;max-width:100%';
  var C = {};
  C.plan =
    '.pbar{display:flex;flex-wrap:wrap;gap:8px;padding:0;border:0;background:none}' +
    '.pbar .fb{min-height:44px;height:44px;font:400 15px/1 ' + ST + ';letter-spacing:0;text-transform:none;padding:0 14px;margin:0;border-radius:0}' +
    '#pprev|#pnext{flex:0 0 44px;width:44px;padding:0;font-size:20px}#prange{flex:1 1 0;min-width:0;background:#fff;color:' + INK + ';border:1px solid ' + INK + '}' +
    '.pbar>span:empty{display:none}#pgrp{display:flex;flex:1 1 100%;gap:0;order:5;flex-wrap:nowrap}#pgrp .fb{flex:1 1 0;padding:0 6px;border-left-width:0}#pgrp .fb:first-child{border-left-width:1px}#pgrp .fb.on{background:' + LIME + ';color:' + INK + '}' +
    '#pmode|#pback{display:none}#ppush|#pundo|#pcopy|#pclr{display:none}' +
    '.pbar.zgk-more #ppush{display:flex;order:7;flex:1 1 calc(100% - 52px)}.pbar.zgk-more #pundo{display:flex;order:8;flex:0 0 44px;padding:0}.pbar.zgk-more #pcopy|.pbar.zgk-more #pclr{display:flex;order:9;flex:1 1 calc(50% - 4px);white-space:normal;line-height:1.15}' +
    '.zgk-mb{order:6;flex:1 1 100%;height:32px;border:0;background:none;text-align:left;padding:0;font:400 15px/32px ' + ST + ';color:' + INK + ';text-decoration:underline;text-underline-offset:4px}' +
    '.pmob{display:none}.zgk-days{display:grid;grid-template-columns:repeat(5,1fr);border:1px solid ' + INK + ';background:#fff;margin:8px 0 0}.zgk-days button{height:48px;border:0;border-left:1px solid ' + LN + ';background:none;padding:0;font:400 15px/1.15 ' + ST + ';color:' + INK + ';border-radius:0}.zgk-days button:first-child{border-left:0}.zgk-days button.on{background:' + LIME + '}.zgk-days small{display:block;font:400 12px/1.2 ' + MO + '}' +
    '.pcal{overflow:visible;border:0;background:none;margin-top:8px}#pgrid{min-width:0;width:auto}#pgrid .pr.ph{display:none}#pgrid .pg{background:none;border:0;padding:14px 0 6px;font:400 12px/1.3 ' + MO + ';letter-spacing:.04em}#pgrid .pg span{position:static}' +
    '#pgrid .pr{display:block;border:1px solid ' + INK + ';background:#fff;margin:0 0 8px}#pgrid .pw{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:10px;border:0;padding:12px 14px 10px;background:none}' +
    '#pgrid .pw b{font:400 17px/1.25 ' + ST + ';white-space:normal;grid-column:1}#pgrid .pw i{font:400 13px/1.4 ' + ST + ';color:' + GR + ';grid-column:1}#pgrid .pw i.over{color:' + RED + '}#pgrid .pwk{grid-column:2;grid-row:1/span 3;align-self:start;margin:0;max-width:156px;font:400 13px/1.2 ' + ST + ';letter-spacing:0;text-transform:none;padding:8px 10px;min-height:36px}' +
    '#pgrid .pcs{display:block;min-height:0;padding:0 14px 12px}#pgrid .pd{display:none;border:0;background:none;padding:0}#pgrid .pd.zgk-on{display:block}#pgrid .pmt{display:none}#pgrid .pld{position:static;height:6px;margin:8px 0 0}' +
    '.zgk-m{font:400 15px/1.35 ' + ST + ';padding:8px 0;border-top:1px solid ' + LN + ';display:grid;grid-template-columns:98px minmax(0,1fr);gap:8px}.zgk-m u{text-decoration:none;color:' + GR + ';font-size:14px}.zgk-e{font:400 14px/1.35 ' + ST + ';color:' + GR + ';padding:8px 0 0;border-top:1px solid ' + LN + '}' +
    '#pgrid .pb{display:none;position:static;width:auto;height:auto;margin:8px 0 0;padding:8px 10px;touch-action:auto;font:400 15px/1.3 ' + ST + '}#pgrid .pb.zgk-on{display:block}#pgrid .pb span{white-space:normal}#pgrid .pb em{font:400 13px/1.4 ' + ST + ';letter-spacing:0;text-transform:none;white-space:normal}#pgrid .pb .lz|#pgrid .pb .rz{display:none}' +
    '.lg{display:none}#pfoot{font:400 13px/1.4 ' + ST + ';letter-spacing:0;text-transform:none}';
  C.tests =
    '.quizsec .strip{display:grid;grid-template-columns:1fr 1fr;background:#fff;border:1px solid ' + INK + '}.quizsec|.quizsec .wrap{border:0}.quizsec .strip{overflow:hidden}.quizsec .strip>div{display:block;border:0;padding:12px 14px;background:none;min-height:0}.quizsec .strip .l{display:block;font:400 12px/1.3 ' + MO + ';letter-spacing:0;text-transform:none;color:' + GR + ';height:auto}.quizsec .strip .v{display:block;font:400 21px/1.1 ' + ZD + ';color:' + INK + ';margin-top:8px}' +
    '.quizsec .strip>div:nth-child(even){border-left:1px solid ' + INK + '}.quizsec .strip>div:nth-child(n+3){border-top:1px solid ' + INK + '}.quizsec .tb{display:flex;gap:8px;margin:12px 0}.quizsec .tb button{height:44px;flex:1 1 0;font:400 15px/1 ' + ST + ';letter-spacing:0;text-transform:none;padding:0 6px;background:#fff}' +
    '.quizsec .tw{overflow:visible;border:0;background:none}.quizsec table{border-collapse:collapse;border-spacing:0;display:block;width:100%;min-width:0;border:0}.quizsec thead{display:none}.quizsec tbody{display:block;width:100%}' +
    '.quizsec tr.dr{display:grid;grid-template-columns:auto auto 1fr;width:auto;background:#fff;border:1px solid ' + INK + ';border-top-width:0;padding:12px 14px;column-gap:18px;row-gap:6px}.quizsec tr th|.quizsec tr td{display:block;border:0;padding:0;width:auto;background:none;text-align:left;font:400 13px/1.4 ' + ST + ';letter-spacing:0;text-transform:none;color:' + GR + ';white-space:normal;position:static}' +
    '.quizsec tr th{grid-column:1/-1;font-size:15px;line-height:1.35;color:' + INK + '}.quizsec tr.tgl .sw{display:none}.quizsec tr.dr:not(.tgl){border-width:0;background:none;padding:18px 0 8px}.quizsec tr.dr:not(.tgl) th{font:400 17px/1.25 ' + ZD + '}.quizsec tr.dr:not(.tgl) .sw{display:none}.quizsec tr.dr:not(.tgl)+tr{border-top-width:1px}' +
    '.quizsec tr.dr td[data-zgl]::before{content:attr(data-zgl) " ";color:' + GR + '}.quizsec tr:not(.dr) td{width:calc(100vw - 32px);box-sizing:border-box;padding:12px 14px;border:1px solid ' + INK + ';border-top-width:0;background:#fff;color:' + INK + ';overflow-wrap:anywhere}.quizsec tr:not(.dr) td *{white-space:normal}.quizsec .mini{font:400 13px/1.4 ' + ST + ';letter-spacing:0;text-transform:none}';
  C.navsum =
    '#app{display:flex;flex-direction:column}#app>main{display:contents}#app>main>*{margin-left:16px;margin-right:16px;box-sizing:border-box;max-width:calc(100vw - 32px)}#zg-stack{order:-2;margin:0 16px 8px;width:auto}#app>header.top{order:-1;border:0;background:none;padding:0 16px}#app>header.top .header-inner-sub{padding:0;border:0;margin:0;width:100%;display:block}' +
    '.project-row{padding:0;border:0;margin:0 0 8px;background:none}.project-select{width:100%;padding:0;border:0}#projectSelect{width:100%;max-width:none;box-sizing:border-box;margin:0;height:44px;font:400 15px/1.2 ' + ST + ';border:1px solid ' + INK + ';background-color:#fff;padding:0 12px}' +
    '#app .tabs{' + ONE + ';border:1px solid ' + INK + ';padding:2px;gap:0;margin:0 0 12px;background:none;box-sizing:border-box}#app .tabs .tab{flex:1 0 auto;height:40px;border:0;background:none;font:400 15px/1 ' + ST + ';color:' + GR + ';padding:0 14px}#app .tabs .tab.active{background:' + LIME + ';color:' + INK + '}' +
    '#view-table>*{min-width:0;max-width:100%}#viewModeGroup{' + ONE + ';border:0;border-bottom:1px solid #c9c9c5;padding:0;gap:22px;background:none}#viewModeGroup .view-mode-label{display:none}#viewModeGroup .view-mode-btn{flex:0 0 auto;border:0;background:none;padding:0;height:44px;font:400 15px/44px ' + ST + ';color:' + GR + ';letter-spacing:0;text-transform:none}#viewModeGroup .view-mode-btn.active{color:' + INK + ';box-shadow:inset 0 -3px 0 ' + INK + '}' +
    '.toolbar{display:flex;flex-wrap:wrap;gap:8px}.toolbar .search{flex:1 1 100%;height:44px;background:#fff;border:1px solid ' + INK + '}.toolbar .search input{font:400 15px/1.2 ' + ST + ';height:40px}.preview-zoom{display:none}.expand-collapse-group{display:flex;width:100%;gap:8px}.expand-collapse-group button{flex:1 1 auto;height:44px;padding:0 8px;font:400 15px/1 ' + ST + ';letter-spacing:0;text-transform:none;background:#fff;border:1px solid ' + INK + '}' +
    '.top-stats-row{gap:0;border:1px solid ' + INK + ';background:#fff}.filters-stats-grid>*{flex:1 1 0}.filters-stats-grid .filter-btn{width:100%;height:44px;justify-content:space-between;border:1px solid ' + INK + ';background:#fff;font:400 15px/1 ' + ST + '}' +
    '.tablewrap{overflow:visible;border:0;background:none;max-height:none}#itemsTable{display:block;width:100%;min-width:0}#tableColgroup|#tableHead{display:none}#itemsBody{display:block}' +
    '#itemsBody tr{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;border:1px solid ' + INK + ';background:#fff;padding:12px 14px;margin:0 0 8px;position:relative}#itemsBody td{display:block;border:0;padding:0;width:auto;min-width:0;background:none;text-align:left;overflow:visible;font:400 15px/1.35 ' + ST + ';overflow-wrap:anywhere;white-space:normal;position:static}' +
    '#itemsBody td[data-zgl]::before{content:attr(data-zgl);display:block;font:400 12px/1.3 ' + MO + ';color:' + GR + ';margin:0 0 3px}#itemsBody td.zgk-0{display:none}#itemsBody td.name-cell{grid-column:1/-1;padding-right:62px;min-height:46px}#itemsBody td.name-cell .nm{font:400 17px/1.25 ' + ST + '}#itemsBody td.name-cell .code{font-size:12px;color:' + GR + '}' +
    '#itemsBody td.preview-cell{position:absolute;right:14px;top:12px;width:46px}#itemsBody td.preview-cell::before{display:none}#itemsBody .thumb-wrap{margin:0}#itemsBody tr|#itemsBody td{height:auto}#itemsBody td .pill{background:#fff;color:' + INK + ';border:1px solid ' + INK + ';border-radius:0;padding:3px 9px;letter-spacing:0;text-transform:none}#itemsBody td .pill .dot{display:none}#itemsBody td .small-text|#itemsBody td .pill{font:400 14px/1.35 ' + ST + ';white-space:normal}#itemsBody td input.cell{width:100%;height:40px;font:400 15px/1 ' + ST + ';text-align:left;box-sizing:border-box}#itemsBody .locked{justify-content:flex-start;font-size:15px}' +
    '#itemsBody tr:not(.section-row):not(.zgk-open) td.zgk-x{display:none}#itemsBody .zgk-t{grid-column:1/-1}.zgk-tb{height:36px;border:0;background:none;padding:0;font:400 15px/36px ' + ST + ';text-decoration:underline;text-underline-offset:4px;color:' + INK + '}' +
    '#itemsBody tr.section-row{display:block;border:0;background:none;padding:14px 0 8px;margin:0}#itemsBody tr.section-row td{display:block;padding:0}#itemsBody .section-name{font:400 17px/1.25 ' + ZD + '}#itemsBody .section-count{font-size:12px}';
  C.regs =
    'div.wrap{display:block}div.wrap>main{width:auto;max-width:none;min-width:0}.zg-docsel{margin:8px 0 12px;width:auto}.zg-docsel select{height:44px;border:1px solid ' + INK + ';border-radius:0;font:400 15px/1.2 ' + ST + ';padding:0 36px 0 12px}';
  C.fin =
    'nav.zg-fin{' + ONE + ';padding:2px;border:1px solid ' + INK + ';gap:0}nav.zg-fin button{flex:0 0 auto;height:42px;font:400 15px/1 ' + ST + '}' +
    '#tabs.tabs{' + ONE + ';margin-left:0;margin-right:0;width:100%;min-width:0;box-sizing:border-box;border:0;border-bottom:1px solid #c9c9c5;padding:0;gap:22px;background:none}#tabs.tabs button{flex:0 0 auto;height:44px;padding:0;background:none;border:0;font:400 15px/1 ' + ST + ';color:' + GR + '}#tabs.tabs button[aria-selected=true]{color:' + INK + ';box-shadow:inset 0 -3px 0 ' + INK + ';background:none}' +
    '.tiles{display:block;padding:0;border:1px solid ' + INK + ';background:#fff}.tiles .tile{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:4px 12px;padding:12px 14px;margin:0;border:0;border-top:1px solid ' + LN + ';background:none;min-height:0;box-shadow:none}.tiles .tile:first-child{border-top:0}.tiles .tile::before|.tiles .tile::after{display:none}' +
    '.tiles .tile .n{font:400 21px/1.15 ' + ZD + ';justify-content:flex-end;flex-wrap:nowrap;column-gap:5px}.tiles .tile .n small{font:400 13px/1.2 ' + ST + ';white-space:nowrap}.tiles .tile .k{font-family:' + MO + ';letter-spacing:0;text-transform:none;color:' + GR + '}.tiles .tile .d{grid-column:1/-1;margin:0}.tiles .tile .n{margin:0}';
  function setI(e, p, v) { if (e.style.getPropertyValue(p) !== v || e.style.getPropertyPriority(p) !== 'important') e.style.setProperty(p, v, 'important'); }
  function each(d, s, f) { [].forEach.call(d.querySelectorAll(s), f); }
  function txt(e) { return e.textContent.replace(/\s+/g, ' ').trim(); }
  function label(d, hs, bs) { // подписи колонок в карточки
    var h = [].map.call(d.querySelectorAll(hs), function (t) { var c = t.cloneNode(true); each(c, 'button,svg', function (b) { b.remove(); }); return txt(c); });
    each(d, bs, function (tr) { if (tr.cells.length !== h.length) return; [].forEach.call(tr.cells, function (c, i) { if (h[i] && c.getAttribute('data-zgl') !== h[i]) c.setAttribute('data-zgl', h[i]); }); });
  }
  function roll(n) { if (!n) return; var a = n.querySelector('.active,.on,[aria-selected=true],[aria-current]'); if (!a || n.__zgA === a) return; n.__zgA = a; n.scrollLeft = Math.max(0, a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2); }
  var F = {};
  F.plan = function (d) {
    var bar = d.querySelector('.pbar'), play = d.getElementById('play'), g = d.getElementById('pgrid'); if (!bar || !play || !g) return;
    var m = d.querySelector('#pmode .on'); if (m && m.dataset.m === 'day') { var w = d.querySelector('#pmode [data-m=week]'); if (w) { w.click(); return; } }
    if (!bar.querySelector('.zgk-mb')) { var b = d.createElement('button'); b.type = 'button'; b.className = 'zgk-mb'; b.textContent = 'Действия с неделей'; b.onclick = function () { b.textContent = bar.classList.toggle('zgk-more') ? 'Скрыть действия' : 'Действия с неделей'; }; bar.appendChild(b); }
    var hd = [].slice.call(g.querySelectorAll('.pr.ph .pdh')); if (!hd.length) return;
    var key = hd.map(txt).join(); if (d.__zgW !== key) { d.__zgW = key; var n = hd.findIndex(function (x) { return x.classList.contains('now'); }); d.__zgD = n < 0 ? 0 : n; }
    var box = d.querySelector('.zgk-days'); if (!box) { box = d.createElement('div'); box.className = 'zgk-days'; box.onclick = function (e) { var t = e.target.closest('button'); if (t) { d.__zgD = +t.dataset.i; F.plan(d); } }; play.parentNode.insertBefore(box, play); }
    var html = hd.map(function (x, i) { var p = txt(x).split(' '); return '<button type="button" data-i="' + i + '"' + (i === d.__zgD ? ' class="on" aria-pressed="true"' : '') + '>' + p[0] + '<small>' + (p[1] || '') + '</small></button>'; }).join(''); if (box.__h !== html) { box.innerHTML = html; box.__h = html; }
    each(g, '.pr:not(.ph):not(.pother) .pcs', function (c) {
      var any = 0; [].forEach.call(c.querySelectorAll('.pd'), function (p, i) {
        var on = i === d.__zgD; p.classList.toggle('zgk-on', on); if (!on) return;
        if (!p.__zg) { p.__zg = 1; var f = p.querySelector('.pmt'); if (f) (f.title || f.getAttribute('data-title') || txt(f)).split('\n').reverse().forEach(function (l) { var q = /^(\d\S*[–-]\S+)\s+(.*)$/.exec(l), e = d.createElement('div'); e.className = 'zgk-m'; var u = d.createElement('u'), s = d.createElement('span'); u.textContent = q ? q[1] : ''; s.textContent = q ? q[2] : l; e.appendChild(u); e.appendChild(s); p.insertBefore(e, p.firstChild); }); }
        any += p.querySelectorAll('.zgk-m').length;
      });
      each(c, '.pb', function (b) { var l = /([\d.]+)%/.exec(b.style.left), w = /([\d.]+)%/.exec(b.style.width), a = l ? +l[1] / 20 : 0, z = a + (w ? +w[1] / 20 : 1), on = d.__zgD >= Math.floor(a + .01) && d.__zgD < Math.ceil(z - .01); b.classList.toggle('zgk-on', on); any += on ? 1 : 0; });
      var e = c.querySelector('.zgk-e'); if (!any && !e) { e = d.createElement('div'); e.className = 'zgk-e'; e.textContent = 'На этот день ничего не стоит'; c.insertBefore(e, c.firstChild); } if (e) e.style.setProperty('display', any ? 'none' : 'block', 'important');
      setI(c, 'min-height', '0px');
    });
    each(g, '.pw b', function (e) { setI(e, 'font-size', '17px'); }); each(g, '.pw i,.pwk', function (e) { setI(e, 'font-size', '13px'); });
  };
  F.tests = function (d) {
    label(d, '.quizsec thead th', '.quizsec tbody tr.dr'); each(d, '.quizsec .strip .l', function (e) { setI(e, 'font-size', '12px'); }); each(d, '.quizsec .strip .v', function (e) { setI(e, 'font-size', '21px'); }); each(d, '.quizsec .mini', function (e) { setI(e, 'font-size', '13px'); });
  };
  F.navsum = function (d) {
    label(d, '#tableHead th', '#itemsBody tr:not(.section-row)');
    each(d, '#itemsBody tr:not(.section-row)', function (tr) {
      var hid = 0; [].forEach.call(tr.cells, function (c) {
        if (c.classList.contains('zgk-t')) return; var keep = c.matches('.name-cell,.preview-cell') || c.querySelector('.pill') || c.matches('.mono.col-price');
        var none = !keep && !c.querySelector('input,select,textarea,button') && /^[—–\-\s]*$/.test(c.textContent); c.classList.toggle('zgk-0', none); c.classList.toggle('zgk-x', !keep && !none); if (!keep && !none) hid++;
      });
      var t = tr.querySelector('.zgk-t'); if (hid && !t && tr.cells.length > 2) { t = d.createElement('td'); t.className = 'zgk-t'; var b = d.createElement('button'); b.type = 'button'; b.className = 'zgk-tb'; b.textContent = 'Подробнее'; b.onclick = function (e) { e.stopPropagation(); b.textContent = tr.classList.toggle('zgk-open') ? 'Свернуть' : 'Подробнее'; }; t.appendChild(b); tr.appendChild(t); }
    });
    roll(d.querySelector('#viewModeGroup'));
  };
  F.regs = function (d) { var b = d.querySelector('.zg-docsel'), z = d.getElementById('zg-stack'); if (b && z && z.nextElementSibling !== b) z.after(b); each(d, '.zg-docsel option', function (o) { var t = o.textContent.replace(/([^\s·])\s*(\d\d\.\d\d\.\d{4})/, '$1 · $2'); if (t !== o.textContent) o.textContent = t; }); };
  F.fin = function (d) {
    each(d, 'nav.zg-fin,#tabs.tabs', function (n) { setI(n, 'overflow-x', 'auto'); setI(n, 'max-width', '100%'); roll(n); });
    each(d, '.tiles .tile .k', function (e) { setI(e, 'font-size', '13px'); }); each(d, 'p.how,p.sub', function (e) { setI(e, 'font-size', '15px'); }); each(d, '.tiles .tile .d', function (e) { setI(e, 'font-size', '13px'); setI(e, 'line-height', '1.4'); });
  };
  function kind(s) { return FIN.indexOf(s) >= 0 ? 'fin' : s; }
  function dress(f) {
    var k = kind(f.dataset.sec), d; try { d = f.contentDocument; } catch (e) { return; }
    if (!C[k] || !d || !d.body || !d.head || d.__zgKit === k && d.getElementById('zg-kit')) return; d.__zgKit = k;
    var s = d.createElement('style'); s.id = 'zg-kit'; s.textContent = '@media ' + PH + '{' + css(C[k]) + '}'; d.head.appendChild(s);
    var W = d.defaultView, t = 0, go = function () { t = 0; if (!W.matchMedia(PH).matches) return; try { F[k](d); } catch (e) { console.warn('kit', k, e && e.message); } };
    new W.MutationObserver(function () { if (!t) t = W.setTimeout(go, 60); }).observe(d.body, { childList: true, subtree: true }); W.addEventListener('resize', function () { if (!t) t = W.setTimeout(go, 60); }); go();
  }
  function scan() { [].forEach.call(document.querySelectorAll('#fr>iframe'), dress); }
  scan(); setInterval(scan, 700); document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IFRAME') scan(); }, true);
})();
