/* Поиск по всему хабу (24.12.2026). Работает в браузере по уже расшифрованным разделам (PAGES): ничего не хранит и не отправляет.
   25.12.2026: для всех паролей. Ищем только в том, что открыл этот пароль. Где часть вкладок скрыта от роли лишь на экране
   (Калькулятор, Пульт, Финансы, Оргструктура), в поиск попадает только название раздела, без текста. */
(function(){
 if(window.__zgFind)return;
 var MAX=60,idx={},pop,inp,list,side,st,sec='',res=[],sel=0,built=0,tm=0,run=0;
 function on(){try{return document.documentElement.classList.contains('open')&&secs().length>0}catch(e){return false}}
 function norm(s){return String(s).toLowerCase().replace(/ё/g,'е').replace(/[\u00a0\u202f\u2009\s]/g,' ').replace(/[\u00ad\u200b\u2060]/g,'')}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 var CY=/[А-Яа-яЁё]{3}/,ENTS={nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',laquo:'«',raquo:'»',mdash:'—',ndash:'–',hellip:'…',thinsp:' ',shy:'',times:'×',rarr:'→',middot:'·'};
 function ent(s){return s.replace(/&(#x?[0-9a-f]+|\w+);/gi,function(m,e){if(e[0]==='#'){var n=/x/i.test(e[1])?parseInt(e.slice(2),16):+e.slice(1);try{return String.fromCodePoint(n)}catch(x){return ' '}}return e in ENTS?ENTS[e]:m})}
 function unq(q){return q.slice(1,-1).replace(/\\(u\{[0-9a-f]+\}|u[0-9a-f]{4}|x[0-9a-f]{2}|[\s\S])/gi,function(m,e){var c=e[0];if((c==='u'||c==='x')&&e.length>1)return String.fromCodePoint(parseInt(e.replace(/[ux{}]/g,''),16));return c==='n'||c==='r'?'\n':c==='t'?' ':e})}
 var SKIP=/^(SCRIPT|STYLE|NOSCRIPT|SVG|BUTTON|SELECT|OPTION|HEAD)$/i,BLK=/^(DIV|P|LI|UL|OL|TR|TABLE|TBODY|THEAD|SECTION|ARTICLE|HEADER|FOOTER|MAIN|NAV|ASIDE|DETAILS|SUMMARY|BLOCKQUOTE|PRE|DL|DT|DD|FIGURE|FORM|H[1-6]|BR|HR|BODY)$/i;
 function extract(html,depth){
  var out=[],seen={},head='';
  function add(t,h){t=t.replace(/[\s\u00a0]+/g,' ').trim();if(t.length<3||!/[A-Za-zА-Яа-яЁё0-9]{2}/.test(t))return;if(t.length>1600){var p=t.match(/[\s\S]{1,1200}(?:[.;!?]\s|$)|[\s\S]{1,1200}/g)||[t];if(p.length>1){p.forEach(function(x){add(x,h)});return}}var k=norm(t);if(seen[k])return;seen[k]=1;out.push({t:t,l:k,h:h===t?'':h,hd:h===t})}
  var doc=new DOMParser().parseFromString(html,'text/html'),buf='';
  function flush(){if(buf.trim())add(buf,head);buf=''}
  (function go(n){
   if(n.nodeType===3){buf+=n.data;return}
   if(n.nodeType!==1)return;var T=n.tagName;
   if(SKIP.test(T))return;
   if(/^(H[1-6]|SUMMARY)$/.test(T)){flush();var t=n.textContent.replace(/\s+/g,' ').trim();if(t&&t.length<260){head=t;add(t,t);return}}
   var b=BLK.test(T);if(b)flush();else if(T==='TD'||T==='TH')buf+=' · ';
   var c=T==='TEMPLATE'?n.content.firstChild:n.firstChild;for(;c;c=c.nextSibling)go(c);
   if(b)flush();
  })(doc.body||doc.documentElement);flush();
  doc.querySelectorAll('script:not([src])').forEach(function(s){
   var x=s.textContent,m,R=/"(?:[^"\\\n]|\\[\s\S])*"|'(?:[^'\\\n]|\\[\s\S])*'|`(?:[^`\\]|\\[\s\S])*`/g;
   while((m=R.exec(x))){
    var q=m[0];if(q.length<14||(!CY.test(q)&&!/\\u04/.test(q)))continue;
    var after=x.slice(R.lastIndex,R.lastIndex+3);if(/^\s*:/.test(after)&&q.length<30&&s.type==='application/json')continue;
    var v=unq(q);if(!CY.test(v))continue;
    if(depth<2&&v.length>3000&&/<(html|body|script)\b/i.test(v)){extract(v,depth+1).forEach(function(u){if(!seen[u.l]){seen[u.l]=1;out.push(u)}});continue}
    if(/\$\{|=>|function\s*\(|\bvar\s|\breturn\b/.test(v))continue;
    if(/<[a-z\/]/i.test(v))v=ent(v.replace(/<(script|style)[\s\S]*?<\/\1>/gi,' ').replace(/<\/?(p|div|li|ul|ol|tr|table|h\d|br|section|details|summary|dt|dd)\b[^>]*>/gi,'\n').replace(/<\/t[dh]>/gi,' · ').replace(/<[^>]*>/g,''));
    v.split('\n').forEach(function(l){l=l.trim();if(l.length>=12&&CY.test(l)&&!/[{}<>]|["'=]\s*[a-z-]+=/.test(l))add(l,'')});
   }
  });
  return out;
 }
 function secs(){
  var o=[];try{Object.keys(PAGES).forEach(function(k){
   if(k==='prompts'&&PAGES.prompts_test)return; if(k==='week'||k==='hro2'||!PAGES[k])return; if(window.__zgFinTabs&&FIN.indexOf(k)>=0&&k!=='lic')return; if(k==='subs'&&!window.__zgSubsOK)return;
   try{if(!/^(regs|prompts|names)$/.test(k)&&typeof LVLSEC!=='undefined'&&LVLSEC[k]&&MAXLVL&&MAXLVL.indexOf(LVLSEC[k])<0)return}catch(e){}
   o.push(k)})}catch(e){}return o}
 var FIN=['fin','fot','kassa','taxi','lic','org','paycal'];
 function part(k){try{if(k==='kp')return !!window.__zgKpTabs;if(k==='pult')return !!window.__zgPultTabs;if(k==='lic')return !!window.__zgFinTabs;if(k==='orgdoc')return !!MAXLVL&&[7,8,9].some(function(n){return MAXLVL.indexOf(n)<0})}catch(e){return true}return false}
 function name(k){try{return k==='prompts_test'?'Реестр промптов':(TITLES[k]||k)}catch(e){return k}}
 function when(k){try{return zgStampWhen(k)||''}catch(e){return ''}}
 function build(done){
  var q=secs().filter(function(k){return !idx[k]||idx[k].p!==PAGES[k]}),my=++built,all=q.length;
  (function next(){if(my!==built)return;var k=q.shift();if(!k){st.textContent='';done();return}
   st.textContent='Читаю разделы: '+(all-q.length)+' из '+all;
   setTimeout(function(){var u=[];try{if(!part(k))u=extract(PAGES[k],0)}catch(e){}idx[k]={p:PAGES[k],u:u};done(1);next()},15)})();
 }
 function stem(w){return w.length>7?w.slice(0,-3):w.length>5?w.slice(0,-2):w.length>4?w.slice(0,-1):w}
 function find(q){
  var ph=norm(q).trim(),P=ph.split(/[\s,;]+/).filter(Boolean),Z=P.filter(function(w){return !/^(и|в|во|на|по|от|с|со|о|об|к|ко|из|у|за|для|до|при|не|или|как|что|где)$/.test(w)}),W=(Z.length?Z:P).map(function(w){return /^[а-я]+$/.test(w)?stem(w):w}),out=[];
  if(ph.length<2)return{w:[],r:[]};
  secs().forEach(function(k){var I=idx[k];if(!I)return;var ti=norm(name(k));
   if(W.every(function(w){return at(ti,w)>=0}))out.push({k:k,u:{t:name(k),l:ti,h:'',top:1},s:500});
   I.u.forEach(function(u){if(u.l===ti)return;var s=0,hl=u.h?norm(u.h):'';
    for(var i=0;i<W.length;i++){var a=at(u.l,W[i]);if(a<0){if(hl&&i>0&&at(hl,W[i])>=0){s+=1;continue}return}s+=10}
    if(W.length>1&&u.l.indexOf(ph)>=0)s+=40;if(u.hd)s+=60;s+=Math.max(0,8-u.l.length/150);out.push({k:k,u:u,s:s})})});
  out.sort(function(a,b){return b.s-a.s});return{w:W,r:out}}
 function at(l,w){var i=-1;while((i=l.indexOf(w,i+1))>=0){if(i===0||!/[a-zа-я0-9]/.test(l[i-1]))return i}return -1}
 function mark(t,W){
  var l=norm(t),R=[];if(l.length!==t.length)return esc(t);
  W.forEach(function(w){var i=-1;while((i=l.indexOf(w,i+1))>=0){if(i&&/[a-zа-я0-9]/.test(l[i-1]))continue;var e=i+w.length;while(e<l.length&&/[a-zа-я0-9]/.test(l[e]))e++;R.push([i,e])}});
  R.sort(function(a,b){return a[0]-b[0]});var o='',p=0;R.forEach(function(r){if(r[0]<p)return;o+=esc(t.slice(p,r[0]))+'<mark>'+esc(t.slice(r[0],r[1]))+'</mark>';p=r[1]});return o+esc(t.slice(p))}
 function snip(t,W){if(t.length<=210)return t;var l=norm(t),i=Math.max(0,Math.min.apply(0,W.map(function(w){var a=at(l,w);return a<0?1e9:a})));if(i>1e8)i=0;var a=Math.max(0,i-70);if(a)a=t.indexOf(' ',a)+1||a;return(a?'…':'')+t.slice(a,a+200).trim()+(a+200<t.length?'…':'')}
 function css(){return '#zgFind{position:fixed;inset:0;z-index:10050;background:rgba(29,29,27,.45);display:flex;justify-content:center;align-items:flex-start;padding:64px 24px 24px;font:400 16px/1.35 Stratos,-apple-system,sans-serif;color:#1d1d1b}#zgFind[hidden]{display:none}#zgFind *{box-sizing:border-box}'+
 '#zgFind .bx{width:min(1080px,100%);max-height:calc(100vh - 100px);background:#fff;display:flex;flex-direction:column}#zgFind .q{display:flex;align-items:center;border-bottom:2px solid #1d1d1b}#zgFind input{flex:1;min-width:0;height:64px;border:0;outline:0;padding:0 20px;font:400 22px/1 Stratos,sans-serif;background:none;color:inherit;border-radius:0}#zgFind .x{width:64px;height:64px;border:0;background:none;font-size:26px;cursor:pointer;color:inherit}'+
 '#zgFind .b{display:grid;grid-template-columns:270px 1fr;min-height:0;flex:1;overflow:hidden}#zgFind .cl{display:flex;flex-direction:column;min-height:0;min-width:0}#zgFind .cl:first-child{border-right:1px solid #d9d9d6}#zgFind .hd{flex:none;padding:11px 20px 9px;font-size:14px;line-height:1.3;color:#6b6b67;border-bottom:1px solid #d9d9d6}#zgFind.no .hd{display:none}#zgFind.no .cl:first-child{display:none}#zgFind.no .b{grid-template-columns:1fr}#zgFind .sd{overflow:auto;padding:0 0 8px;min-height:0}#zgFind .ls{min-height:0}#zgFind .sd button{display:flex;justify-content:space-between;gap:12px;width:100%;border:0;background:none;padding:9px 20px;font:inherit;font-size:15px;text-align:left;cursor:pointer;color:inherit}#zgFind .sd button i,#zgFind .d{font:400 12.5px/1.5 "Aeroport Mono",monospace;font-style:normal}#zgFind .sd button.on{background:#1d1d1b;color:#fff}'+
 '#zgFind .ls{overflow:auto}#zgFind .r{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #d9d9d6;background:none;padding:13px 20px;cursor:pointer;font:inherit;color:inherit}#zgFind .r.on{background:#f3f3f1;box-shadow:inset 6px 0 0 #b7cd00}#zgFind .r .d{display:flex;justify-content:space-between;gap:16px;color:#6b6b67;margin-bottom:3px}#zgFind .r .t{font-size:16px;overflow-wrap:anywhere}#zgFind .r .h{color:#6b6b67;font-size:14px}#zgFind mark{background:#dbe68a;color:inherit}#zgFind .em{padding:28px 20px;color:#6b6b67}#zgFind .st{padding:8px 20px;border-top:1px solid #d9d9d6;color:#6b6b67;font-size:14px}#zgFind .st:empty{display:none}'+
 'html .top #zgFindBtn{appearance:none;order:5;flex:0 1 auto;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:14px;height:34px;min-width:0;padding:0 12px;margin:0 8px 0 auto;border:1px solid var(--on,#1d1d1b);border-radius:0;background:transparent;color:var(--on,#1d1d1b);font:400 15px/1 Stratos,-apple-system,sans-serif;cursor:pointer;white-space:nowrap;align-self:center}html .top #zgFindBtn span{display:flex;align-items:center;gap:8px}html .top #zgFindBtn i{font:400 12px/1 "Aeroport Mono",monospace;font-style:normal;opacity:.6}html .top #zgHeadR{position:relative}html .top #zgHeadR>#zgFindBtn:not(#zg-x){margin:0!important}html .top #zgHeadR>#zgFindBtn.ab{position:absolute;right:calc(100% + 8px);top:0;height:100%}html .top #zgFindBtn:hover{background:var(--on,#1d1d1b);color:var(--ground,#fff)}html .top #zgFindBtn[hidden]{display:none}html .top #zgFindBtn.nk i{display:none}html .top #zgFindBtn u{text-decoration:none}html .top #zgFindBtn.ic{flex:0 0 34px!important;width:34px;margin-left:8px!important;padding:0;justify-content:center}html .top #zgFindBtn.ic :is(u,i){display:none}html .top #zgFindBtn:hover{background:var(--on,#1d1d1b);color:var(--ground,#fff)}html .top #zgFindBtn[hidden]{display:none}@media(max-width:1180px){html .top #zgFindBtn i{display:none}}#zgFind :focus-visible{outline:2px solid #b7cd00;outline-offset:-2px}#zgFind input:focus-visible{outline:0}'+
 '#zgFindT{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:10051;background:#1d1d1b;color:#fff;font:14px/1.35 Stratos,sans-serif;padding:11px 16px;max-width:90vw}#zgFindT[hidden]{display:none}'+
 '@media(max-width:760px){html.open .top #zgFindBtn.ic:not([hidden]):not(#zg-x):not(#zg-y):not(#zg-z){display:inline-flex!important;order:4;flex:0 0 44px!important;width:44px!important;height:44px;margin:0!important}html.open .top #zgFindBtn.ic svg{width:17px;height:17px}html.open .top:has(#zgFindBtn.ic:not([hidden])) :is(#zgThBtn,#zgPfBtn){order:3!important}html.open .top:has(#zgFindBtn.ic:not([hidden])) #menubtn{order:5}}'+
'@media(max-width:480px){html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo{flex:0 0 auto!important;width:86px;overflow:hidden}html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo img{max-width:none!important}}'+
'@media(max-width:355px){html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo{width:50px}html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo img{height:24px!important}}'+
'@media(min-width:370px) and (max-width:480px){html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo{width:94px}html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo img{height:44px!important}}'+
'@media(min-width:405px) and (max-width:480px){html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo{width:98px}html.open .top:has(#zgFindBtn.ic:not([hidden])) .logo img{height:46px!important}}'+
/* переключатель темы на телефоне: каждая половина шириной с соседнюю кнопку */
'@media(max-width:760px){html.open .top #zgThBtn.inbar.mob:not(#zg-x){flex:0 0 88px!important;width:88px!important;min-width:0!important}html.open .top #zgThBtn.inbar.mob:not(#zg-x)>button{flex:1 1 0!important;width:auto!important;min-width:0!important;padding:0!important}}'+
'@media(max-width:385px){html.open .top #zgThBtn.inbar.mob:not(#zg-x){flex-basis:80px!important;width:80px!important}html.open .top #zgPfBtn.inbar.mob:not(#zg-x){width:50px!important;padding:0!important}html.open .top #zgFindBtn.ic:not([hidden]):not(#zg-x):not(#zg-y):not(#zg-z),html.open .top #menubtn:not(#zg-x){flex:0 0 40px!important;width:40px!important;min-width:0!important}}'+
'@media(max-width:355px){html.open .top{gap:6px!important}html.open .top #zgThBtn.inbar.mob:not(#zg-x){flex-basis:68px!important;width:68px!important}html.open .top #zgPfBtn.inbar.mob:not(#zg-x){width:46px!important;font-size:13px!important}html.open .top #zgFindBtn.ic:not([hidden]):not(#zg-x):not(#zg-y):not(#zg-z),html.open .top #menubtn:not(#zg-x){flex-basis:34px!important;width:34px!important}}'+
'@media(max-width:760px){#zgFind{padding:0}#zgFind .bx{max-height:none;height:100%}#zgFind .b{display:flex;flex-direction:column}#zgFind .cl:first-child{flex:none;border-right:0}#zgFind .cl:last-child{flex:1}#zgFind .cl:first-child .hd{padding-bottom:4px;border-bottom:0}#zgFind .sd{display:flex;overflow-x:auto;overflow-y:hidden;border-bottom:1px solid #d9d9d6;padding:0}#zgFind .sd button{width:auto;white-space:nowrap;padding:12px 14px}#zgFind .ls{flex:1}#zgFind input{font-size:18px;height:56px}}@media print{#zgFind,#zgFindBtn{display:none!important}}'}
 function ui(){
  var s=document.createElement('style');s.textContent=css();document.head.appendChild(s);
  pop=document.createElement('div');pop.id='zgFind';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','true');pop.setAttribute('aria-label','Поиск по хабу');
  pop.innerHTML='<div class="bx"><div class="q"><input type="text" placeholder="Найти в хабе" aria-label="Найти в хабе" autocomplete="off" spellcheck="false"><button type="button" class="x" aria-label="Закрыть">×</button></div><div class="b"><div class="cl"><div class="hd">Где найдено</div><div class="sd"></div></div><div class="cl"><div class="hd" id="zgFindN">Что найдено</div><div class="ls"></div></div></div><div class="st" role="status"></div></div>';
  document.body.appendChild(pop);inp=pop.querySelector('input');list=pop.querySelector('.ls');side=pop.querySelector('.sd');st=pop.querySelector('.st');
  pop.addEventListener('mousedown',function(e){if(e.target===pop)close()});pop.querySelector('.x').onclick=close;
  inp.oninput=function(){clearTimeout(tm);tm=setTimeout(function(){sec='';sel=0;paint()},110)};
  pop.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var n=list.querySelectorAll('.r').length;if(n){sel=(sel+(e.key==='ArrowDown'?1:n-1))%n;hi(1)}}else if(e.key==='Enter'&&e.target===inp){e.preventDefault();if(res[sel])go(res[sel])}});
  side.onclick=function(e){var b=e.target.closest('button');if(b){sec=b.dataset.k;sel=0;paint();inp.focus()}};
  list.onclick=function(e){var b=e.target.closest('.r');if(b)go(res[+b.dataset.i])};
 }
 function hi(sc){list.querySelectorAll('.r').forEach(function(r,i){r.classList.toggle('on',i===sel);if(i===sel&&sc)r.scrollIntoView({block:'nearest'})})}
 function paint(soft){
  var q=inp.value,F=find(q),C={},n=0;F.r.forEach(function(r){C[r.k]=(C[r.k]||0)+1;n++});paint.w=F.w;
  pop.classList.toggle('no',norm(q).trim().length<2||!n);
  if(norm(q).trim().length<2){side.innerHTML='';res=[];list.innerHTML='<div class="em">Введите слово: имя, проект, пункт регламента, название программы. Ищу по всем разделам, которые вам открыты, кроме недельной рассылки.</div>';return}
  if(sec&&!C[sec])sec='';
  side.innerHTML='<button type="button" data-k="" class="'+(sec?'':'on')+'"><span>Все разделы</span><i>'+n+'</i></button>'+Object.keys(C).sort(function(a,b){return C[b]-C[a]}).map(function(k){return'<button type="button" data-k="'+esc(k)+'" class="'+(sec===k?'on':'')+'"><span>'+esc(name(k))+'</span><i>'+C[k]+'</i></button>'}).join('');
  var L=F.r.filter(function(r){return !sec||r.k===sec});
  if(!sec){var per={},a=[],b=[];L.forEach(function(r){per[r.k]=(per[r.k]||0)+1;(per[r.k]<=6?a:b).push(r)});L=a.concat(b)}
  res=L.slice(0,MAX);if(sel>=res.length)sel=0;
  document.getElementById('zgFindN').textContent='Что найдено · '+L.length+'. Нажмите на строку, чтобы открыть';
  list.innerHTML=res.length?res.map(function(r,i){var w=when(r.k);return'<button type="button" class="r" data-i="'+i+'"><span class="d"><span>'+(r.u.top?'Раздел целиком':esc(name(r.k)))+'</span><span>'+esc(w)+'</span></span>'+(r.u.h?'<span class="h">'+mark(r.u.h,F.w)+'</span><br>':'')+'<span class="t">'+(r.u.top?mark(name(r.k),F.w)+' →':mark(snip(r.u.t,F.w),F.w))+'</span></button>'}).join('')+(L.length>MAX?'<div class="em">Показано '+MAX+' из '+L.length+'. Уточните запрос или выберите раздел слева.</div>':''):'<div class="em">'+(st.textContent?'Ищу…':'Ничего не нашёл. Попробуйте одно слово или его начало.')+'</div>';
  hi();
 }
 function open(){if(!on())return;if(!pop)ui();pop.hidden=false;inp.focus();inp.select();paint();build(function(){paint(1)})}
 function close(){if(!pop||pop.hidden)return;pop.hidden=true;built++;var b=document.getElementById('zgFindBtn');if(b)b.focus()}
 function toast(t){var z=document.getElementById('zgFindT');if(!z){z=document.createElement('div');z.id='zgFindT';z.setAttribute('role','status');document.body.appendChild(z)}z.textContent=t;z.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){z.hidden=true},5000)}
 function txt(n){if(n.nodeType===3)return n.data;if(n.nodeType!==1||SKIP.test(n.tagName)&&n.tagName!=='BUTTON')return'';if(n.tagName==='IFRAME'){try{return txt(n.contentDocument.body)}catch(e){return''}}var o='';for(var c=n.firstChild;c;c=c.nextSibling)o+=txt(c);return o}
 var sq=function(s){return norm(s).replace(/[^a-zа-я0-9]+/g,'')};
 function hunt(root,key){
  var hits=[];(function go(n){
   if(hits.length>12)return;var kids=n.tagName==='IFRAME'?(function(){try{return[n.contentDocument.body]}catch(e){return[]}})():[].slice.call(n.children),any=false;
   kids.forEach(function(c){if(!c||(SKIP.test(c.tagName)&&c.tagName!=='BUTTON'))return;if(sq(txt(c)).indexOf(key)>=0){any=true;go(c)}});
   if(!any&&n!==root&&n.tagName!=='BODY')hits.push(n)})(root);
  return hits.sort(function(a,b){return vis(b)-vis(a)})[0]||null}
 function vis(e){return e.getClientRects().length?1:0}
 function reveal(e){
  for(var n=e;n&&n.nodeType===1;n=n.parentElement){
   if(n.tagName==='DETAILS')n.open=true;
   var cs=n.ownerDocument.defaultView.getComputedStyle(n);
   if(cs.display==='none'){var vals=[n.id].concat([].map.call(n.attributes,function(a){return/^data-/.test(a.name)?a.value:''})).filter(function(v){return v&&v.length<60}),B=n.ownerDocument.querySelectorAll('button,a,[role=tab]');
    out:for(var i=0;i<B.length;i++)for(var j=0;j<B[i].attributes.length;j++){var a=B[i].attributes[j];if(/^(data-|aria-controls|href)/.test(a.name)&&a.value&&(vals.indexOf(a.value.replace(/^#/,''))>=0||(n.id&&n.id.replace(/^[a-z]+[-_]?/i,'')===a.value))){if(!B[i].contains(e)&&!/^https?:/.test(a.value))B[i].click();break out}}}}
 }
 function go(r){
  close();var k=r.k,my=++run,h=k==='prompts_test'?'prompts':k,cur=(location.hash||'').slice(1);
  if(cur!==h)location.hash='#'+h;setTimeout(function(){try{if(my===run&&(!frames[k]||frames[k].hidden))show(k)}catch(e){}},500);
  if(r.u.top){scrollTo(0,0);return}
  var l=r.u.l,w=paint.w||[],p=w.length?Math.max(0,at(l,w[0])):0,key=sq(l.slice(Math.max(0,p-12),p+60)).slice(0,44),n=0;
  if(key.length<8)key=sq(l).slice(0,44);
  (function step(){
   if(my!==run)return;n++;var f=null,e=null;try{f=frames[k]}catch(x){}
   if(f&&!f.hidden&&f.contentDocument&&f.contentDocument.body&&f.contentDocument.readyState!=='loading'){try{e=hunt(f.contentDocument.body,key)}catch(x){}
    if(e){if(!vis(e))reveal(e);setTimeout(function(){if(my!==run)return;if(!e.isConnected||!vis(e)){if(n<14)setTimeout(step,300);else toast('Раздел открыт, но строка спрятана внутри свёрнутого блока. Найдите её поиском раздела.');return}
      e.scrollIntoView({block:'center'});var o=e.style.boxShadow,b=e.style.background;e.style.boxShadow='0 0 0 4px #b7cd00';e.style.background='#eef3c4';setTimeout(function(){e.scrollIntoView({block:'center'})},700);setTimeout(function(){e.style.boxShadow=o;e.style.background=b},4000)},250);return}}
   if(n<22)setTimeout(step,300);else toast('Раздел открыт. Точное место не нашёл: оно может быть на другой вкладке раздела.');
  })();
 }
 function key(e){if((e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&(e.code==='KeyK')&&on()){e.preventDefault();if(pop&&!pop.hidden)close();else open()}}
 document.addEventListener('keydown',key);
 function tick(){
  var b=document.getElementById('zgFindBtn'),o=on();
  if(!b){if(!o)return;b=document.createElement('button');b.type='button';b.id='zgFindBtn';var mac=/Mac/.test(navigator.platform);b.innerHTML='<span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="6.5" cy="6.5" r="5"/><path d="M10.2 10.2 15 15"/></svg><u>Поиск</u></span><i aria-hidden="true">'+(mac?'⌘K':'Ctrl K')+'</i>';b.title='Поиск по всему хабу · '+(mac?'⌘K':'Ctrl+K');b.onclick=open;if(!pop)ui()}
  var tp=document.querySelector('.top'),hr=document.getElementById('zgHeadR'),mb=document.getElementById('menubtn'),ex=document.getElementById('exitbtn');if(!tp)return;
  if(hr&&hr.parentNode===tp){if(b.parentNode!==hr)hr.insertBefore(b,hr.firstChild);if(o){b.hidden=false;fit(b,hr,tp)}}
  else{var nx=mb&&mb.parentNode===tp?mb:ex&&ex.parentNode===tp?ex:null;if(b.parentNode!==tp)tp.insertBefore(b,nx);b.className='ic';b.style.width=''}
  b.setAttribute('aria-label','Поиск по хабу');b.hidden=!o;if(!o){close();idx={}}
  document.querySelectorAll('#fr>iframe').forEach(function(f){try{var d=f.contentDocument;if(d&&!d.__zgK){d.__zgK=1;d.addEventListener('keydown',key)}}catch(e){}});
 }
 /* свободное место в строке слева от переключателя темы; поле висит поверх шапки и ничего в ней не сдвигает */
 function fit(b,hr,tp){
  b.className='ab';b.style.width='';
  var h=hr.getBoundingClientRect();if(!h.width)return;var L=tp.getBoundingClientRect().left;
  tp.querySelectorAll('button,a,select,input,i,span,img').forEach(function(e){if(hr.contains(e))return;var q=e.getBoundingClientRect();if(q.width&&q.right>L&&q.left<h.left&&q.bottom>h.top+2&&q.top<h.bottom-2&&getComputedStyle(e).visibility!=='hidden')L=q.right});
  var g=h.left-L-24,w=g>=96?Math.min(g,document.documentElement.dataset.mode==='home'?320:150):g>=34?34:0;
  b.className=(w?'ab':'')+(w>=96?w<140?' nk':'':' ic');b.style.width=w?w+'px':'';
 }
 addEventListener('resize',function(){setTimeout(tick,60)});
 setInterval(tick,1000);
 window.__zgFind={open:open,extract:extract};
})();
