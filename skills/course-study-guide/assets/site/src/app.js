var LABS={},FIG={},UID=0,C=JSON.parse(document.getElementById('data').textContent),T=C.topics,app=document.getElementById('app'),sel=document.getElementById('sel');
/* interface language: "lang" in course.json */
var UI=C.lang==='en'?{fig:'plot',graph:'graph',arr:'array',variant:'Variant',back:'Back',next:'Next ▶',auto:'Auto',pause:'Pause',restart:'Restart',step:'Step ',of:' of ',days:'Days until the exam: ',pri:'priority',topic:'Topic ',toc:'Contents',lab:'Interactive: try it yourself',task:'Problem ',lvl:['','basic','exam level','harder'],all:'All topics',dec:'.'}
 :{fig:'графік',graph:'граф',arr:'масив',variant:'Варіант',back:'Назад',next:'Далі ▶',auto:'Авто',pause:'Пауза',restart:'Спочатку',step:'Крок ',of:' з ',days:'Днів до екзамену: ',pri:'пріоритет',topic:'Тема ',toc:'Зміст',lab:'Інтерактив: спробуй сам',task:'Задача ',lvl:['','базова','екзаменаційна','складніша'],all:'Усі теми',dec:','};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* expression in x without eval: 'x^2*sin(pi*x)' -> function */
function expr(src){
  var s=String(src).replace(/\s+/g,'').match(/\d+\.?\d*|[a-z]+|./gi)||[],i=0,F={ln:Math.log};
  'sin cos tan asin acos atan sinh cosh exp sqrt abs'.split(' ').forEach(function(k){F[k]=Math[k]});
  function sum(){var a=mul();while(s[i]==='+'||s[i]==='-')a=op(s[i++],a,mul());return a}
  function mul(){var a=un();while(s[i]==='*'||s[i]==='/')a=op(s[i++],a,un());return a}
  function un(){if(s[i]==='-'){i++;var a=un();return function(x){return -a(x)}}return pw()}
  function pw(){var a=at();if(s[i]==='^'){i++;return op('^',a,un())}return a}
  function at(){var t=s[i++];
    if(t==='('){var a=sum();if(s[i++]!==')')throw Error('bracket: '+src);return a}
    if(/^\d/.test(t))return function(){return +t};if(t==='x')return function(x){return x};if(t==='pi')return function(){return Math.PI};if(t==='e')return function(){return Math.E};
    if(F[t]&&s[i]==='('){var b=at();return function(x){return F[t](b(x))}}throw Error('expression: '+src)}
  function op(o,a,b){return function(x){var p=a(x),q=b(x);return o==='+'?p+q:o==='-'?p-q:o==='*'?p*q:o==='/'?p/q:Math.pow(p,q)}}
  var r=sum();if(i<s.length)throw Error('unexpected "'+s[i]+'": '+src);return r}
