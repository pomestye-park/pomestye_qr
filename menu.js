(()=>{
"use strict";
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

function layersFor(d,photo,images,crops){
 const W=414,H=430;
 const earlier=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
 const blend=(a,b,t)=>a+(b-a)*t;
 const items=d.layers.map(([id,text,cx,cy],i)=>{
  const pic=id>=72?images.pizza:images['l'+Math.floor(id/12)];
  const clip=id===72?[796,99,714,212]:id===73?[808,415,684,224]:id===74?[39,449,696,165]:null;
  const [l,t,r,b]=clip?[clip[0]/1536,clip[1]/1024,(clip[0]+clip[2])/1536,(clip[1]+clip[3])/1024]:crops[id];
  const box=[l*pic.width,t*pic.height,(r-l)*pic.width,(b-t)*pic.height];
  const n=d.layers.length,block=(n===2?348:402)/n;
  const h=Math.min(block*.86,152),w=Math.min(175,h*box[2]/box[3]);
  const top=(H-block*n)/2;
  return {pic,box,text,x:207+(cx-50)*4.65,y:215+(cy-50)*3.1,dx:114+(i%2?7:-3),dy:top+block*(i+.5),w,h:w*box[3]/box[2]};
 });
 const panel=document.createElement('canvas');panel.width=1242;panel.height=1290;
 const pen=panel.getContext('2d');pen.scale(3,3);
 const full=[11,41,37,48,9,26,27,25,64,76,19].includes(d.id)?427:[18,17,8,64].includes(d.id)?494:463;
 pen.fillStyle='#160f0c';pen.fillRect(0,0,W,H);
 pen.drawImage(photo,(W-full)/2,(H-full/1.5)/2,full,full/1.5);
 const g=pen.createLinearGradient(0,(H-full/1.5)/2,0,(H+full/1.5)/2);
 for(const [k,v] of [[0,1],[.018,.85],[.08,.22],[.17,0],[.83,0],[.92,.22],[.982,.85],[1,1]])g.addColorStop(k,'rgba(22,15,12,'+v+')');
 pen.fillStyle=g;pen.fillRect(0,0,W,H);
 const ambient=pen.createRadialGradient(170,170,24,178,214,220);
 ambient.addColorStop(0,'#56321d');ambient.addColorStop(.85,'#201410');ambient.addColorStop(1,'#160f0c');
 return function render(ctx,p){
  ctx.save();const z=ctx.canvas.width/W;ctx.scale(z,ctx.canvas.height/H);
  ctx.fillStyle=ambient;ctx.fillRect(0,0,W,H);
  if(p<.51){
   const v=earlier(0,.51,p),scale=1-v*.13;
   ctx.save();ctx.translate(W/2,H/2+v*18);ctx.scale(scale,scale);ctx.globalAlpha=1-v;ctx.drawImage(panel,-W/2,-H/2,W,H);ctx.restore();
  }
  if(p>.003)items.forEach(({pic,box,text,x,y,dx,dy,w,h},i)=>{
   const st=.02*i,t=earlier(st,.78+st,p),alpha=earlier(.045+st,.375+st,p),arc=Math.sin(t*Math.PI);
   const rot=(i%2?1:-1)*.12*arc;
   const size=blend(.63,1,t)+arc*.055;
   ctx.save();ctx.globalAlpha=alpha;ctx.translate(blend(x,dx,t)+arc*(i%2?20:-15),blend(y,dy,t)-arc*(12+i*3));ctx.rotate(rot);ctx.scale(size,size);
   ctx.shadowColor='rgba(0,0,0,.52)';ctx.shadowBlur=9*z;ctx.shadowOffsetY=6*z;
   ctx.drawImage(pic,...box,-w/2,-h/2,w,h);ctx.restore();
   const a=earlier(.49+st,.82+st,p);
   if(a>0){
    ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='#e7cda6';ctx.fillStyle='#f7ddb3';ctx.lineWidth=.85;
    ctx.beginPath();ctx.arc(218,dy,2.4*a,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(218,dy);ctx.lineTo(218+22*a,dy);ctx.stroke();
    ctx.fillStyle='#fff5e3';ctx.font='16px -apple-system, "Helvetica Neue", Arial, sans-serif';ctx.textBaseline='middle';
    let lines=[''];
    for(const word of text.split(' ')){let line=lines[lines.length-1];if(line&&ctx.measureText(line+' '+word).width>148)lines.push(word);else lines[lines.length-1]=(line+' '+word).trim()}
    lines.forEach((v,j)=>ctx.fillText(v,249+6*(1-a),dy+(j-(lines.length-1)/2)*19+1,155));ctx.restore();
   }
  });
  ctx.restore();
 };
}

const {food:menu,names,crops}={"food":[{"id":0,"name":"Артишоки в масле","mass":"30 г","cost":390,"note":"","by":0,"g":0,"part":"Стартеры"},{"id":1,"name":"Вяленые томаты","mass":"30 г","cost":270,"note":"","by":0,"g":0,"part":"Стартеры"},{"id":2,"name":"Прошутто","mass":"30 г","cost":410,"note":"","by":0,"g":0,"part":"Стартеры"},{"id":3,"name":"Хамон из утиной грудки","mass":"30 г","cost":360,"note":"","by":0,"g":0,"part":"Стартеры"},{"id":4,"name":"Чоризо","mass":"30 г","cost":310,"note":"","by":0,"g":0,"part":"Стартеры"},{"id":5,"name":"Пармезан","mass":"30 г","cost":430,"note":"","by":0,"g":0,"part":"Стартеры"},{"id":6,"name":"Гигантские оливки или маслины","mass":"60 г","cost":380,"note":"","by":0,"g":0,"part":"Стартеры"},{"id":7,"name":"Тартар из лосося","mass":"240 г","cost":1490,"note":"","by":0,"g":0,"part":"Холодные"},{"id":8,"name":"Капрезе","mass":"280 г","cost":1270,"note":"","by":0,"g":0,"part":"Холодные","photo":"p8","layers":[[2,"Базилик",51,42],[1,"Моцарелла",50,50],[0,"Томаты",55,55]]},{"id":9,"name":"Антипасти","mass":"195 г","cost":1490,"note":"Прошутто, чоризо, пармезан, вяленые томаты и оливки","by":0,"g":0,"part":"Холодные","photo":"p9","layers":[[36,"Прошутто",53,43],[37,"Чоризо",37,56],[38,"Пармезан",47,50],[39,"Вяленые томаты",64,42],[40,"Оливки",55,47]]},{"id":10,"name":"Торетто из тунца","mass":"150 г","cost":1790,"note":"Мясо камчатского краба и соус унаги","by":0,"g":0,"part":"Холодные"},{"id":11,"name":"Закуска под водку","mass":"650 г","cost":2490,"note":"Сельдь, соленья, сало, картофель, черри, слабосолёный лосось и язык","by":0,"g":0,"part":"Холодные","photo":"p11","layers":[[41,"Сельдь",31,62],[42,"Соленья",53,40],[43,"Сало",25,46],[27,"Картофель",42,30],[10,"Черри",76,40],[44,"Слабосолёный лосось",58,69],[45,"Язык",72,55]]},{"id":12,"name":"Запечённый халуми","mass":"240 г","cost":1190,"note":"С трюфельным мёдом","by":0,"g":0,"part":"Горячие"},{"id":13,"name":"Авокадо на гриле с тигровыми креветками","mass":"225 г","cost":1370,"note":"Соус спайси","by":0,"g":0,"part":"Горячие"},{"id":14,"name":"Жульен с креветками и лесными грибами","mass":"180 г","cost":1290,"note":"","by":0,"g":0,"part":"Горячие"},{"id":15,"name":"Креветки «Пиль-Пиль»","mass":"240 г","cost":1390,"note":"","by":0,"g":0,"part":"Горячие","photo":"p15","layers":[[72,"Креветки",49,56],[11,"Лимон",52,48],[9,"Тосты",65,32]]},{"id":16,"name":"Салат с кальмаром и брокколи","mass":"200 г","cost":1090,"note":"","by":0,"g":1,"part":""},{"id":17,"name":"Цезарь с тигровыми креветками","mass":"200 г","cost":1290,"note":"","by":0,"g":1,"part":"","photo":"p17","layers":[[8,"Пармезан",54,49],[72,"Тигровые креветки",35,49],[10,"Черри",50,65],[9,"Тосты",65,49],[7,"Листья салата",54,45]]},{"id":18,"name":"Цезарь с куриной грудкой","mass":"230 г","cost":950,"note":"","by":0,"g":1,"part":"","photo":"p18","layers":[[8,"Пармезан",49,50],[60,"Куриная грудка",52,70],[10,"Черри",72,41],[9,"Тосты",26,28],[7,"Листья салата",54,36]]},{"id":19,"name":"Салат с ростбифом и печёным картофелем","mass":"200 г","cost":1390,"note":"","by":0,"g":1,"part":"","photo":"p19","layers":[[24,"Ростбиф",54,48],[10,"Черри",34,60],[27,"Печёный картофель",65,55]]},{"id":20,"name":"Салат из сезонных овощей","mass":"260 г","cost":890,"note":"Рукола и крымский лук","by":0,"g":1,"part":"","photo":"p20","layers":[[70,"Рукола",50,40],[4,"Крымский лук",45,52],[3,"Огурцы",55,55],[0,"Томаты",46,61]]},{"id":21,"name":"Большой овощной салат","mass":"600 г","cost":2100,"note":"","by":0,"g":1,"part":""},{"id":22,"name":"Хрустящие баклажаны","mass":"280 г","cost":970,"note":"Узбекские томаты и сливочный сыр","by":0,"g":1,"part":"","photo":"p22","layers":[[68,"Сливочный сыр",51,46],[67,"Хрустящие баклажаны",48,54],[0,"Узбекские томаты",58,54]]},{"id":23,"name":"Салат «Шопский»","mass":"170 г","cost":890,"note":"","by":0,"g":1,"part":"","photo":"p23","layers":[[6,"Сыр",51,46],[0,"Томаты",42,56],[3,"Огурцы",49,54],[5,"Сладкий перец",56,60]]},{"id":24,"name":"Салат «Месклам»","mass":"175 г","cost":1080,"note":"Куриная печень и белые грибы","by":0,"g":1,"part":""},{"id":25,"name":"Борщ с телятиной","mass":"470 г","cost":790,"note":"Деревенская сметана и сало","by":0,"g":2,"part":"","photo":"p25","layers":[[55,"Сметана",74,52],[43,"Сало",59,75],[46,"Телятина",43,50],[22,"Борщ",41,44]]},{"id":26,"name":"Уха «Поместье»","mass":"400 г","cost":1340,"note":"Из трёх видов рыб, с расстегаем","by":0,"g":2,"part":"","photo":"p26","layers":[[21,"Расстегай",76,68],[23,"Яйцо",44,55],[20,"Уха из трёх видов рыб",40,45]]},{"id":27,"name":"Том-ям","mass":"500 г","cost":1280,"note":"Тигровые креветки, кальмары и грибы шиитаке","by":0,"g":2,"part":"","photo":"p27","noDiscount":true,"layers":[[72,"Тигровые креветки",38,44],[73,"Кальмары",46,53],[17,"Шиитаке",52,43],[19,"Рис",76,65],[18,"Бульон том-ям",40,55]]},{"id":28,"name":"Дикий сибас","mass":"240 г","cost":1890,"note":"Крем-пюре из цветной капусты, авокадо и апельсиновое масло","by":0,"g":3,"part":"Рыба и море","noDiscount":true},{"id":29,"name":"Лосось на гриле","mass":"315 г","cost":2300,"note":"Крем из тыквы, устричные грибы, огурец и соус унаги","by":0,"g":3,"part":"Рыба и море","photo":"j17","noDiscount":true},{"id":30,"name":"Котлета из трёх видов рыб","mass":"190 г","cost":1270,"note":"Припущенный шпинат и икра палтуса","by":0,"g":3,"part":"Рыба и море","photo":"p30","layers":[[66,"Икра палтуса",49,45],[65,"Котлета из трёх видов рыб",51,52],[32,"Припущенный шпинат",48,60]]},{"id":31,"name":"Командорский кальмар","mass":"100 г","cost":790,"note":"","by":0,"g":3,"part":"Рыба и море"},{"id":32,"name":"Авторский бургер","mass":"460 г","cost":1390,"note":"Котлета из мраморной говядины и картофель фри","by":0,"g":3,"part":"Мясо"},{"id":33,"name":"Бефстроганов из мраморной говядины","mass":"350 г","cost":1390,"note":"Картофельное пюре и лук фри","by":0,"g":3,"part":"Мясо","photo":"p33","layers":[[25,"Бефстроганов из говядины",53,49],[26,"Картофельное пюре",44,58]]},{"id":34,"name":"Телячьи щёчки","mass":"370 г","cost":1340,"note":"Картофельное пюре и соус демиглас","by":0,"g":3,"part":"Мясо","photo":"p34","layers":[[28,"Телячьи щёчки",48,43],[29,"Соус демиглас",65,54],[26,"Картофельное пюре",43,62]]},{"id":35,"name":"Пеппер-стейк из мраморной вырезки «Prime»","mass":"290 г","cost":3900,"note":"Припущенный шпинат и перечный соус","by":0,"g":3,"part":"Мясо","photo":"p35","noDiscount":true,"layers":[[31,"Перечный соус",52,53],[30,"Мраморная вырезка",50,44],[32,"Припущенный шпинат",46,61]]},{"id":36,"name":"Котлеты из курицы","mass":"300 г","cost":890,"note":"Картофельное пюре и чесночный соус","by":0,"g":3,"part":"Птица"},{"id":37,"name":"Фермерский цыплёнок «Тапака»","mass":"330 г","cost":1490,"note":"","by":0,"g":3,"part":"Птица","photo":"p37","noDiscount":true,"layers":[[35,"Цыплёнок «Тапака»",52,52],[47,"Соус",34,26],[10,"Черри",70,33]]},{"id":38,"name":"Рубленая куриная котлета","mass":"300 г","cost":990,"note":"Картофельное пюре и помидоры черри","by":0,"g":3,"part":"Птица"},{"id":39,"name":"Филе-миньон «Prime»","mass":"250 г","cost":5225,"note":"Мраморная говяжья вырезка","by":2090,"g":4,"part":"Стейки","noDiscount":true},{"id":40,"name":"Стейк рибай «Prime»","mass":"300 г","cost":5970,"note":"Мраморная говядина","by":1990,"g":4,"part":"Стейки","noDiscount":true},{"id":41,"name":"Корейка ягнёнка","mass":"330 г","cost":2790,"note":"","by":0,"g":4,"part":"Стейки","photo":"p41","noDiscount":true,"layers":[[33,"Корейка ягнёнка",47,48],[34,"Овощи на гриле",67,61],[47,"Соус",27,38]]},{"id":42,"name":"Шашлык из курицы","mass":"150/100/50 г","cost":890,"note":"","by":0,"g":4,"part":"Шашлык"},{"id":43,"name":"Шашлык из свинины","mass":"150/100/50 г","cost":890,"note":"","by":0,"g":4,"part":"Шашлык"},{"id":44,"name":"Шашлык из баранины","mass":"150/100/50 г","cost":1390,"note":"","by":0,"g":4,"part":"Шашлык"},{"id":45,"name":"Люля-кебаб из курицы","mass":"150/100/50 г","cost":820,"note":"","by":0,"g":4,"part":"Люля-кебаб"},{"id":46,"name":"Люля-кебаб из баранины","mass":"150/100/50 г","cost":1270,"note":"","by":0,"g":4,"part":"Люля-кебаб"},{"id":47,"name":"Спагетти «Арабиатта»","mass":"280 г","cost":990,"note":"Страчателла и земля из маслин","by":0,"g":5,"part":""},{"id":48,"name":"Чёрные спагетти с морепродуктами","mass":"380 г","cost":1690,"note":"Сливочный соус биск","by":0,"g":5,"part":"","photo":"p48","layers":[[72,"Креветки",52,35],[13,"Мидии",33,44],[73,"Кальмары",54,52],[12,"Чёрные спагетти",48,55],[14,"Сливочный биск",62,65]]},{"id":49,"name":"Паста «Аль Сальмоне»","mass":"275 г","cost":1490,"note":"Сливочно-томатный соус","by":0,"g":5,"part":"","photo":"p49","layers":[[74,"Лосось",51,46],[15,"Паста",48,53],[16,"Сливочно-томатный соус",54,60]]},{"id":50,"name":"Спагетти «Карбонара»","mass":"250 г","cost":990,"note":"","by":0,"g":5,"part":""},{"id":51,"name":"Спагетти «Алио Олио»","mass":"300 г","cost":790,"note":"","by":0,"g":5,"part":""},{"id":52,"name":"Пицца «Дары моря»","mass":"400 г","cost":1740,"note":"Страчателла, цукини, лосось, креветки и кальмар","by":0,"g":6,"part":"","photo":"j14"},{"id":53,"name":"Пицца «Маргарита»","mass":"400 г","cost":990,"note":"","by":0,"g":6,"part":""},{"id":54,"name":"Пицца «Пепперони»","mass":"400 г","cost":1080,"note":"","by":0,"g":6,"part":""},{"id":55,"name":"Пицца «Четыре сыра»","mass":"400 г","cost":1390,"note":"","by":0,"g":6,"part":""},{"id":56,"name":"Пицца «Прошутто э фунги»","mass":"400 г","cost":1490,"note":"","by":0,"g":6,"part":""},{"id":57,"name":"Фокачча","mass":"120 г","cost":590,"note":"На выбор пармезан, соус песто или узбекские томаты","by":0,"g":6,"part":""},{"id":58,"name":"Хлебная корзина","mass":"200 г","cost":550,"note":"","by":0,"g":6,"part":""},{"id":59,"name":"Жареный картофель с вешенками","mass":"200 г","cost":690,"note":"","by":0,"g":7,"part":""},{"id":60,"name":"Овощи на гриле","mass":"165 г","cost":590,"note":"","by":0,"g":7,"part":""},{"id":61,"name":"Батат фри с пармезаном","mass":"150 г","cost":590,"note":"","by":0,"g":7,"part":""},{"id":62,"name":"Картофель черри","mass":"170 г","cost":450,"note":"","by":0,"g":7,"part":""},{"id":63,"name":"Картофель фри с кетчупом","mass":"100/50 г","cost":540,"note":"","by":0,"g":7,"part":""},{"id":64,"name":"Шоколадный фондан","mass":"230 г","cost":850,"note":"Вишнёвое рагу и ванильное мороженое","by":0,"g":8,"part":"","photo":"p64","layers":[[49,"Ванильное мороженое",66,51],[50,"Вишнёвое рагу",31,55],[48,"Шоколадный фондан",49,46]]},{"id":65,"name":"Домашний яблочный пирог","mass":"200 г","cost":850,"note":"Ананасовая карамель и ванильное мороженое","by":0,"g":8,"part":"","photo":"p65","layers":[[49,"Ванильное мороженое",59,45],[52,"Ананасовая карамель",50,60],[51,"Яблочный пирог",45,51]]},{"id":66,"name":"Блинчики с маскарпоне","mass":"200 г","cost":750,"note":"Крем-сыр и клубничный соус","by":0,"g":8,"part":"","photo":"p66","layers":[[58,"Клубничный соус",54,50],[57,"Маскарпоне",49,50],[56,"Блинчики",43,55]]},{"id":67,"name":"Панакота","mass":"165 г","cost":690,"note":"Соус из манго и клубника","by":0,"g":8,"part":""},{"id":68,"name":"Медовик","mass":"150 г","cost":690,"note":"","by":0,"g":8,"part":""},{"id":69,"name":"Маковый торт","mass":"150 г","cost":590,"note":"","by":0,"g":8,"part":""},{"id":70,"name":"Наполеон","mass":"250 г","cost":730,"note":"","by":0,"g":8,"part":""},{"id":71,"name":"Мороженое или сорбет","mass":"50 г","cost":350,"note":"Ассортимент уточните у официанта","by":0,"g":8,"part":""},{"id":72,"name":"Шакшука с чиабаттой","mass":"320 г","cost":870,"note":"","by":0,"g":9,"part":""},{"id":73,"name":"Глазунья из двух яиц","mass":"150 г","cost":450,"note":"","by":0,"g":9,"part":""},{"id":74,"name":"Омлет","mass":"150 г","cost":430,"note":"","by":0,"g":9,"part":""},{"id":75,"name":"Бриошь с яйцом пашот","mass":"240 г","cost":870,"note":"Авокадо и голландский соус","by":0,"g":9,"part":"","photo":"p75","layers":[[64,"Голландский соус",67,41],[62,"Яйцо пашот",65,45],[63,"Авокадо",40,53],[61,"Бриошь",35,59]]},{"id":76,"name":"Сырники","mass":"200 г","cost":690,"note":"Джем и сметана","by":0,"g":9,"part":"","photo":"p76","layers":[[54,"Джем",74,48],[55,"Сметана",53,45],[53,"Сырники",44,53]]},{"id":77,"name":"Борщик","mass":"290 г","cost":390,"note":"","by":0,"g":10,"part":"Основное"},{"id":78,"name":"Куриный суп «АБВГДЕЙКА»","mass":"250 г","cost":550,"note":"","by":0,"g":10,"part":"Основное"},{"id":79,"name":"Пельмешки «Робин Бобин»","mass":"250 г","cost":650,"note":"","by":0,"g":10,"part":"Основное"},{"id":80,"name":"Паста «Светофорчики» с сыром","mass":"150 г","cost":450,"note":"","by":0,"g":10,"part":"Основное"},{"id":81,"name":"Куриные наггетсы","mass":"290 г","cost":750,"note":"Картофель фри и кетчуп","by":0,"g":10,"part":"Основное"},{"id":82,"name":"Куриный шашлычок","mass":"200 г","cost":750,"note":"Картофель фри и кетчуп","by":0,"g":10,"part":"Основное"},{"id":83,"name":"Овощи в стаканчике","mass":"145 г","cost":450,"note":"","by":0,"g":10,"part":"Перекус"},{"id":84,"name":"Твистер с курицей","mass":"200 г","cost":690,"note":"","by":0,"g":10,"part":"Перекус"},{"id":85,"name":"Клаб-сэндвич","mass":"250 г","cost":790,"note":"","by":0,"g":10,"part":"Перекус"},{"id":86,"name":"Сырные палочки","mass":"290 г","cost":800,"note":"Картофель фри и кетчуп","by":0,"g":10,"part":"Перекус"},{"id":87,"name":"Цезарёнок с куриным филе","mass":"120 г","cost":540,"note":"","by":0,"g":10,"part":"Перекус"},{"id":88,"name":"Вода «Воргол»","mass":"500 мл","cost":300,"note":"С газом или без газа","by":0,"g":11,"part":""},{"id":89,"name":"Боржоми","mass":"500 мл","cost":450,"note":"С газом","by":0,"g":11,"part":""},{"id":90,"name":"Яблочный фреш","mass":"250 мл","cost":500,"note":"","by":0,"g":11,"part":""},{"id":91,"name":"Апельсиновый фреш","mass":"250 мл","cost":500,"note":"","by":0,"g":11,"part":""},{"id":92,"name":"Грейпфрутовый фреш","mass":"250 мл","cost":500,"note":"","by":0,"g":11,"part":""},{"id":93,"name":"Морковный фреш","mass":"250 мл","cost":450,"note":"","by":0,"g":11,"part":""},{"id":94,"name":"Малиновый лимонад","mass":"400 мл","cost":630,"note":"","by":0,"g":12,"part":""},{"id":95,"name":"Малиновый лимонад","mass":"1000 мл","cost":1150,"note":"","by":0,"g":12,"part":""},{"id":96,"name":"Цитрусовый лимонад","mass":"400 мл","cost":630,"note":"","by":0,"g":12,"part":""},{"id":97,"name":"Лимонад «Тархун»","mass":"400 мл","cost":630,"note":"","by":0,"g":12,"part":""},{"id":98,"name":"Клюквенный морс","mass":"250 мл","cost":180,"note":"","by":0,"g":12,"part":""},{"id":99,"name":"Вишнёвый компот","mass":"250 мл","cost":180,"note":"","by":0,"g":12,"part":""},{"id":100,"name":"Эспрессо","mass":"50 мл","cost":200,"note":"","by":0,"g":13,"part":""},{"id":101,"name":"Американо","mass":"150 мл","cost":250,"note":"","by":0,"g":13,"part":""},{"id":102,"name":"Капучино","mass":"180 мл","cost":310,"note":"","by":0,"g":13,"part":""},{"id":103,"name":"Латте","mass":"200 мл","cost":340,"note":"","by":0,"g":13,"part":""},{"id":104,"name":"Чай «Ассам»","mass":"400 мл","cost":350,"note":"","by":0,"g":13,"part":""},{"id":105,"name":"Какао","mass":"250 мл","cost":600,"note":"На бельгийском шоколаде с маршмеллоу","by":0,"g":13,"part":""},{"id":106,"name":"Мохито без алкоголя","mass":"350 мл","cost":500,"note":"Лайм, спрайт, свит сауэр и свежая мята","by":0,"g":14,"part":""},{"id":107,"name":"Ягодный мохито без алкоголя","mass":"350 мл","cost":530,"note":"Черничный, ежевичный или клубничный","by":0,"g":14,"part":""},{"id":108,"name":"Клубничная маргарита без алкоголя","mass":"250 мл","cost":530,"note":"Морс, клубничный сироп, свит сауэр и свежая клубника","by":0,"g":14,"part":""},{"id":109,"name":"Клюквенный глинтвейн без алкоголя","mass":"250 мл","cost":350,"note":"","by":0,"g":14,"part":""},{"id":110,"name":"Шардоне Le Grand Noir","mass":"125 мл","cost":800,"note":"Белое","by":0,"g":15,"part":"По бокалам"},{"id":111,"name":"Пино Гриджио Casa Sant’Orsola","mass":"125 мл","cost":960,"note":"Белое","by":0,"g":15,"part":"По бокалам"},{"id":112,"name":"Совиньон Блан Misty Cliff","mass":"125 мл","cost":950,"note":"Белое","by":0,"g":15,"part":"По бокалам"},{"id":113,"name":"Freschello Rosato","mass":"125 мл","cost":750,"note":"Розовое","by":0,"g":15,"part":"По бокалам"},{"id":114,"name":"Мерло Bio Bio","mass":"125 мл","cost":750,"note":"Красное","by":0,"g":15,"part":"По бокалам"},{"id":115,"name":"Urban Riesling","mass":"750 мл","cost":5200,"note":"Белое вино, Германия","by":0,"g":15,"part":"Бутылки"},{"id":116,"name":"Moët & Chandon Brut","mass":"750 мл","cost":18200,"note":"Шампанское","by":0,"g":15,"part":"Бутылки"},{"id":117,"name":"Camden Park Shiraz","mass":"750 мл","cost":4100,"note":"Красное вино, Австралия","by":0,"g":15,"part":"Бутылки"},{"id":118,"name":"Мохито с ромом","mass":"350 мл","cost":600,"note":"Тростниковый сахар, содовая, свежая мята и лайм","by":0,"g":16,"part":"Коктейли"},{"id":119,"name":"Дайкири","mass":"120 мл","cost":580,"note":"Ром, сок лайма и сахарный сироп","by":0,"g":16,"part":"Коктейли"},{"id":120,"name":"Мартини Рояль","mass":"250 мл","cost":850,"note":"Мартини Бьянко, просекко и сок лайма","by":0,"g":16,"part":"Коктейли"},{"id":121,"name":"Bayreuther Hell","mass":"300 мл","cost":590,"note":"Светлое разливное","by":0,"g":16,"part":"Пиво"},{"id":122,"name":"Maisel’s","mass":"300 мл","cost":550,"note":"Нефильтрованное разливное","by":0,"g":16,"part":"Пиво"},{"id":123,"name":"Виски Aberfeldy 12 лет","mass":"40 мл","cost":800,"note":"","by":0,"g":16,"part":"Крепкое"},{"id":124,"name":"Джин Beefeater","mass":"40 мл","cost":450,"note":"","by":0,"g":16,"part":"Крепкое"},{"id":125,"name":"Коньяк Hennessy VS","mass":"25 мл","cost":570,"note":"","by":0,"g":16,"part":"Крепкое"}],"names":["Закуски","Салаты","Супы","Горячее","Мангал","Паста","Пицца и хлеб","Гарниры","Десерты","Завтраки","Детям","Вода и соки","Лимонады","Чай и кофе","Без алкоголя","Вино","Бар"],"crops":[[0.016575,0.09047,0.312155,0.25],[0.358195,0.096685,0.641805,0.259669],[0.69337,0.095994,0.974217,0.236878],[0.040516,0.325967,0.313076,0.484116],[0.353591,0.319751,0.637201,0.481354],[0.688766,0.312845,0.973297,0.470304],[0.027624,0.541436,0.309392,0.70511],[0.35267,0.527624,0.64733,0.712707],[0.679558,0.539365,0.977901,0.706492],[0.018416,0.774862,0.313996,0.956492],[0.357274,0.780387,0.635359,0.957873],[0.683241,0.773481,0.966851,0.947514],[0.035912,0.05663,0.322284,0.247928],[0.35175,0.054558,0.650092,0.25],[0.678637,0.062155,0.97698,0.236878],[0.026703,0.292127,0.325967,0.480663],[0.349908,0.299724,0.640884,0.481354],[0.662063,0.289365,0.977901,0.477901],[0.020258,0.518646,0.32965,0.72721],[0.356354,0.53384,0.639963,0.718923],[0.661142,0.520028,0.97698,0.72721],[0.03407,0.769337,0.315838,0.973066],[0.335175,0.757597,0.654696,0.974448],[0.674954,0.787983,0.963168,0.952348],[0.017495,0.047652,0.309392,0.225138],[0.344383,0.044199,0.652855,0.220994],[0.686924,0.043508,0.980663,0.218232],[0.017495,0.296961,0.3186,0.458564],[0.347145,0.286602,0.651934,0.470304],[0.687845,0.30732,0.976059,0.44337],[0.035912,0.531768,0.293738,0.71547],[0.356354,0.525552,0.651934,0.720994],[0.68232,0.542127,0.97698,0.707873],[0.016575,0.763122,0.305709,0.978591],[0.348987,0.786602,0.64825,0.964779],[0.674033,0.779006,0.98895,0.973066],[0.021179,0.05732,0.322284,0.221685],[0.356354,0.05663,0.64733,0.220994],[0.677716,0.051105,0.96593,0.220994],[0.016575,0.308011,0.31768,0.471685],[0.349908,0.305249,0.650092,0.459945],[0.674954,0.311464,0.985267,0.468923],[0.015654,0.558702,0.315838,0.708564],[0.349908,0.549724,0.650092,0.714088],[0.680479,0.552486,0.981584,0.708564],[0.014733,0.796271,0.320442,0.96547],[0.349908,0.793508,0.638122,0.967541],[0.674954,0.808011,0.984346,0.95511],[0.027624,0.058011,0.310313,0.247238],[0.357274,0.063536,0.638122,0.244475],[0.676796,0.062845,0.970534,0.232044],[0.025783,0.298343,0.311234,0.485497],[0.348066,0.314227,0.631676,0.459254],[0.656538,0.292127,0.972376,0.48826],[0.028545,0.542818,0.312155,0.70511],[0.341621,0.54558,0.622468,0.708564],[0.660221,0.531768,0.977901,0.722376],[0.028545,0.78453,0.321363,0.946823],[0.337937,0.781077,0.635359,0.963398],[0.662983,0.787983,0.968692,0.950276],[0.030387,0.060083,0.325046,0.244475],[0.355433,0.049724,0.631676,0.244475],[0.674954,0.072514,0.968692,0.23895],[0.018416,0.298343,0.314917,0.482044],[0.342541,0.301105,0.64733,0.468923],[0.684162,0.290746,0.965009,0.477901],[0.048803,0.560083,0.299263,0.68163],[0.345304,0.529006,0.642726,0.708564],[0.674954,0.526934,0.968692,0.70511],[0.037753,0.790055,0.3186,0.93232],[0.339779,0.773481,0.641805,0.948895],[0.674954,0.78453,0.967772,0.934392]]};
const src={"j14":"assets/14.jpg","j17":"assets/17.jpg","base":"assets/base.webp","l0":"assets/l0.webp","l1":"assets/l1.webp","l2":"assets/l2.webp","l3":"assets/l3.webp","l4":"assets/l4.webp","l5":"assets/l5.webp","logo":"assets/logo.webp","p11":"assets/p11.jpg","p15":"assets/p15.jpg","p17":"assets/p17.jpg","p18":"assets/p18.webp","p19":"assets/p19.webp","p20":"assets/p20.jpg","p22":"assets/p22.jpg","p23":"assets/p23.jpg","p25":"assets/p25.jpg","p26":"assets/p26.jpg","p27":"assets/p27.webp","p30":"assets/p30.jpg","p33":"assets/p33.jpg","p34":"assets/p34.jpg","p35":"assets/p35.jpg","p37":"assets/p37.jpg","p41":"assets/p41.jpg","p48":"assets/p48.webp","p49":"assets/p49.jpg","p64":"assets/p64.jpg","p65":"assets/p65.jpg","p66":"assets/p66.jpg","p75":"assets/p75.jpg","p76":"assets/p76.webp","p8":"assets/p8.jpg","p9":"assets/p9.webp","pizza":"assets/pizza.webp","salmon":"assets/salmon.webp","t11":"assets/t11.webp","t15":"assets/t15.webp","t17":"assets/t17.webp","t18":"assets/t18.webp","t19":"assets/t19.webp","t20":"assets/t20.webp","t22":"assets/t22.webp","t23":"assets/t23.webp","t25":"assets/t25.webp","t26":"assets/t26.webp","t27":"assets/t27.webp","t29":"assets/t29.webp","t30":"assets/t30.webp","t33":"assets/t33.webp","t34":"assets/t34.webp","t35":"assets/t35.webp","t37":"assets/t37.webp","t41":"assets/t41.webp","t48":"assets/t48.webp","t49":"assets/t49.webp","t52":"assets/t52.webp","t64":"assets/t64.webp","t65":"assets/t65.webp","t66":"assets/t66.webp","t75":"assets/t75.webp","t76":"assets/t76.webp","t8":"assets/t8.webp","t9":"assets/t9.webp"};
const root=document.getElementById('pp-flow'),q=s=>root.querySelector(s),box=q('.content'),foot=q('footer'),field=q('input'),find=q('.finder');
const btn=(a,t,id='',cls='',more='')=>'<button type="button" class="control '+cls+'" data-act="'+a+'" data-id="'+id+'" '+more+'>'+t+'</button>';
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
const arrow=icon('M9 5l7 7-7 7'),stack=icon('M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5');
const money=v=>String(v).replace(/(\d)(?=(\d{3})+$)/g,'$1 ')+' ₽';
const cost=(d,num=1)=>(d.by?'от ':'')+money(d.cost*num);
const measure=d=>(d.by?'от ':'')+d.mass+(d.by?' · '+money(d.by)+' за 100 г':'');
const back=t=>btn('back',arrow+t,'','back');
const title=(t,sub='')=>'<div class="split"><h2>'+t+'</h2><span class="count">'+sub+'</span></div>';
root.style.setProperty('--mark','url("'+src.logo+'")');
const initial=()=>({tab:0,group:-1,part:0,search:'',mode:'menu',id:-1,limit:10});
const special=[52,29,18,64,41,48,66,8,27,34,26,75,76,15,35,17,37,49,65,33,19,30,22,9,25,11,20,23].map(i=>menu[i]);
const clean=x=>x.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').replace(/стейк[а-я]*/g,'стейк').replace(/кревет[а-я]*/g,'кревет').replace(/лосос[а-я]*/g,'лосос').replace(/кури[а-я]*/g,'кури').replace(/цыплен[а-я]*/g,'кури').replace(/гриб[а-я]*/g,'гриб').replace(/рыб[а-я]*/g,'рыб').replace(/руккол/g,'рукол').replace(/цу[к]+ини/g,'цукини').replace(/помидор[а-я]*/g,'томат').replace(/томат[а-я]*/g,'томат').trim();
const searchIndex=menu.map(d=>clean([d.name,d.note,d.part,names[d.g],d.g>10?'напитки':'',d.g===10?'детское меню':'',d.id===52?'рукола морепродукты':d.id===29?'рыба':d.id===28?'рыба':d.id===49?'лосось':'',d.layers?.map(r=>r[1]).join(' ')].join(' ')));
let bag={},s=initial(),dispose=()=>{},depth=0;
try{const obj=JSON.parse(sessionStorage.getItem('pp-choice-1')||'{}');
 bag=Object.fromEntries(Object.entries(obj).filter(([id,n])=>menu[id]&&Number.isInteger(n)&&n>0&&n<=99))}catch{}
const save=()=>{try{sessionStorage.setItem('pp-choice-1',JSON.stringify(bag))}catch{}};
const chosen=()=>menu.filter(d=>bag[d.id]);
function total(){
 const all=chosen(),sum=all.reduce((a,d)=>a+bag[d.id]*d.cost,0),num=all.reduce((a,d)=>a+bag[d.id],0),min=all.some(d=>d.by);
 return {sum:(min?'от ':'')+money(sum),num,min};
}
const cache=new Map();
function load(k){
 if(!cache.has(k)){
 const pending=new Promise((res,rej)=>{const a=new Image();a.onload=()=>res(a);a.onerror=rej;a.src=src[k]});
 cache.set(k,pending);pending.catch(()=>cache.delete(k));
 if(cache.size>12)cache.delete(cache.keys().next().value);
 }
 return cache.get(k);
}
async function makeScene(d){
 if(!d.layers){
 const K=['j14','j17','pizza','salmon','base'];
 const a=Object.fromEntries(await Promise.all(K.map(async k=>[k,await load(k)])));
 const scene=kitchen(a,(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return v},Path2D);
 return (ctx,p)=>scene.draw(ctx,d.id===52?0:1,p);
 }
 const keys=[...new Set(d.layers.map(([id])=>id>=72?'pizza':'l'+Math.floor(id/12)))];
 const [pic,layers]=await Promise.all([load(d.photo),Promise.all(keys.map(async k=>[k,await load(k)]))]);
 return layersFor(d,pic,Object.fromEntries(layers),crops);
}
const limited=window.matchMedia('(prefers-reduced-motion: reduce)');
function wire(d,preview){
 const pic=q('.pic'),can=q('canvas'),ctx=can.getContext('2d'),hint=q('.reveal span'),reveal=q('.reveal');
 const ratio=Math.min(3,Math.max(2,window.devicePixelRatio||1));
 can.width=414*ratio;can.height=430*ratio;
 let alive=true,paint,track=1,now=0,dest=0,frame=0,last=0,flight=0,at=-1,intro=0;
 const measureTrack=()=>{track=Math.max(1,document.documentElement.scrollHeight-window.innerHeight)};
 const position=()=>Math.min(1,Math.max(0,window.scrollY/track));
 function put(t){
  const n=Math.max(0,Math.min(1,t/.40,(1-t)/.40));
  const p=limited.matches?Number(n>.56):n;
  if(p!==at&&paint){paint(ctx,p);at=p;can.hidden=false;pic.classList.add('loaded')}
  const words=p>.53?'Собрать блюдо':'Разобрать на ингредиенты';
  if(hint.textContent!==words){hint.textContent=words;reveal.setAttribute('aria-expanded',String(p>.53));pic.setAttribute('aria-label',words)}
  q('.strip i').style.transform='scaleX('+t+')';
  const cue=q('.cue'),cueText=intro?'Листайте вниз':t>.98?'Снова вверх':t>.6?'Собираем блюдо':t>.39?'Листайте, чтобы собрать':'Листайте вниз';if(cue.textContent!==cueText)cue.textContent=cueText;
 }
 // Preview only drives the scene. The full scroll range stays available afterwards.
 function stopIntro(){
  preview=false;cancelAnimationFrame(intro);intro=0;
 }
 function playIntro(){
  if(!preview||limited.matches||position()!==0)return;
  cancelAnimationFrame(frame);frame=0;
  let start;
  function run(t){
   start??=t;
   const elapsed=t-start;
   const u=Math.max(0,Math.min(1,elapsed/540,(1330-elapsed)/510));
   if(elapsed>=1330||limited.matches){stopIntro();now=dest=0;put(0);return}
   now=.4*u*u*(3-2*u);put(now);
   intro=requestAnimationFrame(run);
  }
  intro=requestAnimationFrame(run);
 }
 function tick(t){
  frame=0;const dt=Math.max(6,Math.min(50,t-last));last=t;
  const delta=dest-now;
  now=limited.matches||Math.abs(delta)<.0006?dest:now+Math.sign(delta)*Math.min(Math.abs(delta)*(1-Math.exp(-dt/65)),dt*.00089);
  put(now);if(dest!==now)frame=requestAnimationFrame(tick);
 }
 function follow(){
  if(flight)return;
  dest=position();
  if(preview){if(!dest)return;stopIntro()}
  if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 function resize(){measureTrack();follow()}
 function cancel(){if(preview||flight){stopIntro();cancelAnimationFrame(flight);flight=0;follow()}}
 function toggle(){
  stopIntro();
  cancelAnimationFrame(flight);cancelAnimationFrame(frame);frame=0;
  const from=now,to=now>.21&&now<.79?(position()===0?0:1):.5,started=performance.now();
  const run=t=>{const u=limited.matches?1:Math.max(0,Math.min(1,(t-started)/1060));
   now=dest=from+(to-from)*u*u*(3-2*u);
   window.scrollTo(0,track*now);put(now);if(u<1)flight=requestAnimationFrame(run);else flight=0};
  flight=requestAnimationFrame(run);
 }
 pic.onclick=reveal.onclick=toggle;
 measureTrack();now=dest=position();put(now);
 makeScene(d).then(renderer=>{if(alive){paint=renderer;put(now);playIntro()}}).catch(()=>{if(alive){dispose();hint.textContent='Повторить загрузку';pic.onclick=reveal.onclick=()=>render(window.scrollY,true);q('.cue').textContent='Фото загружается с ошибкой'}});
 const events=[['scroll',follow],['resize',resize],['touchstart',cancel],['wheel',cancel],['keydown',cancel]];
 events.forEach(([ev,fn])=>window.addEventListener(ev,fn,{passive:true}));
 dispose=()=>{alive=false;stopIntro();events.forEach(([ev,fn])=>window.removeEventListener(ev,fn));cancelAnimationFrame(frame);cancelAnimationFrame(flight);paint=null};
}
function row(d,cart=false,waiter=false){
 const count=bag[d.id]||0;
 const meta=[measure(d),d.noDiscount?'Без скидок':'',d.g===10?'Детям':d.g===9?'до 14:00':'',!cart?d.note:''].filter(Boolean).join(' · ');
 const name=(waiter?count+' × ':'')+d.name+'<small>'+meta+(cart?' · '+cost(d,count):'')+'</small>';
 const head=d.photo&&!cart?btn('dish','<span class="thumb"><img loading="lazy" src="'+src['t'+d.id]+'" alt="">'+stack+'</span><span>'+name+'</span>',d.id,'name open'):'<span class="name">'+name+'</span>';
 const ops=waiter?'':cart?'<div class="qty">'+btn('minus','−',d.id,'touch','aria-label="Убрать одну порцию — '+d.name+'"')+'<span>'+count+'</span>'+btn('plus','+',d.id,'touch','aria-label="Добавить порцию — '+d.name+'"')+'</div>':'<div class="price">'+cost(d)+'</div>'+btn(count?'bag':'plus',count?'✓ '+count:'+',d.id,'touch'+(count?' on':''),'aria-label="'+(count?'В выборе — ':'Добавить — ')+d.name+'"');
 return '<div class="line">'+head+ops+'</div>'
}
function list(){
 const term=clean(s.search),searched=!!s.search.trim(),g=s.group;
 let rows=menu.filter(d=>searched?term!==''&&term.split(' ').every(w=>searchIndex[d.id].includes(w)):d.g===g);
 const parts=[...new Set(rows.map(d=>d.part).filter(Boolean))];
 let html=(g===10&&!searched?'':back(searched?'Сбросить поиск':'Все разделы'))+title(searched?'Результаты':names[g],g===9&&!searched?'до 14:00':String(rows.length));
 if(!searched&&parts.length){
  html+='<div class="tools">'+parts.map((p,i)=>btn('part',p,i,'','aria-pressed="'+(s.part===i)+'"')).join('')+'</div>';
  rows=rows.filter(d=>d.part===parts[s.part]);
 }
 if(!rows.length)html+='<p class="empty">Ничего не нашли. Попробуйте другое название или ингредиент.</p>';
 else html+=rows.slice(0,s.limit).map(d=>row(d)).join('');
 if(rows.length>s.limit)html+=btn('more','Показать ещё · '+(rows.length-s.limit),'','more');
 if(g===9&&!searched)html+='<p class="hint">Добавки по 30 г · 250 ₽. Бекон, сыр, томаты, ветчина, шампиньоны или тосты.</p>';
 return html;
}
function cards(all){
 return '<div class="heroes">'+(all?special:special.slice(0,4)).map(d=>btn('dish','<div class="shot"><img loading="lazy" alt="" src="'+src['t'+d.id]+'">'+stack+'</div><strong>'+d.name.replace('Пицца «Дары моря»','Дары моря')+'</strong><small>'+d.mass+' · '+cost(d)+(d.noDiscount?' · Без скидок':'')+'</small>',d.id)).join('')+'</div>';
}
function home(){
 const groups=s.tab===2?[11,12,13,14,15,16]:[0,1,2,3,4,5,6,7,8,9];
 const html='<div class="cats">'+groups.map(i=>btn('cat','<span>'+names[i]+(i===9?'<small>до 14:00</small>':'')+'</span>'+arrow,i)).join('')+'</div>';
 if(s.tab===2)return html+'<p class="hint">Здесь представлены избранные напитки. Полную барную и винную карту можно попросить у официанта.</p>';
 return '<div class="overview">'+html+'<div class="highlights"><div class="cap"><h3>Блюда в деталях</h3>'+btn('gallery','Все '+special.length+arrow,'','galleryLink')+'</div>'+cards(false)+'</div></div>';
}
function detail(d){
 const alt=d.layers?d.layers.map((v,i)=>i?v[1].toLowerCase():v[1]).join(', '):d.note;
 return '<div class="dishTop">'+back('К меню')+'<div class="steps">'+btn('prev',arrow,'','before','aria-label="Предыдущее блюдо"')+'<span>'+(special.indexOf(d)+1)+' / '+special.length+'</span>'+btn('next',arrow,'','','aria-label="Следующее блюдо"')+'</div></div>'+
 '<button type="button" class="pic" aria-label="Разобрать на ингредиенты"><img class="fallback" alt="'+d.name+'" src="'+src[d.photo]+'"><canvas hidden role="img" aria-label="'+alt+'"></canvas></button>'+
 '<div class="solo"><div class="strip"><i></i></div><div class="meters"><span>'+names[d.g]+' · '+d.mass+'</span><span class="cue">Листайте вниз</span></div>'+title(d.name)+'<p class="hint">'+(d.note||alt)+(d.noDiscount?' · Без скидок':'')+'</p></div>'+
 '<button class="reveal" type="button" aria-expanded="false">'+stack+'<span>Разобрать на ингредиенты</span>'+arrow+'</button>'
}
function render(y=0,preview=false){
 dispose();dispose=()=>{};
 const {num,sum,min}=total(),normal=s.mode==='menu',wait=s.mode==='waiter',dish=s.mode==='dish';
 document.body.classList.toggle('viewing',dish);
 const b=q('.bag b');b.textContent=num;b.classList.toggle('filled',num>0);
 find.hidden=!normal;if(field.value!==s.search)field.value=s.search;
 root.querySelectorAll('nav button').forEach((a,i)=>a.setAttribute('aria-pressed',String(!s.search&&s.tab===i)));
 let html='',action='';
 if(normal||s.mode==='gallery'){
  html=normal?(s.search.trim()||s.group>=0?list():home()):back('Все разделы')+title('Блюда в деталях',special.length)+'<div class="album">'+cards(true)+'</div>';
  if(num)action=btn('bag','<span>Мой выбор · '+num+'</span><span>'+sum+'</span>','','foot');
 }else if(dish){
  const d=menu[s.id];html=detail(d);action=btn('add','<span>'+(bag[d.id]?'Ещё одну порцию':'В мой выбор')+'</span><span>'+cost(d)+'</span>',d.id,'foot');
 }else{
  html=back(wait?'Изменить выбор':'Вернуться в меню')+title(wait?'Для официанта':'Мой выбор',num?num+' шт.':'');
  if(!num)html+='<p class="empty">Пока ничего не выбрано. Нажмите «+» рядом с блюдом, чтобы добавить его сюда.</p>';
  else{
   html+=chosen().map(d=>row(d,true,wait)).join('')+'<div class="subtotal split"><span>Итого</span><strong>'+sum+'</strong></div>';
   if(min)html+='<p class="hint">Для весовых блюд учтена минимальная порция. Сумма зависит от фактического веса.</p>';
   html+='<p class="hint">'+(wait?'Покажите этот экран официанту.':'Заказ принимает официант. Список сохранён в этой вкладке.')+'</p>';
   if(!wait)action=btn('waiter','<span>Показать официанту</span>'+arrow,'','foot');
  }
 }
 box.innerHTML=html;foot.innerHTML=action;foot.hidden=!action;
 document.title=(dish?menu[s.id].name:wait?'Для официанта':s.mode==='bag'?'Мой выбор':'Меню')+' — Поместье-Парк';
 window.scrollTo(0,y);if(dish)wire(menu[s.id],preview);
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
const stamp=()=>({pp:1,s,depth,y:window.scrollY});
const remember=()=>history.replaceState(stamp(),'');
function visit(state,replace=false){
 if(!replace){remember();depth++}s=state;
 history[replace?'replaceState':'pushState']({...stamp(),y:0},'');render(0,s.mode==='dish');
}
function goBack(){if(depth>0)history.back();else visit(initial(),true)}
window.addEventListener('popstate',e=>{const h=e.state;if(!h?.pp)return;depth=h.depth;s=h.s;render(h.y)});
root.addEventListener('click',e=>{
 const a=e.target.closest('button[data-act]');if(!a)return;
 const id=Number(a.dataset.id),op=a.dataset.act;
 if(op==='tab'||op==='home'){visit({...initial(),tab:id,group:id===1?10:-1},s.mode==='menu'&&!s.search&&(s.group<0||s.group===10));return}
 if(op==='back'){
  if(s.search&&s.mode==='menu'){s.search='';s.limit=10;render();remember()}else goBack();return
 }
 if(op==='bag'){if(s.mode==='bag'||s.mode==='waiter')goBack();else visit({...s,mode:'bag'});return}
 if(op==='cat'){visit({...s,group:id,part:0,limit:10});return}
 if(op==='part'){s.part=id;s.limit=10;render();remember();return}
 if(op==='dish'){visit({...s,mode:'dish',id});return}
 if(op==='gallery'||op==='waiter'){visit({...s,mode:op});return}
 if(op==='next'||op==='prev'){
 const idx=special.findIndex(x=>x.id===s.id);visit({...s,id:special[(idx+special.length+(op==='next'?1:-1))%special.length].id},true);return
 }
 if(op==='more'){s.limit+=10;render(window.scrollY);return}
 if(op==='plus'||op==='minus'||op==='add'){
  const v=Math.min(99,(bag[id]||0)+(op==='minus'?-1:1));if(v<=0)delete bag[id];else bag[id]=v;
  save();if(op==='add')goBack();else render(window.scrollY);
 }
});
field.addEventListener('input',()=>{s.search=field.value;s.limit=10;render();remember()});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.activeElement!==field)goBack()});
if(history.state?.pp){depth=history.state.depth;s=history.state.s;render(history.state.y)}else{render();remember()}

})();
