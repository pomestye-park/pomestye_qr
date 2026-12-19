
(()=>{
 'use strict';
 function kitchen(assets,make,Path){
 const W=414,H=430, pi=Math.PI;
 const clamp=t=>Math.max(0,Math.min(1,t));
 const mix=(a,b,t)=>a+(b-a)*t;
 const step=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
 const curve=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(2.85-1.85*u)};
 const P=assets.pizza,S=assets.salmon,A=assets.base;
 const docs=[
  {name:'Дары моря',price:'1 740 ₽',category:'Пицца',mass:'400 г',info:'Страчателла, цукини, лосось, креветки и кальмар.',alt:'Пицца «Дары моря» на круглой деревянной доске', labels:[[42,'Рукола'],[98,'Креветки'],[151,'Лосось'],[201,'Кальмар'],[256,'Цукини'],[311,'Страчателла'],[378,'Основа пиццы']]},
  {name:'Лосось на гриле',price:'2 300 ₽',category:'Горячие блюда',mass:'315 г',info:'Крем из тыквы, устричные грибы, огурец и соус унаги.',alt:'Лосось на гриле с кремом из тыквы на светлой тарелке',labels:[[65,'Лосось на гриле'],[156,'Огурец'],[231,'Устричные грибы'],[296,'Соус унаги'],[368,'Крем из тыквы']]}
 ];
 const cuts=[
  'M160 384C161 299 203 226 253 188C313 115 442 68 581 66C755 60 881 132 943 207C996 256 1026 322 1027 390C1027 582 835 728 596 730C357 731 168 596 160 384Z',
  'M130 396C129 218 317 80 558 80C788 80 983 221 983 398C983 576 794 726 558 726C317 726 130 584 130 396Z',
  'M409 278 Q415 252 432 246Q442 243 458 248L505 264L560 276Q590 279 602 300Q629 318 643 357L664 400Q671 421 689 439Q712 466 714 488Q720 511 704 535Q694 546 672 555Q643 569 631 562L602 529L557 477L525 432L494 384L469 344L436 317Q408 300 409 278Z'
 ];
 const source=[assets.j14,assets.j17];
 const bbox=[[160,65,868,666],[129,79,855,648],[407,243,310,324]];
 const center=[[594,397],[556,403]], scale=[.439,.439];
 function makeCut(n){
  const [x,y,w,h]=bbox[n],im=source[Math.min(n,1)];
  const b=make(w,h),c=b.getContext('2d');
  c.save();c.translate(-x,-y);c.clip(new Path(cuts[n]));c.drawImage(im,0,0,1200,800);c.restore();
  return b;
 }
 const photos=[makeCut(0),makeCut(1)],fillet=makeCut(2);
 const sc=make(W*2,H*2),bg=sc.getContext('2d');
 bg.scale(2,2);
 bg.fillStyle='#160f0c';bg.fillRect(0,0,W,H);
 function light(c,x,y,r,colors){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
 }
 light(bg,112,222,295,['#59321ebe','#44251494','#180e0800']);
 light(bg,68,385,230,['#9b591d48','#6c331200']);
 light(bg,314,178,180,['#3d291958','#30150000']);
 let seed=814;
 const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<18;i++){
  const x=rand()*260-50,y=rand()*410,r=rand()*30+10;
  light(bg,x,y,r,['#ffc16608','#febf6100']);
 }
 for(let i=0;i<42000;i++){
  bg.fillStyle=i%2?'rgba(246,205,158,.037)':'rgba(24,7,0,.1)';
  bg.fillRect(rand()*W,rand()*H,.6,.6);
 }
 function edge(c){
  const g=c.createLinearGradient(0,0,0,H);
  [[0,'#160f0c'],[.11,'#160f0c00'],[.88,'#160f0c00'],[1,'#160f0c']].forEach(([a,col])=>g.addColorStop(a,col));c.fillStyle=g;c.fillRect(0,0,W,H);
 }
 edge(bg);
 const dishes=source.map((im,i)=>{
  const b=make(1242,1290),c=b.getContext('2d');c.scale(3,3);
  const [cx,cy]=center[i],z=scale[i],x=W/2-z*cx,y=H/2-z*cy;
  c.fillStyle='#160f0c';c.fillRect(0,0,W,H);
  c.drawImage(im,x,y,1200*z,800*z);
  const g=c.createLinearGradient(0,0,0,H);
  [[0,1],[.095,1],[.118,.95],[.158,.74],[.219,.28],[.28,.08],[.38,0],[.62,0],[.735,.10],[.812,.53],[.883,.95],[.906,1],[1,1]].forEach(([a,v])=>g.addColorStop(a,'rgba(22,15,12,'+v+')'));
  c.fillStyle=g;c.fillRect(0,0,W,H);
  const [bx,by,bw,bh]=bbox[i];
  c.save();
  c.shadowBlur=33;c.shadowOffsetY=19;c.shadowColor='rgba(20,8,2,.48)';
  c.drawImage(photos[i],x+bx*z,y+by*z,bw*z,bh*z);c.restore();
  return b;
 });
 const spr=(im,box,w0,h0)=>({im,box:box.map((n,i)=>n*(i%2?im.height/h0:im.width/w0))});
 const pizza=box=>spr(P,box,1536,1024),salmon=box=>spr(S,box,1254,1254);
 const base=[spr(A,[109,40,881,670],1122,1402),spr(A,[100,730,897,671],1122,1402)];
 const piece=(im)=>({im,box:[0,0,im.width,im.height]});
 const front=photos.map(piece),fish=piece(fillet);
 function prawn(idx){
  const b=make(372,224),k=b.getContext('2d');
  k.save();k.translate(-1150,-95);
  const border='L1345 183 L1311 218 L1303 242 L1306 285';
  k.clip(new Path(idx?'M1522 95 L1345 95 '+border+' L1306 319 L1522 319 Z':'M1150 95 L1345 95 '+border+' L1306 319 L1150 319 Z'));
  k.drawImage(P,0,0,1536,1024);k.restore();
  return {im:b,box:idx?[150,6,209,211]:[10,6,174,211]};
 }
 const items=[
  [
   [pizza([23,18,708,322]),0,561,311,480,124,40,131,-2],
   [pizza([796,99,181,212]),1,424,262,101,54,96,39,-12],
   [pizza([977,99,182,212]),1,518,473,116,100,103,42,8],
   [prawn(0),1,641,174,113,146,97,37,-8],
   [prawn(1),1,818,299,116,194,100,43,10],
   [pizza([41,447,138,169]),2,290,381,67,48,150,33,12],
   [pizza([179,447,142,169]),2,443,399,67,86,154,33,-7],
   [pizza([321,447,128,169]),2,539,354,68,122,147,30,7],
   [pizza([450,447,138,169]),2,683,293,64,160,154,32,-10],
   [pizza([586,447,151,169]),2,727,340,67,199,148,34,8],
   [pizza([808,415,684,224]),3,604,283,359,123,200,148,-3],
   [pizza([20,718,721,258]),4,606,378,525,127,253,152,1],
   [pizza([787,730,720,244]),5,598,373,568,122,309,151,-1]
  ],
  [
   [fish,0,562,405,310,123,65,150,-40],
   [salmon([104,92,473,422]),1,459,423,124,121,156,87,-8],
   [salmon([675,95,490,458]),2,683,333,141,129,231,84,9],
   [salmon([651,744,550,421]),3,809,425,191,120,295,75,6],
   [salmon([23,753,578,402]),4,520,457,320,139,368,109,0]
  ]
 ];
 function display(c,s,x,y,w,h,r,alpha,shadow){
  if(alpha<.001)return;
  c.save();c.translate(x,y);c.rotate(r*pi/180);c.globalAlpha=clamp(alpha);
  if(shadow>0){
   const z=c.canvas.width/W;
   c.shadowColor='rgba(6,2,0,'+(.52*shadow)+')';
   c.shadowBlur=z*9*shadow;c.shadowOffsetY=z*7*shadow;
  }
  c.drawImage(s.im,...s.box,-w/2,-h/2,w,h);c.restore();
 }
 function label(c,cy,title,j,p,n){
  const t=step(.49+.034*j,.79+.034*j,p);
  if(t===0)return;
  c.save();c.globalAlpha=t;
  const x=236; c.lineWidth=.85;
  c.strokeStyle='#e7cda6';c.fillStyle='#f7ddb3';c.beginPath();c.arc(x,cy,2.4*t,0,2*pi);c.fill();
  c.beginPath();c.moveTo(x,cy);c.lineTo(x+23*t,cy);c.stroke();
  c.fillStyle='#fff5e3';c.font='15px -apple-system, "Helvetica Neue", Arial, sans-serif';c.textBaseline='middle';
  const lines=title==='Устричные грибы'?['Устричные','грибы']:[title];
  lines.forEach((line,i)=>c.fillText(line,268+7*(1-t),cy+(i-(lines.length-1)/2)*17+1,140));
  c.restore();
 }
 function draw(c,n,p){
  c.save();c.scale(c.canvas.width/W,c.canvas.height/H);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(sc,0,0,W,H);
  const [cx,cy]=center[n],z=scale[n],rise=curve(.01,.84,p);
  const leaving=step(.013,.27,p),cover=step(.045,.31,p);
  if(leaving<1){
   c.save();c.globalAlpha=1-leaving;c.drawImage(dishes[n],0,0,W,H);c.restore();
  }
  if(p>.0001){
   const w=mix(bbox[n][2]*z,n?216:222,rise),h=mix(bbox[n][3]*z,n?101:86,rise);
   const x=mix(W/2,120,rise),y=mix(H/2,n?372:378,rise);
   c.save();c.translate(x,y+h*.42);c.scale(1,.17);
   c.globalAlpha=rise*.77;light(c,0,0,w*.52,['#050200','#090402b0','#10070300']);c.restore();
   display(c,base[n],x,y,w,h,0,cover,rise*.55);
   display(c,front[n],x,y,w,h,0,(1-step(.045,.32,p))*step(0,.015,p),0);
   const L=items[n];
   for(let j=L.length-1;j>=0;j--){
    const [s,row,ox,oy,ow,ex,ey,ew,deg]=L[j];
    const f=n===1&&row===0,offset=.025*row+(j%3)*.008;
    const v=curve(.01+offset,.757+offset,p);
    const fade=f?step(0,.04,p):step(.028+.006*row,.217+.014*row,p);
    let a=W/2+(ox-cx)*z,b=H/2+(oy-cy)*z;
    const arc=Math.sin(pi*v),flourish=(row%2?-1:1)*arc;
    const X=mix(a,ex,v)+flourish*(7+j%4),Y=mix(b,ey,v)-arc*(16+(j%4)*4);
    let sw=mix(ow*z,ew,v)*(1+arc*.085);
    let sh=sw*s.box[3]/s.box[2];
    if(n===1&&row===4)sh*=mix(1,.52,v);
    const turn=deg*v+flourish*(f?2:6);
    display(c,s,X,Y,sw,sh,turn,fade,step(.09,.5,p)*.85);
   }
   docs[n].labels.forEach(([cy,title],i)=>label(c,cy,title,i,p,n));
  }
  c.restore();
 }
 return {draw,docs,step,W,H,dishes};
}

 const el=document.getElementById('pp-qr'), $=q=>el.querySelector(q);
 const shell=$('.pp-shell'),stage=$('.pp-stage'),action=$('.pp-action'),can=$('canvas'),ctx=can.getContext('2d');
 const sources={"j14":"assets/14.jpg","j17":"assets/17.jpg","base":"assets/base.webp","pizza":"assets/pizza.webp","salmon":"assets/salmon.webp","logo":"assets/logo.webp"};

 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const art={};
 const make=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
 const loadImage=key=>new Promise((resolve,reject)=>{
  const im=new Image();im.onload=()=>{art[key]=im;resolve()};im.onerror=reject;im.src=sources[key];
 });
 el.style.setProperty('--pp-mark','url("'+sources.logo+'")');
 let menu,n=0,p=0,goal=0,drag=null,ready=false;

 function draw(){if(ready)menu.draw(ctx,n,p)}
 function update(){
  const d=menu.docs[n];const open=goal>.5;
  shell.classList.toggle('pp-second',!!n);
  $('.pp-type').textContent=d.category;$('.pp-grams').textContent=d.mass;
  $('.pp-count span').textContent=n?'02':'01';
  $('h2').textContent=d.name;$('strong').textContent=d.price;
  $('.pp-copy p').textContent=d.info;
  $('#pp-ingredients').textContent=d.labels.map(x=>x[1]).join(', ');
  $('#pp-ingredients').hidden=!open;
  action.setAttribute('aria-expanded',String(open));stage.setAttribute('aria-expanded',String(open));
  const title=open?'Собрать блюдо':'Разобрать на ингредиенты';
  stage.setAttribute('aria-label',d.alt+'. '+title);
  $('.pp-action span').textContent=title;
  [$('.pp-prev'),$('.pp-next')].forEach((a,i)=>a.setAttribute('aria-label',(i?'Следующее':'Предыдущее')+' блюдо, '+menu.docs[1-n].name));
 }
 
 const more=$('.pp-scroll');
 const stride=2.86,end=5.12;
 const clamp=x=>Math.min(end,Math.max(0,x));
 let current=0,target=0,custom=0,anim=0,oldTime=0,lastFlags='',prevSlide=-1,ignoreClick=false;
 let trackSize=1;
 const setSize=()=>{trackSize=Math.max(1,document.documentElement.scrollHeight-window.innerHeight)};
 const scrollValue=()=>clamp(window.scrollY/trackSize*end);
 const visible=scrollValue;
 const snapTo=v=>{window.scrollTo(0,v/end*trackSize)};
 function paint(value,force=false){
  const was=n,before=p;
  current=clamp(value);
  n=current>=2.56?1:0;
  let time=current-n*stride;
  let slide=menu.step(2.26,2.86,current);
  p=Math.max(0,Math.min(1,time/.94,(2.26-time)/.94));
  if(motion.matches){p=p>.56?1:0;slide=slide>.5?1:0}
  goal=p>=.53?1:0;
  const last=current>end-.09;
  const flags=n+'_'+goal+'_'+last;
  if(flags!==lastFlags){
   update();lastFlags=flags;
   more.classList.toggle('pp-end',last);
   more.querySelector('span').textContent=last?'В начало':'Листайте вниз';
   more.setAttribute('aria-label',last?'Вернуться в начало':'Продолжить прокрутку меню');
  }
  if(force||was!==n||before!==p||prevSlide!==slide){
   if(slide>0&&slide<1){
    const w=can.width,h=can.height;
    ctx.fillStyle='#160f0c';ctx.fillRect(0,0,w,h);
    ctx.drawImage(menu.dishes[0],0,-h*slide,w,h);
    ctx.drawImage(menu.dishes[1],0,h*(1-slide),w,h);
   }else draw();
   const alpha=1-4*slide*(1-slide);
   $('.pp-copy').style.opacity=String(alpha);
   $('.pp-note').style.opacity=String(alpha);
   prevSlide=slide;
  }
 }
 function schedule(){
  if(!anim){oldTime=performance.now();anim=requestAnimationFrame(follow)}
 }
 function follow(t){
  const dt=Math.max(5,Math.min(50,t-oldTime));oldTime=t;anim=0;
  const delta=target-current;
  const v=motion.matches||Math.abs(delta)<.00085?target:current+Math.sign(delta)*Math.min(Math.abs(delta)*(1-Math.exp(-dt/69)),dt*.00245);
  paint(v);
  if(current!==target)schedule();
 }
 function stop(){
  cancelAnimationFrame(custom);cancelAnimationFrame(anim);custom=anim=0;
 }
 function go(to,instant=false){
  stop();
  target=clamp(to);
  const from=current,start=performance.now(),length=Math.abs(from-target);
  if(instant||motion.matches||length<.008){
   snapTo(target);paint(target);
   if(instant&&!motion.matches&&stage.animate)stage.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0px)'}],{duration:320,easing:'ease-out'});
   return;
  }
  const time=Math.max(420,Math.min(1500,length*1040));
  const run=t=>{
   const v=Math.max(0,Math.min(1,(t-start)/time)),u=v*v*(3-2*v);
   const pos=from+(target-from)*u;
   snapTo(pos);paint(pos);
   if(v<1)custom=requestAnimationFrame(run);else{custom=0}
  };
  custom=requestAnimationFrame(run);
 }
 function toggle(){
  if(!ready)return;

  if(p>.53)go(n*stride+2.26);
  else go(n*stride+1.12);
 }
 function next(){go((1-n)*stride,true)}
 function onScroll(){
  if(!ready||custom)return;
  target=visible();schedule();
 }
 function init(){
  menu=kitchen(art,make,Path2D);
  const w=Math.min(1242,Math.max(828,Math.round(shell.clientWidth*devicePixelRatio)));
  can.width=w;can.height=Math.round(w*430/414);ready=true;
  $('.pp-loader').hidden=true;
  
  setSize();target=scrollValue();paint(target,true);
  $('.pp-prev').onclick=next;$('.pp-next').onclick=next;
  action.onclick=toggle;
  more.onclick=()=>{
   if(current>end-.09){go(0,true);return}
   const stops=[1.11,2.26,2.86,3.98,end];go(stops.find(k=>k>current+.075)??end);
  };
  stage.addEventListener('click',e=>{if(!ignoreClick||e.detail===0)toggle();ignoreClick=false});
  stage.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   stage.setPointerCapture(e.pointerId);ignoreClick=false;
   drag={x:e.clientX,y:e.clientY,start:current,id:e.pointerId};
  });
  stage.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=drag.y-e.clientY;
   if(Math.hypot(dx,dy)>8)ignoreClick=true;
   if(ignoreClick&&Math.abs(dy)>Math.abs(dx)&&e.pointerType==='mouse'){
    stop();target=clamp(drag.start+dy/(stage.clientHeight*.65));snapTo(target);paint(target);
   }
  });
  stage.addEventListener('pointerup',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;
   if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)){ignoreClick=true;next()}
   ;
  });
  stage.addEventListener('pointercancel',()=>{drag=null;ignoreClick=false});
   window.addEventListener('scroll',onScroll,{passive:true});
   window.addEventListener('resize',()=>{setSize();onScroll()},{passive:true});
   window.addEventListener('pageshow',()=>{setSize();onScroll()});
   for(const k of ['wheel','touchstart','keydown'])window.addEventListener(k,()=>{if(custom){stop();onScroll()}},{passive:true});
  document.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();next()}
   if(e.key==='Escape')go(n*stride);
  });
 }
 Promise.all(['j14','j17','pizza','salmon','base'].map(loadImage)).then(init).catch(()=>{$('.pp-loader').textContent='Не удалось открыть меню. Обновите страницу.'});
})();