function arrow(id){return '<defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>'}
function svg(w,h,b,t){return '<svg class="g" viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="'+esc(t)+'">'+b+'</svg>'}
FIG.plot=function(o){
  var w=o.w||320,h=o.h||230,x=o.x.slice(),y=o.y.slice(),id='u'+(++UID),n=240;
  if(o.eq)h=Math.round(w*(y[1]-y[0])/(x[1]-x[0]));
  var X=function(v){return +((v-x[0])/(x[1]-x[0])*w).toFixed(2)},Y=function(v){return +(h-(v-y[0])/(y[1]-y[0])*h).toFixed(2)};
  var st=function(d){var p=Math.pow(10,Math.floor(Math.log10(d/5))),k=d/5/p;return p*(k>5?10:k>2?5:k>1?2:1)},s=arrow(id+'a')+'<clipPath id="'+id+'"><rect width="'+w+'" height="'+h+'"/></clipPath>',v,d;
  var ay=Math.min(Math.max(Y(0),0),h),ax=Math.min(Math.max(X(0),0),w),fmt=function(v){return String(+v.toFixed(6)).replace('.',UI.dec).replace('-','−')};
  for(d=st(x[1]-x[0]),v=Math.ceil(x[0]/d)*d;v<=x[1];v+=d){s+='<line class="gr" x1="'+X(v)+'" x2="'+X(v)+'" y1="0" y2="'+h+'"/>';if(Math.abs(v)>1e-9&&X(v)>12&&X(v)<w-16)s+='<text class="tk" x="'+X(v)+'" y="'+(ay>h-20?ay-10:ay+11)+'">'+fmt(v)+'</text>'}
  for(d=st(y[1]-y[0]),v=Math.ceil(y[0]/d)*d;v<=y[1];v+=d){s+='<line class="gr" y1="'+Y(v)+'" y2="'+Y(v)+'" x1="0" x2="'+w+'"/>';if(Math.abs(v)>1e-9&&Y(v)>10&&Y(v)<h-10)s+='<text class="tk" x="'+(ax<24?ax+15:ax-14)+'" y="'+Y(v)+'">'+fmt(v)+'</text>'}
  s+='<line class="ax" x1="0" x2="'+w+'" y1="'+Y(0)+'" y2="'+Y(0)+'"/><line class="ax" y1="0" y2="'+h+'" x1="'+X(0)+'" x2="'+X(0)+'"/><g clip-path="url(#'+id+')">';
  (o.area||[]).forEach(function(r){var f=expr(r.f),g=expr(r.g||'0'),a=[],b=[],k,t;for(k=0;k<=80;k++){t=r.a+(r.b-r.a)*k/80;a.push(X(t)+' '+Y(f(t)));b.unshift(X(t)+' '+Y(g(t)))}s+='<path class="ar" d="M'+a.concat(b).join('L')+'Z"/>'});
  (o.f||[]).forEach(function(q,j){if(typeof q==='string')q={e:q};var f=expr(q.e),a=q.a===undefined?x[0]:q.a,b=q.b===undefined?x[1]:q.b,p='',pen=0,last,k,t,u;
    for(k=0;k<=n;k++){t=a+(b-a)*k/n;u=f(t);if(!isFinite(u)||(pen&&Math.abs(u-last)>(y[1]-y[0])&&u*last<0))pen=0;if(isFinite(u)){u=Math.max(y[0]-3*(y[1]-y[0]),Math.min(y[1]+3*(y[1]-y[0]),u));p+=(pen?'L':'M')+X(t)+' '+Y(u);pen=1;last=u}}
    s+='<path class="f k'+(q.c||j%4+1)+'" d="'+p+'"/>'});
  (o.l||[]).forEach(function(q){s+='<line class="ds" x1="'+X(q[0])+'" y1="'+Y(q[1])+'" x2="'+X(q[2])+'" y2="'+Y(q[3])+'"/>'});s+='</g>';
  (o.v||[]).forEach(function(q,j){var a=X(q[0]),b=Y(q[1]),c=X(q[2]),e=Y(q[3]),L=Math.hypot(c-a,e-b)||1;s+='<line class="f k'+(j%4+1)+'" x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+e+'" marker-end="url(#'+id+'a)"/><text class="lb" x="'+((a+c)/2-(e-b)/L*13)+'" y="'+((b+e)/2+(c-a)/L*13)+'">'+esc(q[4]||'')+'</text>'});
  (o.p||[]).forEach(function(q){s+='<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="4.5" fill="'+(q[3]?'#fff':'#0b0d12')+'" stroke="#0b0d12" stroke-width="2"/><text class="lb" x="'+(X(q[0])>w-26?X(q[0])-13:X(q[0])+13)+'" y="'+(Y(q[1])<20?Y(q[1])+14:Y(q[1])-13)+'">'+esc(q[2]||'')+'</text>'});
  return svg(w,h,s,o.t||UI.fig)};
function states(m){var r={};Object.keys(m||{}).forEach(function(k){String(m[k]).split(' ').forEach(function(v){r[v]=k})});return r}
FIG.graph=function(o){
  var w=o.w||320,h=o.h||200,id='u'+(++UID),N=states(o.node),E=states(o.edge),s=arrow(id),R=o.r||18;
  String(o.e||'').split(' ').filter(Boolean).forEach(function(q){var m=q.match(/^(.+?)([->])([^:]+)(?::(.+))?$/),a=m&&o.n[m[1]],b=m&&o.n[m[3]];if(!a||!b)throw Error('edge '+q);
    var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,back=m[2]==='>'&&(' '+o.e+' ').match(new RegExp(' '+m[3]+'>'+m[1]+'[ :]')),c=back?22:0,mx=(a[0]+b[0])/2-uy*c,my=(a[1]+b[1])/2+ux*c;
    s+='<path class="e '+(E[m[1]+m[2]+m[3]]||'')+'" d="M'+(a[0]+ux*R)+' '+(a[1]+uy*R)+'Q'+mx+' '+my+' '+(b[0]-ux*(R+1))+' '+(b[1]-uy*(R+1))+'"'+(m[2]==='>'?' marker-end="url(#'+id+')"':'')+'/>';
    if(m[4])s+='<text class="lb" style="fill:var(--ink)" x="'+(back?mx:mx-uy*11)+'" y="'+(back?my:my+ux*11)+'">'+esc(m[4])+'</text>'});
  Object.keys(o.n).forEach(function(k){var p=o.n[k],c=N[k]||'';s+='<circle class="n '+c+'" cx="'+p[0]+'" cy="'+p[1]+'" r="'+R+'"/><text class="'+(c==='cur'||c==='done'?'wt':'')+'" x="'+p[0]+'" y="'+p[1]+'">'+esc((o.names||{})[k]||k)+'</text>';if(o.lab&&o.lab[k]!==undefined)s+='<text class="lb" x="'+p[0]+'" y="'+(p[1]<R+20?p[1]+R+12:p[1]-R-11)+'">'+esc(o.lab[k])+'</text>'});
  return svg(w,h,s,o.t||UI.graph)};
FIG.arr=function(o){var c=o.cw||40,w=Math.max(1,o.a.length)*c+8,s='',has=function(l,i){return (l||[]).indexOf(i)>=0};
  o.a.forEach(function(v,i){var k=has(o.cur,i)?'cur':has(o.done,i)?'done':has(o.front,i)?'front':'';s+='<rect class="n '+k+'" x="'+(4+i*c)+'" y="4" width="'+c+'" height="38"/><text class="'+(k==='cur'||k==='done'?'wt':'')+'" x="'+(4+i*c+c/2)+'" y="23">'+esc(v)+'</text><text class="tk" x="'+(4+i*c+c/2)+'" y="54">'+i+'</text>';if(o.lab&&o.lab[i]!==undefined)s+='<text class="lb" x="'+(4+i*c+c/2)+'" y="72">'+esc(o.lab[i])+'</text>'});
  return svg(w,o.lab?84:64,s,o.t||UI.arr)};
function choose(el,opts,fn){var k=Object.keys(opts);el.innerHTML='<select aria-label="'+UI.variant+'">'+k.map(function(x){return '<option>'+esc(x)+'</option>'}).join('')+'</select><div></div>';var s=el.firstChild,go=function(){var h=document.createElement('div');el.lastChild.replaceWith(h);fn(h,opts[s.value])};s.onchange=go;go()}
function Stepper(host,fr,draw){
  host.innerHTML='<div class="stage"></div><div class="msg" aria-live="polite"></div><div class="ctl"><button type="button" aria-label="'+UI.back+'">◀</button><button type="button" class="pri">'+UI.next+'</button><button type="button">'+UI.auto+'</button><button type="button">'+UI.restart+'</button><span></span></div>';
  var b=host.querySelectorAll('button'),i=0,tm=null;
  function show(){host.children[0].innerHTML=draw?draw(fr[i]):fr[i].html||'';host.children[1].innerHTML=fr[i].msg||'';host.querySelector('.ctl span').textContent=UI.step+(i+1)+UI.of+fr.length;b[0].disabled=!i;b[1].disabled=i===fr.length-1}
  function stop(){clearInterval(tm);tm=null;b[2].textContent=UI.auto}
  b[0].onclick=function(){stop();if(i)i--;show()};b[1].onclick=function(){stop();if(i<fr.length-1)i++;show()};b[3].onclick=function(){stop();i=0;show()};
  b[2].onclick=function(){if(tm)return stop();if(i===fr.length-1)i=0;show();b[2].textContent=UI.pause;tm=setInterval(function(){if(!host.isConnected||i>=fr.length-1)return stop();i++;show()},1400)};show()}
function trace(host,src,fr){var rows=src.replace(/^\n|\s+$/g,'').split('\n');Stepper(host,fr,function(f){return (f.html||'')+'<div class="code">'+rows.map(function(x,i){return '<div'+(i+1===f.line?' class="on"':'')+'>'+esc(x)+'</div>'}).join('')+'</div>'+(f.vars?'<table class="st mx"><tr>'+Object.keys(f.vars).map(function(k){return '<th>'+esc(k)+'</th>'}).join('')+'</tr><tr>'+Object.keys(f.vars).map(function(k){return '<td>'+esc(f.vars[k])+'</td>'}).join('')+'</tr></table>':'')})}
/* \(…\) and \[…\] in text nodes */
function MATH(root){if(!window.katex||!root)return;var w=document.createTreeWalker(root,4),L=[],n;
  while(n=w.nextNode())if(/\\[(\[]/.test(n.data)&&!n.parentNode.closest('script,style,pre,code,option,svg,.katex'))L.push(n);
  L.forEach(function(t){var f=document.createDocumentFragment(),s=t.data,re=/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g,m,i=0;
    while(m=re.exec(s)){f.append(s.slice(i,m.index));i=re.lastIndex;var d=m[2]!==undefined,e=document.createElement('span'),p=s.slice(i).match(/^[.,;:!?)»]+/);e.className=d?'md':'mi';katex.render((d?m[2]:m[1]).trim(),e,{displayMode:d,throwOnError:false,strict:'ignore'});
      if(p&&!d){var b=document.createElement('span');if(e.textContent.length<40)b.className='nb';b.append(e,p[0]);i+=p[0].length;re.lastIndex=i;f.append(b)}else f.append(e)}
    f.append(s.slice(i));t.replaceWith(f)})}
function home(){document.title=C.title;var d=C.exam?Math.ceil((new Date(C.exam+'T00:00')-new Date())/864e5):-1;
  app.innerHTML='<section class="hero"><div class="wrap"><h1>'+esc(C.title)+'</h1><p>'+esc(C.sub||'')+'</p>'+(d>=0?'<p><b>'+UI.days+d+'</b></p>':'')+'</div></section><div class="wrap grid">'+T.map(function(t){return '<a class="tc" href="#t'+t.n+'">'+(t.p?'<i>'+UI.pri+'</i>':'')+'<b>'+t.n+'</b><h3>'+esc(t.title)+'</h3><p>'+esc(t.s||'')+'</p></a>'}).join('')+'</div>'}
var spy=null;
function topic(k){var t=T[k],n=t.n,labs=LABS[n]||[],a,b;document.title=n+'. '+t.title;
  app.innerHTML='<section class="hero"><div class="wrap"><b>'+UI.topic+n+UI.of+T.length+'</b><h1>'+esc(t.title)+'</h1><p>'+esc(t.s||'')+'</p></div></section><div class="wrap tp"><details class="toc"><summary>'+UI.toc+'</summary><nav aria-label="'+UI.toc+'"></nav></details><article class="art">'+t.html+'</article></div><div class="wrap pn"><span>'+((a=T[k-1])?'<a href="#t'+a.n+'">← '+esc(a.title)+'</a>':'')+'</span><span>'+((b=T[k+1])?'<a href="#t'+b.n+'">'+esc(b.title)+' →</a>':'')+'</span></div>';
  var art=app.querySelector('.art'),slot=art.querySelector('[data-labs]'),all=function(q){return [].slice.call(art.querySelectorAll(q))};
  if(slot&&labs.length){slot.className='labs';slot.innerHTML='<h2 id="t'+n+'-lab">'+UI.lab+'</h2><p>'+slot.dataset.labs+'</p>'+labs.map(function(l){return '<section class="lab"><h3>'+l.title+'</h3><p>'+(l.lead||'')+'</p><div class="lb"></div></section>'}).join('');
    all('.lb').forEach(function(e,i){try{labs[i].init(e)}catch(x){e.textContent='Error: '+x.message;console.error(x)}})}
  all('.task').forEach(function(x,i){x.insertAdjacentHTML('afterbegin','<b>'+UI.task+(i+1)+'</b><span class="lvl">'+UI.lvl[x.dataset.lvl||2]+'</span>')});
  all('table').forEach(function(x){if(x.classList.contains('stack')){var h=[].map.call(x.rows[0].cells,function(c){return c.innerHTML});[].slice.call(x.rows,1).forEach(function(r){[].forEach.call(r.cells,function(c,i){if(i){var d=document.createElement('div'),l=document.createElement('span');l.className='sl';l.innerHTML=h[i];d.append.apply(d,[].slice.call(c.childNodes));c.append(l,d)}})})}if(!x.closest('.stage')){var w=document.createElement('div');w.className='scroll';x.replaceWith(w);w.append(x)}});
  all('[data-fig]').forEach(function(x){var s=x.querySelector('script');try{s.insertAdjacentHTML('beforebegin',FIG[x.dataset.fig](JSON.parse(s.textContent)))}catch(e){s.insertAdjacentHTML('beforebegin','<b>Figure error: '+esc(e.message)+'</b>');console.error(e)}});
  all('a[href^="http"]').forEach(function(x){x.target='_blank';x.rel='noopener'});
  MATH(app);
  var toc=app.querySelector('.toc'),hs=all('h2[id]'),as;toc.lastChild.innerHTML=hs.map(function(h){return '<a href="#'+h.id+'">'+h.innerHTML+'</a>'}).join('');as=toc.querySelectorAll('nav a');
  toc.open=matchMedia('(min-width:1080px)').matches;toc.lastChild.onclick=function(e){if(e.target.closest('a')&&innerWidth<1080)toc.open=false};
  spy=function(){var i=-1;hs.forEach(function(h,j){if(h.getBoundingClientRect().top<150)i=j});as.forEach(function(a,j){a.classList.toggle('on',j===i)});toc.firstChild.textContent=i<0?UI.toc:UI.toc+' · '+as[i].textContent.slice(0,34)};spy()}
var cur=null;
function route(){var h=location.hash.slice(1),m=h.match(/^t(\d+)(-.+)?$/),k=m?T.findIndex(function(t){return t.n===+m[1]}):-1;
  if(k<0){cur=null;spy=null;sel.value='home';home();return scrollTo(0,0)}
  if(cur!==k){topic(k);cur=k}sel.value='t'+T[k].n;var a=m[2]&&document.getElementById(h);if(!a)return scrollTo(0,0);
  for(var p=a;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;a.scrollIntoView();if(document.fonts)document.fonts.ready.then(function(){a.scrollIntoView()})}
function start(){sel.innerHTML='<option value="home">'+UI.all+'</option>'+T.map(function(t){return '<option value="t'+t.n+'">'+t.n+'. '+esc(t.title)+'</option>'}).join('');sel.onchange=function(){location.hash=sel.value};
  new MutationObserver(function(r){r.forEach(function(x){if(x.target.isConnected&&!x.target.closest('.katex'))MATH(x.target)})}).observe(app,{childList:true,subtree:true});
  addEventListener('hashchange',route);addEventListener('scroll',function(){if(spy)spy()},{passive:true});route()}
