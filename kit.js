/* Единый набор хаба: шаг 1 — телефон, шаг 2 — вкладки, кнопки, фильтры, показатели, дата (25.12.2026). Один файл на все разделы: стили и мелкие доделки поверх страниц.
   Сами разделы и их данные не меняются. Отключить: убрать строку с kit.js в hub.html. */
(function () {
  if (window.__zgKit) return; window.__zgKit = 1;
  var K = ':not(#zgk):not(#zgk):not(#zgk)', PH = '(max-width:760px)', FIN = 'fin fot kassa taxi lic org paycal'.split(' ');
  var INK = '#1d1d1b', GR = '#5c5c58', LN = '#dcdcd8', LIME = '#b7cd00', RED = '#c40a11', ST = '"Stratos",Arial,sans-serif', ZD = '"Zoloto Display","Stratos",sans-serif', MO = '"Aeroport Mono",ui-monospace,monospace';
  // запись «селектор{свойства}» → каждое свойство с !important, селектору добавлен вес
  function css(t) {
    return t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([^{}]+)\{([^{}]*)\}/g, function (_, s, b) {
      return s.split('|').map(function (x) { x = x.trim(); var m = /^(.*?)(::[a-z-]+)$/.exec(x); return (/^body\b/.test(x) ? 'html ' : 'html body ') + (m ? m[1] + K + m[2] : x + K); }).join(',') + '{' + b.split(';').filter(function (p) { return p.trim(); }).map(function (p) { return p.trim() + '!important'; }).join(';') + '}\n';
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
    '#app>header.top .header-inner-sub{display:block}.project-row{padding:0;border:0;margin:0 0 8px;background:none}.project-select{width:100%;padding:0;border:0}#projectSelect{width:100%;max-width:none;box-sizing:border-box;margin:0;height:44px;font:400 15px/1.2 ' + ST + ';border:1px solid ' + INK + ';background-color:#fff;padding:0 12px}' +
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
  /* ---------- шаг 2: одинаковые элементы во всех разделах, на компьютере и телефоне ---------- */
  function act(b, st) { return ['.on', '.active', '[aria-selected=true]', '[aria-current=true]', '[aria-current=page]', '[aria-pressed=true]', '[aria-checked=true]'].map(function (x) { return b + x; }).join('|') + '{' + st + '}'; }
  var BTN = 'font:400 15px/1.15 ' + ST + ';letter-spacing:0;text-transform:none;border-radius:0;box-sizing:border-box';
  function T1(box, b, h) { return box + '{display:inline-flex;flex-wrap:nowrap;width:auto;max-width:100%;height:auto;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border:1px solid ' + INK + ';padding:2px;gap:0;background:#f3f3f1;box-sizing:border-box;border-radius:0;grid-template-columns:none}' + b + '{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:' + (h || 34) + 'px;min-height:0;width:auto;min-width:0;border:0;background:none;box-shadow:none;padding:0 16px;margin:0;color:#4a4a47;white-space:nowrap;' + BTN + '}' + act(b, 'background:' + LIME + ';color:' + INK); }
  function T2(box, b) { return box + '{display:flex;flex-wrap:nowrap;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border:0;border-bottom:1px solid #c9c9c5;padding:0;gap:26px;background:none;box-sizing:border-box;grid-template-columns:none}' + b + '{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:38px;min-height:0;width:auto;border:0;background:none;box-shadow:none;padding:0;margin:0;color:' + GR + ';white-space:nowrap;' + BTN + '}' + act(b, 'background:none;color:' + INK + ';box-shadow:inset 0 -3px 0 ' + INK); }
  function BT(b, h) { return b + '{height:auto;min-height:' + (h || 40) + 'px;padding:0 16px;border:1px solid ' + INK + ';background:#fff;color:' + INK + ';' + BTN + '}'; }
  function IN(b) { return b + '{height:40px;border:1px solid ' + INK + ';border-radius:0;background-color:#fff;font:400 15px/1.2 ' + ST + ';letter-spacing:0;text-transform:none;box-sizing:border-box;color:' + INK + '}'; }
  function KP(box, cell, l, n, t) {
    var a = function (x) { return x.split('|').map(function (y) { return cell + ' ' + y; }).join('|'); };
    return box + '{gap:0;padding:0;border:1px solid ' + INK + ';background:#fff;overflow:hidden;border-radius:0}' + cell + '{display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;padding:14px 18px 15px;margin:-1px 0 0 -1px;border:0;border-left:1px solid ' + INK + ';border-top:1px solid ' + INK + ';background:#fff;color:' + INK + ';box-shadow:0 1px 0 ' + INK + ',1px 0 0 ' + INK + ';border-radius:0;min-width:0;min-height:0;height:auto}' + cell + '::before|' + cell + '::after{display:none}' +
      a(l) + '{order:0;display:block;height:auto;font:400 12px/1.35 ' + MO + ';letter-spacing:0;text-transform:none;color:' + GR + ';margin:0;padding:0;background:none}' + a(n) + '{order:1;height:auto;font:400 24px/1.15 ' + ZD + ';color:' + INK + ';margin:9px 0 0;padding:0;letter-spacing:0;background:none}' + (t ? a(t) + '{order:2;height:auto;font:400 13px/1.35 ' + ST + ';color:' + GR + ';margin:6px 0 0;padding:0;letter-spacing:0;text-transform:none;white-space:normal;overflow:visible;background:none}' : '') +
'';
  }
  var A = {}, S = {}, L12 = '12px', N24 = '24px', T13 = '13px';
  A.graf = T1('.gsw-b', '.gsw-b button') + T1('.ctl .sw', '.ctl .sw button') + BT('.ctl>button.btn') + IN('.ctl select') + '.ctl{align-items:center;flex-wrap:wrap}';
  A.upd = T1('.w>.sw', '.w>.sw>button') + 'body>.w{max-width:none;margin:0;padding-left:16px;padding-right:16px;box-sizing:border-box}'; S.upd = [['.w>.sw>button', '15px']];
  A.subs = T1('#lockcontent>.tabs', '#lockcontent>.tabs .tab') + '.lcgrid{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}' + KP('.lcgrid', '.lcstep', '.lcn', 'b', '.rtxt') + '#usdrate{height:40px;border:1px solid ' + INK + ';font:400 15px/1.2 ' + ST + '}'; S.subs = [['#lockcontent>.tabs .tab', '15px'], ['.lcstep .lcn', L12], ['.lcstep b', N24], ['.lcstep .rtxt', T13]];
  A.hroniki = T1('.hpart', '.hpart>button') + T2('.hsubs', '.hsubs>button') + '#tabs{height:auto;border:0;background:none;padding:0}.hsubs{margin-top:8px}.hsubs .tn{display:none}' + '.kpis{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}' + KP('.kpis', '.kpi', '.l', '.v', '.d'); S.hroniki = [['.kpi .l', L12], ['.kpi .v', N24], ['.kpi .d', T13]];
  A.srcdata = T1('div.tabs[role=tablist]', 'div.tabs[role=tablist]>.tab') + '.tab .tab-title{font:400 15px/1 ' + ST + ';color:inherit}.tab .tab-sub{display:none}' + BT('button.foldbtn'); S.srcdata = [['.tab .tab-title', '15px']];
  A.names = T1('.seg-ctl', '.seg-ctl>button') + 'button.btn|label.btn{min-height:40px;' + BTN + '}' + IN('.field select|.field input'); S.names = [['.seg-ctl>button', '15px']];
  A.svodka = T1('#pri', '#pri>a') + '#pri>a b{font:400 12px/1 ' + MO + '}' + T1('.nav2 .seg', '.nav2 .seg>button', 34) + IN('.nav2 input|.nav2 select') + T2('nav#tabs', 'nav#tabs a') + 'nav#tabs{flex-direction:row}nav#tabs .tgrp{display:inline-flex;flex-flow:row nowrap;width:auto;margin:0;align-items:center;gap:18px;border:0;background:none;padding:0;height:auto;flex:0 0 auto}nav#tabs .tgrp>i{display:inline-block;height:auto;border:0;padding:0;background:none;font:400 12px/1 ' + MO + ';letter-spacing:0;text-transform:none;color:' + GR + '}nav#tabs a b{font:400 12px/1 ' + MO + '}' + BT('#rpBtn') + '#rpBtn{height:40px}';
  A.prod = '.lcgrid{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}' + KP('.lcgrid', '.lcstep', '.lcn', 'b', '.rtxt') + T1('.pview', '.pview>button') + BT('button.pexp') + IN('#pq') + BT('button.pfilt|button.pvol', 36) + act('button.pfilt', 'background:' + LIME) + act('button.pvol', 'background:' + LIME) + 'section.doc{margin-left:16px;margin-right:16px;padding-left:0;padding-right:0;max-width:none;width:auto}'; S.prod = [['.lcstep .lcn', L12], ['.lcstep b', N24], ['.lcstep .rtxt', T13]];
  A.pult = T1('#period', '#period>button') + '.kpis{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}' + KP('.kpis', '.kpi', '.l', '.v', '.d') + '.kpicap .h{font:400 17px/1.3 ' + ZD + ';letter-spacing:0;text-transform:none}'; S.pult = [['#period>button', '15px'], ['.kpi .l', L12], ['.kpi .v', N24], ['.kpi .d', T13], ['.kpicap .h', '17px']];
  A.pult += 'body{display:flex;flex-direction:column}body>main.wrap{display:contents}#zg-stack{order:-3;margin:16px 16px 0;width:auto}body>div.wrap{order:-2;margin:0;padding-top:12px;padding-bottom:4px;width:100%;box-sizing:border-box}#view{margin:8px 16px 0}';
  A.prem = '.kpis{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}' + KP('.kpis', '.kpi', '.l', '.v', '.d') + '#zg-stack nav#tabs button{-webkit-text-fill-color:' + INK + '}' + '.perbox .seg button{font-size:15px;height:34px}' + BT('button.accall'); S.prem = [['.kpi .l', L12], ['.kpi .v', N24], ['.kpi .d', T13], ['.perbox .seg button', '15px']];
  A.sdacha = KP('#strip', '#strip>div', '.l', '.v', '.s') + BT('.ctrl button.btn') + '.ctrl{align-items:center}'; S.sdacha = [['#strip .l', L12], ['#strip .v', N24], ['#strip .s', T13]];
  A.tasks = KP('#kp', '#kp>div', '.cap', 'b', '') + BT('.bar button.fb') + IN('.bar input|#qwho') + '#rail .rb.on{background:' + LIME + ';color:' + INK + '}#rail .rb.on *{color:' + INK + '}'; S.tasks = [];
  A.rp = '.pstrip{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}' + KP('.pstrip', '.pstrip>div', '.l', '.v', '.s') + '.pstrip>div.on{background:' + LIME + ';outline:0;border-width:1px}.pstrip>div.on .l|.pstrip>div.on .s{color:' + INK + '}.pstrip>div{cursor:pointer}' + T1('.ctrl .seg', '.ctrl .seg>button', 30) + '.ctrl .seg>button{padding:0 11px;font-size:14px}.ctrl label{font:400 13px/1.2 ' + ST + ';letter-spacing:0;text-transform:none;height:36px}.ctrl select{height:36px;border:1px solid ' + INK + ';font:400 14px/1.2 ' + ST + ';letter-spacing:0;text-transform:none}.ctrl{align-items:center;gap:8px;flex-wrap:wrap}';
  A.ofis = KP('.tiles', '.tiles>.tile', '.k', '.n', '.d') + '.tiles>.tile .n small{font:400 15px/1 ' + ST + ';margin-left:5px}' + IN('.fbox select|.fbox input') + BT('.fbox .reset'); S.ofis = S.ten = S.fin = [['.tiles .tile .k', L12], ['.tiles .tile .d', T13], ['.tiles .tile .n', N24]];
  A.ten = A.ofis;
  A.fin = A.ofis + T2('main nav.zg-fin~nav#tabs.tabs', 'main nav.zg-fin~nav#tabs.tabs>button');
  A.tests = KP('.quizsec .strip', '.quizsec .strip>div', '.l', '.v', '') + BT('.quizsec .tb button') + '.quizsec th|.quizsec td{font:400 15px/1.35 ' + ST + ';letter-spacing:0;text-transform:none}.quizsec thead th{font:400 12px/1.3 ' + MO + ';color:' + GR + '}.quizsec tr.dr:not(.tgl) th{font:400 17px/1.25 ' + ZD + '}.quizsec tr .sw{display:none}'; S.tests = [['.quizsec .strip .l', L12], ['.quizsec .strip .v', N24]];
  A.prompts_test = KP('#stats', '#stats>div', '.cap', '.v', '') + act('.fl button.f', 'background:' + LIME + ';color:' + INK) + BT('.fl button.f', 34) + act('.fl button.f', 'background:' + LIME + ';color:' + INK);
  A.navsum = T1('#app header.top #tabs', '#app header.top #tabs>.tab') + T2('#viewModeGroup', '#viewModeGroup>.view-mode-btn') + '#viewModeGroup .view-mode-label{display:none}' + IN('#projectSelect') + BT('button.preview-toggle|button.filter-btn', 38);
  A.navsum += '#app{display:flex;flex-direction:column}#app>main{display:contents}#app>main>*{margin-left:16px;margin-right:16px;box-sizing:border-box;max-width:calc(100vw - 32px)}#zg-stack{order:-2;margin:0 16px 8px;width:auto}#app>header.top{order:-1;border:0;background:none;padding:0 16px;position:static;height:auto}#app>header.top .header-inner-sub{padding:0;border:0;margin:0;width:100%;max-width:none;display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between}';
  A.contacts = IN('input#q') + '.av{background:#e4e4e0;color:' + INK + ';border-radius:0}.tb a.dot{color:inherit}';
  A.lessons = BT('.lesson-open-btn');
  // на телефоне показатели в две колонки, длинные — списком
  ['subs', 'hroniki', 'prod', 'pult', 'prem', 'sdacha', 'tasks', 'rp', 'prompts_test'].forEach(function (k) { C[k] = (C[k] || '') + '.lcgrid|.kpis|#strip|#kp|.pstrip|#stats{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.lcstep|.kpi|#strip>div|#kp>div|.pstrip>div|#stats>div{padding:12px 14px}'; });
  C.graf = '#gsw{padding-top:8px}.links{flex-wrap:wrap;gap:8px}.links>a{flex:1 1 auto;display:flex;align-items:center;justify-content:center;height:44px;padding:0 6px;box-sizing:border-box;font:400 15px/1 ' + ST + ';letter-spacing:0;text-transform:none;white-space:nowrap}'; C.upd = 'body>.w{overflow:hidden}'; C.svodka = '.nav2 .seg{max-width:100%}';
  C.ofis = C.ten = C.fin.slice(C.fin.indexOf('.tiles{'));
  ['srcdata', 'names', 'contacts', 'lessons'].forEach(function (k) { C[k] = C[k] || ''; });
  Object.keys(A).forEach(function (k) { if (k !== 'hroniki') C[k] = (C[k] || '') + '#zg-stack nav.zg-sub|#zg-stack .zg-rp-top|#zg-stack .zg-sub .subtabs{' + ONE + '}#zg-stack nav.zg-sub>button|#zg-stack nav.zg-sub>a|#zg-stack .zg-rp-top>button|#zg-stack .zg-sub .subtabs>button{flex:0 0 auto;white-space:nowrap;width:auto}'; });
  /* ---------- шаг 3: читаемый текст и одинаковые таблицы ---------- */
  var COM = 'thead th|thead th button{font-family:' + MO + ';font-size:12px;font-weight:400;line-height:1.35;letter-spacing:0;text-transform:none;color:' + GR + '}';
  A.plan = BT('.pbar .fb', 36) + '.pbar .fb{padding:0 12px;font-size:14px}' + act('.pbar .fb', 'background:' + LIME + ';color:' + INK) + '#prange{background:#fff;color:' + INK + '}#pgrid .pdh{font:400 13px/1.4 ' + ST + ';letter-spacing:0;text-transform:none}#pgrid .pg{font:400 12px/1.5 ' + MO + ';letter-spacing:0;text-transform:none}#pgrid .pw i{font:400 13px/1.4 ' + ST + '}#pgrid .pwk{font:400 13px/1.4 ' + ST + ';letter-spacing:0;text-transform:none}#pgrid .pmt{font:400 12px/16px ' + ST + ';height:16px}#pgrid .pmt::before{top:5px}#pgrid .pb em{font:400 12px/1.4 ' + ST + ';letter-spacing:0;text-transform:none}';
  A.contacts += '.tbl td{font-size:14px}.tbl tr.f input|.tbl tr.f select{height:32px;border:1px solid #b9b9b5;font:400 13px/1.2 ' + ST + ';border-radius:0}.src{font:400 12px/1.3 ' + ST + '}';
  A.navsum += '#tableHead .th-label{font:400 12px/1.35 ' + MO + ';letter-spacing:0;text-transform:none;color:' + GR + '}#itemsBody .small-text{font:400 13px/1.4 ' + ST + '}#itemsBody .pill{font:400 13px/1.3 ' + ST + ';letter-spacing:0;text-transform:none;background:#fff;color:' + INK + ';border:1px solid ' + INK + ';border-radius:0}#itemsBody .pill .dot{display:none}#itemsBody .nm{font-size:14px}';
  A.tasks += '.lay .cap{letter-spacing:0}';
  A.graf += '.lc .mt|.lc .mt *{font-family:' + ST + ';letter-spacing:0;text-transform:none}'; S.graf = [['.lc .mt', L12], ['.lc .mt b', L12]];
  A.sdacha += '#lcol .e.soon|#lcol .e.soon *{color:' + INK + '}';
  A.hroniki += '.zrt small{white-space:nowrap}';
  A.navsum += '.tablewrap{overflow-x:auto;max-width:100%}';
  A.contacts += '.tbl td a{font-family:' + ST + ';font-size:14px}';
  S.contacts = [['.tbl td', '14px'], ['.tbl .nmt', '14px'], ['.tbl .src', '12px']]; S.plan = [['#pgrid .pw i', T13], ['#pgrid .pwk', T13], ['#pgrid .pg', L12], ['#pgrid .pmt', L12]];
  /* ---------- шаг 4: лишние цвета, длинные страницы на телефоне ---------- */
  var DC = '.tree .dc .bar{background:#c9c9c5}';
  A.orgdoc = DC; A.fin += DC + T1('#gr', '#gr>button'); S.fin = S.fin.concat([['#gr>button', '15px']]);
  A.prem += '.acch i.dot{background:' + INK + '}.acch .chip.ok{color:' + INK + ';border-color:' + INK + ';background:#fff}.intro{border-left-color:' + INK + '}';
  A.kp = '.eyebrow::after{background:' + INK + '}'; A.upd += '.hb .k::before{background:' + INK + '}';
  A.fonts = T1('.fontview', '.fontview>button');
  C.prem = (C.prem || '') + 'button.acch{grid-template-columns:16px minmax(0,1fr)}.acch>.right{grid-column:2;justify-self:start;margin-top:6px}';
  C.fin += '#kpiNote .txt{flex:0 1 auto;height:auto;min-height:0}#kpiNote{height:auto;min-height:0}';
  var MORE = { contacts: ['#tb>tr', 40], hroniki: ['#list .mtable>.mrow', 10], fonts: ['.fonts>.font', 30], tasks: ['#grid>section.t', 8] };
  function more(d, k) {
    if (!MORE[k]) return; var sel = MORE[k][0], step = MORE[k][1], P = [];
    each(d, sel, function (r) { if (P.indexOf(r.parentElement) < 0) P.push(r.parentElement); });
    P.forEach(function (p) {
      var R = [].filter.call(p.children, function (r) { return r.matches(sel) && r.style.display !== 'none' && !r.hidden; }), key = R[0]; if (p.__zgF !== key || p.__zgL !== R.length) { p.__zgF = key; p.__zgL = R.length; p.__zgN = step; }
      R.forEach(function (r, i) { r.classList.toggle('zgk-hid', i >= p.__zgN); });
      var host = p.closest('table') || p, b = p.__zgB, left = R.length - p.__zgN; if (left > 0 && (!b || !b.isConnected)) { b = p.__zgB = d.createElement('button'); b.type = 'button'; b.className = 'zgk-btn'; b.onclick = function () { p.__zgN += step; more(d, k); }; host.after(b); }
      if (b) { b.hidden = left <= 0; var t = 'Показать ещё ' + Math.min(step, left) + ' · осталось ' + left; if (left > 0 && b.textContent !== t) b.textContent = t; }
    });
  }
  Object.keys(MORE).forEach(function (k) { C[k] = (C[k] || '') + '.zgk-hid{display:none}.zgk-btn{display:block;width:100%;min-height:44px;margin:8px 0 16px;border:1px solid ' + INK + ';background:#fff;color:' + INK + ';font:400 15px/1.2 ' + ST + ';border-radius:0}.zgk-btn[hidden]{display:none}'; });
  // «Оргструктура» одна: из вкладок финансов открываем отдельный раздел
  function orgLink(d) {
    each(d, 'nav.zg-fin button[data-s=org]', function (b) { if (b.__zgO) return; b.__zgO = 1; b.addEventListener('click', function (e) { var c = document.querySelector('.home .card[data-go=orgdoc]'); if (!c || c.style.display === 'none' || !window.zgShow) return; e.stopImmediatePropagation(); e.preventDefault(); location.hash = '#orgdoc'; }, true); });
  }
  var DENSE = '.lc,#lcol,.hc,.gr,.tl,.tlh,.w>.rc,svg,canvas,.zfh,.spine,.shelf,.thumb,.zleg';
  // всё, что мельче 12 пикселей, поднимаем до 12; если строка перестала помещаться — оставляем как было
  function small(d, root) {
    var W = d.defaultView, seen = d.__zgSm = d.__zgSm || new W.WeakSet(), w = d.createTreeWalker(root || d.body, 4), n, L = [];
    while ((n = w.nextNode())) { var e = n.parentElement; if (!e || seen.has(e) || !n.data.trim() || !e.getClientRects().length) continue; seen.add(e); if (/^(SCRIPT|STYLE|OPTION)$/.test(e.tagName) || e.closest(DENSE)) continue; if (parseFloat(W.getComputedStyle(e).fontSize) < 11.9) L.push(e); }
    var box = L.map(function (e) { var c = e.closest('td,th,button,a,label,div') || e; for (var p = e, q = 0; p && q < 4; p = p.parentElement, q++) if (/hidden|clip/.test(W.getComputedStyle(p).overflowX)) { c = p; break; } return [c, c.scrollWidth - c.clientWidth, c.scrollHeight - c.clientHeight, e.style.fontSize, e.style.getPropertyPriority('font-size')]; });
    L.forEach(function (e) { e.style.setProperty('font-size', '12px', 'important'); });
    var bad = L.map(function (e, i) { var c = box[i][0]; return c.scrollWidth - c.clientWidth > Math.max(1, box[i][1] + 1) || c.scrollHeight - c.clientHeight > Math.max(3, box[i][2] + 3); });
    L.forEach(function (e, i) { if (bad[i]) { if (box[i][3]) e.style.setProperty('font-size', box[i][3], box[i][4]); else e.style.removeProperty('font-size'); } });
  }
  function sizes(d, k) { (S[k] || []).forEach(function (p) { each(d, p[0], function (e) { if (e.style.getPropertyPriority('font-size') === 'important') setI(e, 'font-size', p[1]); }); }); }
  var RD = { sdacha: '#strip>.ov .v', rp: '.pstrip>.rd .v', pult: '.kpi.bad .v', hroniki: '.kpi.bad .v', tasks: '#kp>.r b' };
  function reds(d, k) { if (RD[k]) each(d, RD[k], function (e) { setI(e, 'color', /[1-9]/.test(e.textContent) ? 'rgb(196, 10, 17)' : 'rgb(29, 29, 27)'); }); }
  function stamp(d, k) { // дата данных в шапке там, где её не было
    if (['contacts', 'navsum', 'prompts_test', 'tests'].indexOf(k) < 0) return; var b = d.querySelector('.zg-plaque'); if (!b) return; var h = b.querySelector('.zg-stamp'), m = b.querySelector('.zgk-st'), w = '';
    try { w = String(window.hubTabWhen(k) || ''); } catch (e) {} if (!/\d\d\.\d\d/.test(w)) w = ''; if (h && txt(h) || !w) { if (m) m.remove(); return; }
    var t = 'Обновлено ' + w + (/\d:\d\d/.test(w) ? ' МСК' : ''); if (!m) { m = d.createElement('p'); m.className = 'zgk-st'; m.style.cssText = 'grid-column:1;margin:8px 0 0;font:400 12px/1.4 "Aeroport Mono",ui-monospace,monospace;color:#1d1d1b'; (b.querySelector('.lead') || b.lastElementChild).after(m); } if (m.textContent !== t) m.textContent = t;
  }
  var TOP = '#zg-stack nav.zg-sub:not(.hron),#zg-stack .zg-rp-top,#zg-stack .zg-sub .subtabs';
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
  /* ---------- шаг 5: один ритм отступов (25.12.2026) ----------
     шапка → вкладки 12 (на телефоне 8), вкладки → содержимое 14, поля слева и справа 16 */
  function add(k, all, ph) { if (all) A[k] = (A[k] || '') + all; if (ph) C[k] = (C[k] || '') + ph; }
  COM += '.zg-corner>#theme.thsw{display:none}';
  add('graf', '#gsw{padding-top:0;padding-bottom:14px}#gsw-s{padding-top:0;margin-top:0}#gsw-f{margin-top:0}', '#gsw{padding-top:0}');
  add('rp', '#zg-rp-mp{margin-top:0}main#view.wrap>header.phead{margin-top:0;padding-top:12px}');
  var TREE = 'section.page{margin:0;padding:0;border:0;width:auto;max-width:calc(100vw - 32px)}section.page>.wrap{margin:0;padding:0;border:0;max-width:none;width:auto}section.page .tree{margin:0;padding:0}.tree>.br:first-child{border-top:0;padding-top:0}.tree::before{display:none}';
  add('orgdoc', TREE + 'section.page{margin-left:-16px;margin-right:-16px}'); add('fin', TREE + 'section:has(>#wh){border-top:0;padding-top:0;margin-top:0}#wh{margin-top:0}', '#wb.bars|#wl.bl{grid-auto-columns:minmax(66px,1fr)}');
  add('prod', 'section.doc{margin-left:-4px;margin-right:-4px}');
  add('pult', '#zg-stack{margin-top:0}body>div.wrap{padding:0 16px}.periodbar{margin-top:0;padding-top:0}');
  add('subs', 'section.doc{padding-top:0;margin-top:0}#lockcontent{padding-top:0;margin-top:0}#lockcontent>.tabs{margin-top:0}');
  add('upd', 'body>.w{padding-top:0;margin-top:0}.w>.top{padding-top:0;margin-top:0}');
  add('pamyatka', 'nav.toc{margin-top:0;padding-top:0}' + BT('button.foldall') + 'button.foldall{margin-top:12px}');
  add('prompts_test', '.topl{margin-top:0;padding-top:0}');
  add('prem', 'main.wrap:not(:has(#zg-stack))|main.wrap:not(:has(#zg-stack))>#view{margin:0;padding:0;max-width:none;width:auto}');
  add('tests', 'section.quizsec{border-top:0;padding-top:0;margin-top:0}section.quizsec>.wrap{border-top:0;padding-top:0;margin-top:0}');
  add('regs', '.side .zg-tabdate{margin-left:7px}', '.wrap{padding-left:16px;padding-right:16px}');
  add('contacts', '.tbl td.nm{padding-left:41px;text-indent:-32px}.tbl td.nm .av{text-indent:0}', '.tbl td.nm{padding-left:0;text-indent:0}.tbl tbody tr:not(.more){border:1px solid ' + INK + '}');
  add('lessons', '.lesson-card{border-radius:0;border:1px solid ' + INK + ';background:#fff}'); add('route', '.offcard{border:1px solid ' + INK + ';background:#fff}');
  add('kp', 'select{text-overflow:ellipsis;padding-right:34px}');
  add('hroniki', '', '.zleg>button{flex-direction:column;align-items:flex-start;height:auto;gap:3px;padding:2px 4px 2px 7px}.zleg>button span{width:auto;max-width:100%;overflow:visible;white-space:normal;line-height:1.25;align-items:flex-start}');
  add('navsum', '', '#projectSelect{width:calc(100vw - 32px);max-width:none}.project-select{width:auto;max-width:none}.top-stats-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding:0;overflow:hidden}.top-stats-row .stat{border:0;margin:0;box-shadow:none;padding:11px 14px;background:none;min-width:0}.top-stats-row .stat:nth-child(even){border-left:1px solid ' + INK + '}.top-stats-row .stat:nth-child(n+3){border-top:1px solid ' + INK + '}.top-stats-row .contract-action{grid-column:1/-1;border:0;border-top:1px solid ' + INK + ';margin:0;padding:10px 14px;box-shadow:none}.top-stats-row .stat .l{white-space:normal;overflow:visible;text-overflow:clip;font-size:13px;line-height:1.3}');
  S.navsum = (S.navsum || []).concat([['.top-stats-row .stat .l', '13px']]);
  add('rp', '', '.mpl>li.s2|.mpl>li.s2>div{min-width:0}.mpl>li.s2{grid-template-columns:minmax(0,1fr)}.mpl .cg{flex-wrap:wrap}.mpl span.tag{white-space:normal;height:auto;max-width:100%;box-sizing:border-box}');
  ['orgdoc', 'kp', 'lessons'].forEach(function (k) { add(k, '', '#zg-stack nav.zg-sub{' + ONE + '}#zg-stack nav.zg-sub>button|#zg-stack nav.zg-sub>a{flex:0 0 auto;white-space:nowrap;width:auto}'); });
  function kind(s) { return FIN.indexOf(s) >= 0 ? 'fin' : s; }
  function into(d, k) {
    if (!k || k === 'prompts' || !d || !d.body || !d.head) return; var st = d.getElementById('zg-kit');
    if (!st) {
      st = d.createElement('style'); st.id = 'zg-kit'; st.textContent = css(COM + (A[k] || '')) + '@media ' + PH + '{' + css(C[k] || '') + '}'; d.head.appendChild(st);
      var W = d.defaultView, t = 0, sm = 0, go = function () { t = 0; try { sizes(d, k); reds(d, k); stamp(d, k); if (k === 'navsum') each(d, '.tablewrap', function (e) { setI(e, 'overflow-x', W.matchMedia(PH).matches ? 'visible' : 'auto'); }); if (W.matchMedia(PH).matches) each(d, TOP, function (n) { setI(n, 'overflow-x', 'auto'); if (n.style.flexWrap === 'wrap') setI(n, 'flex-wrap', 'nowrap'); roll(n); }); if (k === 'fin') orgLink(d); if (W.matchMedia(PH).matches) { if (F[k]) F[k](d); more(d, k); } if (!sm) sm = W.setTimeout(function () { sm = 0; try { small(d); } catch (e) {} }, 500); each(d, 'iframe', function (x) { if (!x.__zgK) { x.__zgK = 1; x.addEventListener('load', function () { try { into(x.contentDocument, k); } catch (e) {} }); } try { into(x.contentDocument, k); } catch (e) {} }); } catch (e) { console.warn('kit', k, e && e.message); } }, q = function () { if (!t) t = W.setTimeout(go, 60); };
      new W.MutationObserver(q).observe(d.body, { childList: true, subtree: true }); W.addEventListener('resize', q); d.addEventListener('input', q); go();
    }
  }
  function dress(f) { try { into(f.contentDocument, kind(f.dataset.sec)); } catch (e) {} }
  function scan() { [].forEach.call(document.querySelectorAll('#fr>iframe'), dress); }
  var ts = document.createElement('style'); ts.id = 'zg-kit-top'; ts.textContent = '@media ' + PH + '{html.open:not([data-mode="home"]) body .top' + K + '{padding-left:16px!important;padding-right:16px!important;margin-left:0!important;margin-right:0!important;width:100%!important;box-sizing:border-box!important}html.open:not([data-mode="home"]) body .top[style*="margin-left: 0px"]{border-left:16px solid transparent!important}html.open:not([data-mode="home"]) body .top[style*="margin-right: 0px"]{border-right:16px solid transparent!important}}'; document.head.appendChild(ts);
  scan(); setInterval(scan, 700); document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IFRAME') scan(); }, true);
})();
