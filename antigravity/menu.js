(()=>{
"use strict";
// One continuous stack in camera space. The surface and side order never move.
function antigravity(plate,texture){
 const shapes=[
  [8,0,606,282,'Булочка',-.886,-.031,-.018],
  [8,287,580,179,'Сыр',-.62,.026,.014],
  [8,471,570,183,'Котлета из|мраморной|говядины',-.515,-.023,-.01],
  [8,659,576,139,'Томаты',-.393,.022,.021],
  [8,803,628,148,'Листья салата',-.315,-.014,-.012],
  [8,956,562,199,'Булочка',-.158,.007,.004]
 ];
 const blend=(a,b,t)=>a+(b-a)*t;
 const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 function shadow(c,x,y,rx,ry,opacity){
  c.save();c.translate(x,y);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba(19,5,0,'+opacity+')');g.addColorStop(.59,'rgba(22,5,0,'+opacity*.77+')');g.addColorStop(1,'#18070000');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 let backdrop,lastSize;
 function render(c,p,wide=false,clock=0){
  const cv=c.canvas,W=390,H=cv.height*W/cv.width,scale=cv.width/W;
  const floor=H-(wide?Math.max(88,103*W/(cv.clientWidth||390)):55);
  const top=wide?14:19;
  const tower=floor-top;
  const baseWidth=Math.min(232,tower*.77);
  const expanded=Math.min(201,tower*(wide?.561:.495));
  const midX=133;
  const progress=ease(p);
  const size=blend(baseWidth,expanded,progress);

  const key=cv.width+'x'+cv.height+'/'+floor;
  if(key!==lastSize){
   lastSize=key;backdrop=document.createElement('canvas');backdrop.width=cv.width;backdrop.height=cv.height;
   const b=backdrop.getContext('2d');b.scale(scale,scale);
   b.fillStyle='#160f0c';b.fillRect(0,0,W,H);
   const ratio=Math.max(wide?.30:.348,floor/1220);
   b.drawImage(plate,0,floor-1220*ratio,W,1402*ratio);
   const wash=b.createLinearGradient(0,0,0,H);
   wash.addColorStop(0,wide?'#160f0c24':'#160f0cf0');wash.addColorStop(.08,'#160f0c00');
   wash.addColorStop((floor-15)/H,'#160f0c00');
   wash.addColorStop(Math.min(1,(floor+(wide?34:54))/H),wide?'#19120ee8':'#160f0c');
   wash.addColorStop(1,wide?'#19120e':'#160f0c');b.fillStyle=wash;b.fillRect(0,0,W,H);
  }
  c.save();c.drawImage(backdrop,0,0);c.scale(scale,scale);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  const step=Math.PI;
  const poses=[];
  // Heights of the front faces, measured from the photographed burger.
  const heights=wide?[.40,.224,.243,.153,.17,.27]:[.444,.25,.276,.164,.186,.302];
  const air=(tower-expanded*heights.reduce((s,n)=>s+n,0))/6.65;
  let y=top;
  for(let i=0;i<6;i++){
   const [sx,sy,sw,sh,name,from,tilt,drift]=shapes[i];
   const u=ease((p-.024*i)/(.856+.004*i));
   const arc=Math.sin(step*u);
   const depth=[.03,-.01,.012,-.018,.006,0][i]*arc;
   const w=blend(baseWidth,expanded,u)*sw/606*(1+depth);
   const h=blend(baseWidth*sh/606*(i===2?.86:1),expanded*heights[i],u)*(1+depth);
   const center=y+heights[i]*expanded/2;
   const hover=clock&&progress>.7?Math.sin(clock*.002+i*.89)*ease((p-.7)/.3):0;
   const py=blend(floor+baseWidth*from,center,u)-arc*(7-i*.9)+hover*1.35;
   const x=midX+(drift*u+tilt*arc*1.3)*size+hover*1.35;
   poses.push({sx,sy,sw,sh,name,x,py,w,h,angle:tilt*(u+arc*.75)+hover*.003,u});
   y+=expanded*heights[i]+air*(i===1?.69:i===2?1.26:1);
  }
  const last=poses[5],lift=Math.max(0,floor-last.py-last.h/2);
  shadow(c,midX+3,floor-2,last.w*.62+lift*.48,last.w*.094+lift*.23,.84-progress*.23);
  shadow(c,midX,floor-1,last.w*.47,12,.85*(1-progress));
  for(let i=5;i>=0;i--){
   const {sx,sy,sw,sh,x,py,w,h,angle,u}=poses[i];
   if(i===1)drawMelt(c,poses[1],poses[2],p);
   c.save();c.translate(x,py);c.rotate(angle);
   if(i<5){
    c.shadowColor='rgba(16,3,0,'+(.78*(1-u))+')';
    c.shadowBlur=scale*(3+7*u);c.shadowOffsetY=scale*(2+u*2);
   }
   c.drawImage(texture,sx,sy,sw,sh,-w/2,-h/2,w,h);c.restore();
  }
  if(!wide&&p>.56){
   const a=ease((p-.56)/.38);
   const falloff=c.createLinearGradient(196,0,W,0);
   falloff.addColorStop(0,'#0e070300');falloff.addColorStop(.45,'#0e070395');falloff.addColorStop(1,'#120a05cc');
   c.save();c.globalAlpha=a;c.fillStyle=falloff;c.fillRect(0,0,W,H);c.restore();
   for(let i=0;i<6;i++){
    const o=poses[i],appear=ease((p-.56-.036*i)/.25);
    const lines=o.name.split('|'),tx=266,ty=o.py;
    c.save();c.globalAlpha=appear;c.translate(0,ty);
    c.fillStyle='#f8d296';c.strokeStyle='#e7c796';c.lineWidth=.85;
    c.beginPath();c.arc(241,0,2.1,0,Math.PI*2);c.fill();
    c.beginPath();c.moveTo(241,0);c.lineTo(241+18*appear,0);c.stroke();
    c.font='500 15px -apple-system, Arial, sans-serif';c.textBaseline='middle';
    c.fillStyle='#fff4e2';c.shadowColor='#080401';c.shadowBlur=5*scale;
    lines.forEach((v,j)=>c.fillText(v,tx+6*(1-appear),17*(j-(lines.length-1)/2),117));
    c.restore();
   }
  }
  c.restore();
 }
 function drawMelt(c,a,b,p){
  // A thinning bridge stays attached to the patty until the cheese releases.
  const x=a.x+.043*a.w,y=a.py+a.h*.16;
  const edge=b.py-b.h*.41;
  if(edge<=y||p>=.74)return;
  const stretch=ease((p-.39)/.27),release=ease((p-.63)/.11);
  const end=blend(edge,y,release);
  const tip=x+(b.x-a.x)*.10,neck=blend(y,end,.62);
  const top=4.5-a.u*2,waist=2.4*(1-stretch)+.51;
  c.save();c.globalAlpha=(1-release)*ease((edge-y)/5);
  const gold=c.createLinearGradient(x-top,y,x+top,y);
  gold.addColorStop(0,'#bf5502');gold.addColorStop(.36,'#ffc635');gold.addColorStop(.66,'#fba609');gold.addColorStop(1,'#ac4500');
  c.fillStyle=gold;c.beginPath();c.moveTo(x-top,y);
  c.bezierCurveTo(x-top,neck,x-waist,y,x-waist,neck);
  c.quadraticCurveTo(tip-waist,end,tip-top*.8,end+1);
  c.quadraticCurveTo(tip,end+2,tip+top*.8,end+1);
  c.quadraticCurveTo(tip+waist,end, x+waist,neck);
  c.bezierCurveTo(x+waist,y,x+top,neck,x+top,y);
  c.fill();c.restore();
 }
 return render;
}

// Fixed base layer. Only the food and its captions participate in the timeline.
const servingIndex={8:8,9:9,11:10,15:3,17:11,18:12,19:13,20:3,22:3,23:14,25:4,26:4,27:7,29:0,30:3,33:14,34:15,35:0,37:16,39:2,40:1,41:5,48:13,49:3,52:6,64:17,65:17,66:18,75:19,76:18};
const trayBoxes=[[31,22,254,195],[372,27,284,184],[705,49,284,176],[1049,16,290,198],[26,250,268,195],[356,265,312,188],[722,246,260,203],[1049,248,265,181],[20,489,282,176],[350,479,329,192],[720,470,267,208],[1052,479,274,185],[40,706,246,194],[369,701,276,201],[708,704,285,202],[1055,708,268,196],[16,943,294,180],[353,946,302,164],[696,948,309,176],[1051,937,286,198]];
function serviceLayer(id,trays,stone,wide=false,H=430,bottom=0){
 const W=wide?390:414,unit=wide?2:2.5;
 const layer=document.createElement('canvas');
 layer.width=W*unit;layer.height=Math.round(H*unit);
 const c=layer.getContext('2d');c.scale(unit,unit);
 const k=servingIndex[id],[x,y,w,h]=trayBoxes[k];
 const short=wide?(H-bottom):H;
 const tall=[4,7,11,12,13,15].includes(k),board=[1,2,5,6,9,16].includes(k);
 const tw=wide?(board?155:138)*(Math.min(1.24,short/220)):(board?216:196);
 const th=Math.min(wide?short*.285:90,tw*(h/w)*(tall?.68:.54));
 const px=wide?W/2:122,py=short-th/2-(wide?5:12);
 const wash=c.createRadialGradient(W*.36,H*.38,0,W*.4,H*.44,H*.75);
 wash.addColorStop(0,'#55321f');wash.addColorStop(.72,'#211510');wash.addColorStop(1,'#160f0c');
 c.fillStyle=wash;c.fillRect(0,0,W,H);
 const top=py-th*1.95;
 c.save();c.globalAlpha=.88;c.drawImage(stone,0,0,W,H);c.restore();
 const shade=c.createLinearGradient(0,0,0,H);
 const at=(val,color)=>shade.addColorStop(Math.max(0,Math.min(1,val/H)),color);
 at(0,wide?'#1c130fd6':'#160f0c');
 if(!wide)at(72,'#21130ed6');
 at(top,'#241610e0');at(py-th*.8,'#25160fde');at(py,'#26171048');
 at(py+th*.35,'#20130d4d');at(short+(wide?20:0),wide?'#19120edc':'#160f0c');at(H,wide?'#19120e':'#160f0c');
 c.fillStyle=shade;c.fillRect(0,0,W,H);
 c.save();c.shadowColor='#080401cf';c.shadowBlur=unit*6;c.shadowOffsetX=unit*3;c.shadowOffsetY=unit*4;
 c.drawImage(trays,x-2,y-2,w+4,h+4,px-tw/2,py-th/2,tw,th);c.restore();
 return layer;
}
function pizzaCrust(base){
 const crust=document.createElement('canvas');crust.width=806;crust.height=598;
 const c=crust.getContext('2d');
 c.translate(-145,-43);
 c.clip(new Path2D('M153 357 C147 201 334 51 550 48 C770 43 940 183 942 357 C945 518 782 627 584 633 C368 638 164 535 153 357Z'));
 c.drawImage(base,0,0,1122,1402);return crust;
}
function lemonSlice(photo){
 const lemon=document.createElement('canvas');lemon.width=216;lemon.height=192;
 const c=lemon.getContext('2d');c.translate(-173,-256);
 c.clip(new Path2D('M176 323 C180 264 224 248 281 267 C344 287 391 338 384 385 C381 425 331 448 284 444 C218 440 174 378 176 323Z'));
 c.drawImage(photo,0,0,1200,800);return lemon;
}

function kitchen(assets,make,Path,stage){
 const W=414,H=430, pi=Math.PI;
 const clamp=t=>Math.max(0,Math.min(1,t));
 const mix=(a,b,t)=>a+(b-a)*t;
 const step=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
 const curve=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(2.85-1.85*u)};
 const P=assets.pizza,S=assets.salmon,A=assets.base;
 const docs=[
  {name:'Дары моря',price:'1 740 ₽',category:'Пицца',mass:'400 г',info:'Страчателла, цукини, лосось, креветки и кальмар.',alt:'Пицца «Дары моря» на круглой деревянной доске', labels:[[42,'Рукола'],[98,'Креветки'],[151,'Лосось'],[201,'Кальмар'],[256,'Цукини'],[311,'Страчателла'],[378,'Основа пиццы']]},
  {name:'Лосось на гриле',price:'2 300 ₽',category:'Горячие блюда',mass:'315 г',info:'Крем из тыквы, устричные грибы, огурец и соус унаги.',alt:'Лосось на гриле с кремом из тыквы на светлой тарелке',labels:[[65,'Лосось на гриле'],[156,'Огурец'],[231,'Устричные грибы'],[296,'Соус унаги'],[368,'Крем из тыквы'],[418,'Лимон']]}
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
 const piece=(im)=>({im,box:[0,0,im.width,im.height]});
 const fish=piece(fillet);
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
   [pizza([787,730,720,244]),5,598,373,568,122,309,151,-1],
   [piece(pizzaCrust(A)),6,594,385,800,122,378,170,0]
  ],
  [
   [fish,0,562,405,310,123,65,150,-40],
   [salmon([104,92,473,422]),1,459,423,124,121,156,87,-8],
   [salmon([675,95,490,458]),2,683,333,141,129,231,84,9],
   [salmon([651,744,550,421]),3,809,425,191,120,295,75,6],
   [salmon([23,753,578,402]),4,520,457,320,139,368,109,0],
   [piece(lemonSlice(source[1])),5,280,350,215,122,418,63,0]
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
  const t=step(.49+.028*j,.79+.028*j,p);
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
  c.drawImage(stage,0,0,W,H);
  const [cx,cy]=center[n],z=scale[n];
  if(p<.31){
   c.save();c.globalAlpha=1-step(.01,.31,p);c.drawImage(dishes[n],0,0,W,H);c.restore();
  }
  if(p>.0001){
   const L=items[n],gap=316/docs[n].labels.length;
   const target=row=>n===1?[45,104,155,203,251,301][row]:8+gap*(row+.5);
   for(let j=L.length-1;j>=0;j--){
    const [s,row,ox,oy,ow,ex,ey,ew,deg]=L[j];
    const f=n===1&&row===0,offset=.025*row+(j%3)*.008;
    const v=curve(.01+offset,.757+offset,p);
    const fade=f?step(0,.04,p):step(.028+.006*row,.217+.014*row,p);
    let a=W/2+(ox-cx)*z,b=H/2+(oy-cy)*z;
    const arc=Math.sin(pi*v),flourish=(row%2?-1:1)*arc;
    const X=mix(a,ex,v)+flourish*(7+j%4),Y=mix(b,target(row)+(ey-docs[n].labels[row][0])*v*.65,v)-arc*(16+(j%4)*4);
    let sw=mix(ow*z,ew*(n===1?[.64,.58,.58,.7,.92,.78][row]:[.67,.85,.85,.92,.8,.8,.9][row]),v)*(1+arc*.085);
    let sh=sw*s.box[3]/s.box[2];
    if(n===1&&row===4)sh*=mix(1,.52,v);
    if(!n&&row===6)sh*=mix(1,.34,v);
    const turn=deg*v+flourish*(f?2:6);
    display(c,s,X,Y,sw,sh,turn,fade,step(.09,.5,p)*.85);
   }
   docs[n].labels.forEach(([cy,title],i)=>label(c,target(i),title,i,p,n));
  }
  c.restore();
 }
 return {draw,docs,step,W,H,dishes};
}

// Clip the two steak presentations in their original photographic coordinates.
const steakParts=[
 [438,274,232,185,'M447 338Q449 294 504 287Q563 270 615 288Q656 295 663 331L662 374Q657 435 611 448Q568 459 519 430Q475 422 451 395Z'],
 [700,364,170,145,'M707 422C712 348 851 355 848 429C844 475 829 502 774 502Q720 502 709 444Z'],
 [833,345,154,144,'M848 440Q853 408 843 393C867 327 982 347 980 411Q976 491 899 479Q858 478 848 440Z'],
 [593,270,484,347,'M601 454Q604 428 628 401Q631 363 603 368L585 338L608 340Q621 338 636 314L672 304Q702 285 806 285Q862 285 921 279Q984 278 1011 326L1045 387L1065 417L1060 458Q1091 492 1054 492L1029 493L989 525L955 518L961 543L936 563L887 559L881 536L869 547L869 565L852 590L823 602L774 599L742 607L683 598L657 553L641 542L627 507Z'],
 [475,330,160,156,'M481 420Q481 385 501 390Q499 365 529 361Q542 313 596 350L605 365Q625 365 629 400L611 418L602 458Q573 488 552 471Q535 490 503 471L495 448Q478 445 481 420Z'],
 [400,100,240,223,'M409 181C413 82 630 78 631 176L625 227Q603 312 525 312Q444 313 421 237Z'],
 [1000,536,282,219,'M1010 621C1017 520 1224 517 1249 627Q1258 737 1143 741Q1011 742 1010 621Z']
];
function clippedPart(photo,id){
 const [x,y,w,h,outline]=steakParts[-id-1];
 const layer=document.createElement('canvas');layer.width=w;layer.height=h;
 const c=layer.getContext('2d');c.translate(-x,-y);
 c.clip(new Path2D(outline));c.drawImage(photo,0,0);
 return layer;
}
function layersFor(d,photo,images,crops,partsOnly=false,bg){
 const W=414,H=430;
 const earlier=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
 const blend=(a,b,t)=>a+(b-a)*t;
 const items=d.layers.map(([id,text,cx,cy],i)=>{
  const pic=id<0?clippedPart(photo,id):id>=72?images.pizza:images['l'+Math.floor(id/12)];
  const clip=id===72?[796,99,714,212]:id===73?[808,415,684,224]:id===74?[39,449,696,165]:null;
  const [l,t,r,b]=id<0?[0,0,1,1]:clip?[clip[0]/1536,clip[1]/1024,(clip[0]+clip[2])/1536,(clip[1]+clip[3])/1024]:crops[id];
  const box=[l*pic.width,t*pic.height,(r-l)*pic.width,(b-t)*pic.height];
  const n=d.layers.length,block=309/n;
  let w=Math.min([-2,-3,-6,-7].includes(id)?94:175,block*.84*box[2]/box[3]),h=w*box[3]/box[2];
  let dx=122,dy=9+block*(i+.5);
  return {pic,box,text,x:207+(cx-50)*4.65,y:215+(cy-50)*3.1,dx,dy,w,h};
 });
 if(partsOnly)return items;
 const panel=document.createElement('canvas');panel.width=1242;panel.height=1290;
 const pen=panel.getContext('2d');pen.scale(3,3);
 const full=[11,41,37,48,9,26,27,25,64,76,19].includes(d.id)?427:[18,17,8,64].includes(d.id)?494:463;
 pen.fillStyle='#160f0c';pen.fillRect(0,0,W,H);
 pen.drawImage(photo,(W-full)/2,(H-full/1.5)/2,full,full/1.5);
 const g=pen.createLinearGradient(0,(H-full/1.5)/2,0,(H+full/1.5)/2);
 for(const [k,v] of [[0,1],[.018,.85],[.08,.22],[.17,0],[.83,0],[.92,.22],[.982,.85],[1,1]])g.addColorStop(k,'rgba(22,15,12,'+v+')');
 pen.fillStyle=g;pen.fillRect(0,0,W,H);
 return function render(ctx,p){
  ctx.save();const z=ctx.canvas.width/W;ctx.scale(z,ctx.canvas.height/H);
  ctx.drawImage(bg,0,0,W,H);
  if(p<.31){
   ctx.save();ctx.globalAlpha=1-earlier(.01,.31,p);ctx.drawImage(panel,0,0,W,H);ctx.restore();
  }
  if(p>.003)items.forEach(({pic,box,text,x,y,dx,dy,w,h},i)=>{
   const st=.016*i,t=earlier(st,.78+st,p),alpha=earlier(.045+st,.375+st,p),arc=Math.sin(t*Math.PI);
   const rot=(i%2?1:-1)*.12*arc;
   const size=blend(.63,1,t)+arc*.055;
   ctx.save();ctx.globalAlpha=alpha;ctx.translate(blend(x,dx,t)+arc*((i%2?20:-15)),blend(y,dy,t)-arc*(12+i*3));ctx.rotate(rot);ctx.scale(size,size);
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

const {food:menu,names,crops}={"food":[{"id":0,"name":"Артишоки в масле","mass":"30 гр","cost":390,"note":"","by":0,"g":1,"part":"","printed":"Артишоки в масле","order":6},{"id":1,"name":"Томаты вяленые","mass":"30 гр","cost":270,"note":"","by":0,"g":1,"part":"","printed":"Томаты вяленые","order":7},{"id":2,"name":"Прошутто","mass":"30 гр","cost":410,"note":"","by":0,"g":1,"part":"","printed":"Прошутто","order":8},{"id":3,"name":"Хамон из утиной грудки","mass":"30 гр","cost":360,"note":"","by":0,"g":1,"part":"","printed":"Хамон из утиной грудки","order":9},{"id":4,"name":"Чоризо","mass":"30 гр","cost":310,"note":"","by":0,"g":1,"part":"","printed":"Чоризо","order":10},{"id":5,"name":"Пармезан","mass":"30 гр","cost":430,"note":"","by":0,"g":1,"part":"","printed":"Пармезан","order":11},{"id":6,"name":"Гигантские оливки/маслины","mass":"60 гр","cost":380,"note":"","by":0,"g":1,"part":"","printed":"Гигантские оливки/маслины","order":12},{"id":7,"name":"Тар-тар из лосося","mass":"240 гр","cost":1490,"note":"","by":0,"g":2,"part":"","printed":"Тар-тар из лосося","order":13},{"id":8,"name":"Капрезе","mass":"280 гр","cost":1270,"note":"","by":0,"g":2,"part":"","photo":"p8","printed":"Капрезе","order":14,"layers":[[2,"Базилик",51,42],[1,"Моцарелла",50,50],[0,"Томаты",55,55]]},{"id":9,"name":"Антипасти","mass":"195 гр","cost":1490,"note":"прошутто, чоризо, пармезан, вяленые томаты, оливки","by":0,"g":2,"part":"","photo":"p9","printed":"Антипасти (прошутто, чоризо, пармезан, вяленые томаты, оливки)","order":15,"layers":[[36,"Прошутто",53,43],[37,"Чоризо",37,56],[38,"Пармезан",47,50],[39,"Вяленые томаты",64,42],[40,"Оливки",55,47]]},{"id":10,"name":"Торетто из тунца с мясом камчатского краба и соусом унаги","mass":"150 гр","cost":1790,"note":"","by":0,"g":2,"part":"","printed":"Торетто из тунца с мясом камчатского краба и соусом унаги","order":16},{"id":11,"name":"Закуска под водку","mass":"650 гр","cost":2490,"note":"сельдь, соленья, сало, картофель, черри, лосось с/с, язык","by":0,"g":2,"part":"","photo":"p11","printed":"Закуска под водку (сельдь, соленья, сало, картофель, черри, лосось с/с, язык)","order":17,"layers":[[41,"Сельдь",31,62],[42,"Соленья",53,40],[43,"Сало",25,46],[27,"Картофель",42,30],[10,"Черри",76,40],[44,"Слабосолёный лосось",58,69],[45,"Язык",72,55]]},{"id":12,"name":"Запеченный сыр «Халуми» с трюфельным медом","mass":"240 гр","cost":1190,"note":"","by":0,"g":4,"part":"","printed":"Запеченный сыр «Халуми» с трюфельным медом","order":27},{"id":13,"name":"Авокадо гриль","mass":"225 гр","cost":1370,"note":"тигровые креветки, соус спайси","by":0,"g":4,"part":"","printed":"Авокадо гриль, тигровые креветки, соус спайси","order":28},{"id":14,"name":"Жульен с креветками и лесными грибами","mass":"180 гр","cost":1290,"note":"","by":0,"g":4,"part":"","printed":"Жульен с креветками и лесными грибами","order":29},{"id":15,"name":"Креветки «Пиль-Пиль»","mass":"240 гр","cost":1390,"note":"","by":0,"g":4,"part":"","photo":"p15","printed":"Креветки «Пиль-Пиль»","order":30,"layers":[[72,"Креветки",49,56],[11,"Лимон",52,48],[9,"Тосты",65,32]]},{"id":16,"name":"Салат с кальмаром и брокколи","mass":"200 гр","cost":1090,"note":"","by":0,"g":3,"part":"","printed":"Салат с кальмаром и брокколи","order":18},{"id":17,"name":"Цезарь с тигровыми креветками","mass":"200 гр","cost":1290,"note":"","by":0,"g":3,"part":"","photo":"p17","printed":"Цезарь с тигровыми креветками","order":19,"layers":[[8,"Пармезан",54,49],[72,"Тигровые креветки",35,49],[10,"Черри",50,65],[9,"Тосты",65,49],[7,"Листья салата",54,45]]},{"id":18,"name":"Цезарь с нежной куриной грудкой","mass":"230 гр","cost":950,"note":"","by":0,"g":3,"part":"","photo":"p18","printed":"Цезарь с нежной куриной грудкой","order":20,"layers":[[8,"Пармезан",49,50],[60,"Куриная грудка",52,70],[10,"Черри",72,41],[9,"Тосты",26,28],[7,"Листья салата",54,36]]},{"id":19,"name":"Салат с ростбифом и печеным картофелем","mass":"200 гр","cost":1390,"note":"","by":0,"g":3,"part":"","photo":"p19","printed":"Салат с ростбифом и печеным картофелем","order":21,"layers":[[24,"Ростбиф",54,48],[10,"Черри",34,60],[27,"Печёный картофель",65,55]]},{"id":20,"name":"Салат из свежих сезонных овощей с рукколой и крымским луком","mass":"260 гр","cost":890,"note":"","by":0,"g":3,"part":"","photo":"p20","printed":"Салат из свежих сезонных овощей с рукколой и крымским луком","order":22,"layers":[[70,"Рукола",50,40],[4,"Крымский лук",45,52],[3,"Огурцы",55,55],[0,"Томаты",46,61]]},{"id":21,"name":"Большой овощной салат","mass":"600 гр","cost":2100,"note":"","by":0,"g":3,"part":"","printed":"Большой овощной салат","order":23},{"id":22,"name":"Хрустящие баклажаны с узбекскими томатами и сливочным сыром","mass":"280 гр","cost":970,"note":"","by":0,"g":3,"part":"","photo":"p22","printed":"Хрустящие баклажаны с узбекскими томатами и сливочным сыром","order":24,"layers":[[68,"Сливочный сыр",51,46],[67,"Хрустящие баклажаны",48,54],[0,"Узбекские томаты",58,54]]},{"id":23,"name":"Салат «Шопский»","mass":"170 гр","cost":890,"note":"","by":0,"g":3,"part":"","photo":"p23","printed":"Салат «Шопский»","order":25,"layers":[[6,"Сыр",51,46],[0,"Томаты",42,56],[3,"Огурцы",49,54],[5,"Сладкий перец",56,60]]},{"id":24,"name":"Салат «Месклам» с куриной печенью и белыми грибами","mass":"175 гр","cost":1080,"note":"","by":0,"g":3,"part":"","printed":"Салат «Месклам» с куриной печенью и белыми грибами","order":26},{"id":25,"name":"Борщ с телятиной","mass":"470 гр","cost":790,"note":"деревенская сметана, сало","by":0,"g":6,"part":"","photo":"p25","printed":"Борщ с телятиной, деревенская сметана, сало","order":36,"layers":[[55,"Сметана",74,52],[43,"Сало",59,75],[46,"Телятина",43,50],[22,"Борщ",41,44]]},{"id":26,"name":"Уха «Поместье»","mass":"400 гр","cost":1340,"note":"из трех видов рыб с расстегаем","by":0,"g":6,"part":"","photo":"p26","printed":"Уха «Поместье» из трех видов рыб с расстегаем","order":37,"layers":[[21,"Расстегай",76,68],[23,"Яйцо",44,55],[20,"Уха из трёх видов рыб",40,45]]},{"id":27,"name":"Том-ям","mass":"500 гр","cost":1280,"note":"тигровые креветки, кальмары, грибы шитаки","by":0,"g":6,"part":"","photo":"p27","printed":"Том-ям, тигровые креветки, кальмары, грибы шитаки","order":38,"noDiscount":true,"layers":[[72,"Тигровые креветки",38,44],[73,"Кальмары",46,53],[17,"Шиитаке",52,43],[19,"Рис",76,65],[18,"Бульон том-ям",40,55]]},{"id":28,"name":"Дикий сибас","mass":"240 гр","cost":1890,"note":"крем-пюре из цветной капусты, авокадо, апельсиновое масло","by":0,"g":9,"part":"","printed":"Дикий сибас, крем-пюре из цветной капусты, авокадо, апельсиновое масло","order":54,"noDiscount":true},{"id":29,"name":"Лосось на гриле","mass":"315 гр","cost":2300,"note":"крем из тыквы, устричные грибы, огурец, соус Унаги","by":0,"g":9,"part":"","photo":"j17","printed":"Лосось на гриле, крем из тыквы, устричные грибы, огурец, соус Унаги","order":55,"noDiscount":true},{"id":30,"name":"Котлета из трех видов рыб","mass":"190 гр","cost":1270,"note":"припущенный шпинат, икра палтуса","by":0,"g":9,"part":"","photo":"p30","printed":"Котлета из трех видов рыб, припущенный шпинат, икра палтуса","order":56,"layers":[[66,"Икра палтуса",49,45],[65,"Котлета из трёх видов рыб",51,52],[32,"Припущенный шпинат",48,60]]},{"id":31,"name":"Командорский кальмар","mass":"100 гр","cost":790,"note":"","by":0,"g":9,"part":"","printed":"Командорский кальмар","order":63},{"id":32,"name":"Бургер авторский","mass":"460 гр","cost":1390,"note":"котлета из мраморной говядины, картофель фри","by":0,"g":9,"part":"","printed":"Бургер авторский, котлета из мраморной говядины, картофель фри","photo":"p32","order":58,"layers":[[80,"Булочка",36,36],[81,"Сыр",36,51],[82,"Котлета из мраморной говядины",36,55],[83,"Томаты",36,60],[84,"Листья салата",36,64],[85,"Булочка",36,71],[86,"Картофель фри и соус",70,48]]},{"id":33,"name":"Бефстроганов из мраморной говядины","mass":"350 гр","cost":1390,"note":"картофельное пюре, лук фри","by":0,"g":9,"part":"","photo":"p33","printed":"Бефстроганов из мраморной говядины, картофельное пюре, лук фри","order":60,"layers":[[25,"Бефстроганов из говядины",53,49],[26,"Картофельное пюре",44,58]]},{"id":34,"name":"Телячьи щечки","mass":"370 гр","cost":1340,"note":"картофельное пюре, соус демиглас","by":0,"g":9,"part":"","photo":"p34","printed":"Телячьи щечки, картофельное пюре, соус демиглас","order":61,"layers":[[28,"Телячьи щёчки",48,43],[29,"Соус демиглас",65,54],[26,"Картофельное пюре",43,62]]},{"id":35,"name":"Пеппер-стейк из мраморной вырезки «Prime»","mass":"290 гр","cost":3900,"note":"припущенный шпинат, перечный соус","by":0,"g":9,"part":"","photo":"p35","printed":"Пеппер-стейк из мраморной вырезки «Prime», припущенный шпинат, перечный соус","order":62,"noDiscount":true,"layers":[[31,"Перечный соус",52,53],[30,"Мраморная вырезка",50,44],[32,"Припущенный шпинат",46,61]]},{"id":36,"name":"Котлеты из курицы","mass":"300 гр","cost":890,"note":"картофельное пюре, чесночный соус","by":0,"g":9,"part":"","printed":"Котлеты из курицы, картофельное пюре, чесночный соус","order":57},{"id":37,"name":"Цыпленок фермерский «Тапака»","mass":"330 гр","cost":1490,"note":"","by":0,"g":9,"part":"","photo":"p37","printed":"Цыпленок фермерский «Тапака»","order":59,"noDiscount":true,"layers":[[35,"Цыплёнок «Тапака»",52,52],[47,"Соус",34,26],[10,"Черри",70,33]]},{"id":38,"name":"Рубленная куриная котлета","mass":"300 гр","cost":990,"note":"картофельное пюре, помидоры чери","by":0,"g":9,"part":"","printed":"Рубленная куриная котлета, картофельное пюре, помидоры чери","order":64},{"id":39,"name":"Филе Миньон","mass":"250 гр","cost":5225,"note":"из мраморной говяжьей вырезки «Prime»","by":2090,"g":8,"part":"Стейки","printed":"Филе Миньон из мраморной говяжьей вырезки «Prime»","photo":"p39","order":46,"noDiscount":true,"layers":[[-1,"Филе Миньон",46,46],[-2,"Соус",65,55],[-3,"Соль",76,59]]},{"id":40,"name":"Стейк Рибай","mass":"300 гр","cost":5970,"note":"из мраморной говядины «Prime»","by":1990,"g":8,"part":"Стейки","printed":"Стейк Рибай из мраморной говядины «Prime»","photo":"p40","order":47,"noDiscount":true,"layers":[[-4,"Стейк Рибай",54,43],[-5,"Чеснок",36,41],[-6,"Тёмный соус",34,20],[-7,"Красный соус",76,66]]},{"id":41,"name":"Корейка ягненка","mass":"330 гр","cost":2790,"note":"","by":0,"g":8,"part":"Стейки","photo":"p41","printed":"Корейка ягненка","order":48,"noDiscount":true,"layers":[[33,"Корейка ягнёнка",47,48],[34,"Овощи на гриле",67,61],[47,"Соус",27,38]]},{"id":42,"name":"Курица","mass":"150/100/50 гр","cost":890,"note":"","by":0,"g":8,"part":"Шашлык","printed":"Курица","order":49},{"id":43,"name":"Свинина","mass":"150/100/50 гр","cost":890,"note":"","by":0,"g":8,"part":"Шашлык","printed":"Свинина","order":50},{"id":44,"name":"Баранина","mass":"150/100/50 гр","cost":1390,"note":"","by":0,"g":8,"part":"Шашлык","printed":"Баранина","order":51},{"id":45,"name":"Курица","mass":"150/100/50 гр","cost":820,"note":"","by":0,"g":8,"part":"Люля-кебаб","printed":"Курица","order":52},{"id":46,"name":"Баранина","mass":"150/100/50 гр","cost":1270,"note":"","by":0,"g":8,"part":"Люля-кебаб","printed":"Баранина","order":53},{"id":47,"name":"Спагетти «Арабиатта»","mass":"280 гр","cost":990,"note":"сыр страчателла, земля из маслин","by":0,"g":5,"part":"","printed":"Спагетти «Арабиатта», сыр страчателла, земля из маслин","order":31},{"id":48,"name":"Черные спагетти с морепродуктами","mass":"380 гр","cost":1690,"note":"соус сливочный Биск","by":0,"g":5,"part":"","photo":"p48","printed":"Черные спагетти с морепродуктами, соус сливочный Биск","order":32,"layers":[[72,"Креветки",52,35],[13,"Мидии",33,44],[73,"Кальмары",54,52],[12,"Чёрные спагетти",48,55],[14,"Сливочный биск",62,65]]},{"id":49,"name":"Паста «Аль Сальмоне»","mass":"275 гр","cost":1490,"note":"сливочно-томатный соус","by":0,"g":5,"part":"","photo":"p49","printed":"Паста «Аль Сальмоне», сливочно-томатный соус","order":33,"layers":[[74,"Лосось",51,46],[15,"Паста",48,53],[16,"Сливочно-томатный соус",54,60]]},{"id":50,"name":"Спагетти «Карбонара»","mass":"250 гр","cost":990,"note":"","by":0,"g":5,"part":"","printed":"Спагетти «Карбонара»","order":34},{"id":51,"name":"Спагетти Алио Олио","mass":"300 гр","cost":790,"note":"","by":0,"g":5,"part":"","printed":"Спагетти Алио Олио","order":35},{"id":52,"name":"Пицца «Дары моря»","mass":"400 гр","cost":1740,"note":"страчателла, цуккини, лосось, креветки, кальмар","by":0,"g":7,"part":"","photo":"j14","printed":"Пицца «Дары моря», страчателла, цуккини лосось, креветки, кальмар","order":43},{"id":53,"name":"Пицца «Маргарита»","mass":"400 гр","cost":990,"note":"","by":0,"g":7,"part":"","printed":"Пицца «Маргарита»","order":39},{"id":54,"name":"Пицца «Пепперони»","mass":"400 гр","cost":1080,"note":"","by":0,"g":7,"part":"","printed":"Пицца «Пепперони»","order":40},{"id":55,"name":"Пицца «Четыре сыра»","mass":"400 гр","cost":1390,"note":"","by":0,"g":7,"part":"","printed":"Пицца «Четыре сыра»","order":41},{"id":56,"name":"Пицца «Прошутто э фунги»","mass":"400 гр","cost":1490,"note":"","by":0,"g":7,"part":"","printed":"Пицца «Прошутто э фунги»","order":42},{"id":57,"name":"Фокачча","mass":"120 гр","cost":590,"note":"(на выбор: пармезан, соус песто, узбекские томаты)","by":0,"g":7,"part":"","printed":"Фокачча (на выбор: пармезан, соус песто, узбекские томаты)","order":44},{"id":58,"name":"Хлебная корзина","mass":"200 гр","cost":550,"note":"","by":0,"g":7,"part":"","printed":"Хлебная корзина","order":45},{"id":59,"name":"Жареный картофель с вешенками","mass":"200 гр","cost":690,"note":"","by":0,"g":10,"part":"","printed":"Жареный картофель с вешенками","order":65},{"id":60,"name":"Овощи на гриле","mass":"165 гр","cost":590,"note":"","by":0,"g":10,"part":"","printed":"Овощи на гриле","order":66},{"id":61,"name":"Батат фри с пармезаном","mass":"150 гр","cost":590,"note":"","by":0,"g":10,"part":"","printed":"Батат фри с пармезаном","order":67},{"id":62,"name":"Картофель чери","mass":"170 гр","cost":450,"note":"","by":0,"g":10,"part":"","printed":"Картофель чери","order":68},{"id":63,"name":"Картофель фри с кетчупом","mass":"100/50 гр","cost":540,"note":"","by":0,"g":10,"part":"","printed":"Картофель фри с кетчупом","order":69},{"id":64,"name":"Шоколадный фондан","mass":"230 гр","cost":850,"note":"вишневое рагу, ванильное мороженое","by":0,"g":11,"part":"","photo":"p64","printed":"Шоколадный фондан, вишневое рагу, ванильное мороженое","order":70,"layers":[[49,"Ванильное мороженое",66,51],[50,"Вишнёвое рагу",31,55],[48,"Шоколадный фондан",49,46]]},{"id":65,"name":"Домашний яблочный пирог","mass":"200 гр","cost":850,"note":"ананасовая карамель, ванильное мороженое","by":0,"g":11,"part":"","photo":"p65","printed":"Домашний яблочный пирог, ананасовая карамель, ванильное мороженое","order":71,"layers":[[49,"Ванильное мороженое",59,45],[52,"Ананасовая карамель",50,60],[51,"Яблочный пирог",45,51]]},{"id":66,"name":"Блинчики","mass":"200 гр","cost":750,"note":"крем-сыр маскарпоне, клубничный соус","by":0,"g":11,"part":"","photo":"p66","printed":"Блинчики, крем-сыр маскарпоне, клубничный соус","order":72,"layers":[[58,"Клубничный соус",54,50],[57,"Маскарпоне",49,50],[56,"Блинчики",43,55]]},{"id":67,"name":"Понакота","mass":"165 гр","cost":690,"note":"соус из манго, клубника","by":0,"g":11,"part":"","printed":"Понакота, соус из манго, клубника","order":73},{"id":68,"name":"Медовик","mass":"150 гр","cost":690,"note":"","by":0,"g":11,"part":"","printed":"Медовик","order":74},{"id":69,"name":"Маковый торт","mass":"150 гр","cost":590,"note":"","by":0,"g":11,"part":"","printed":"Маковый торт","order":75},{"id":70,"name":"Торт Наполеон","mass":"250 гр","cost":730,"note":"","by":0,"g":11,"part":"","printed":"Торт Наполеон","order":76},{"id":71,"name":"Мороженое/сорбеты в ассортименте","mass":"50 гр","cost":350,"note":"","by":0,"g":11,"part":"","printed":"Мороженое/сорбеты в ассортименте","order":77},{"id":72,"name":"Шакшука с чиабаттой","mass":"320 гр","cost":870,"note":"","by":0,"g":0,"part":"","printed":"Шакшука с чиабаттой","order":0},{"id":73,"name":"Глазунья из двух яиц","mass":"150 гр","cost":450,"note":"","by":0,"g":0,"part":"","printed":"Глазунья из двух яиц","order":1},{"id":74,"name":"Омлет","mass":"150 гр","cost":430,"note":"","by":0,"g":0,"part":"","printed":"Омлет","order":2},{"id":75,"name":"Бриошь","mass":"240 гр","cost":870,"note":"яйцо пашот, авокадо, голландский соус","by":0,"g":0,"part":"","photo":"p75","printed":"Бриошь, яйцо пашот, авокадо, голландский соус","order":4,"layers":[[64,"Голландский соус",67,41],[62,"Яйцо пашот",65,45],[63,"Авокадо",40,53],[61,"Бриошь",35,59]]},{"id":76,"name":"Сырники","mass":"200 гр","cost":690,"note":"джем, сметана","by":0,"g":0,"part":"","photo":"p76","printed":"Сырники, джем, сметана","order":5,"layers":[[54,"Джем",74,48],[55,"Сметана",53,45],[53,"Сырники",44,53]]},{"id":77,"name":"Борщик","mass":"290 гр","cost":390,"note":"","by":0,"g":12,"part":"","printed":"Борщик","order":81},{"id":78,"name":"Суп куриный «АБВГДЕЙКА»","mass":"250 гр","cost":550,"note":"","by":0,"g":12,"part":"","printed":"Суп куриный «АБВГДЕЙКА»","order":82},{"id":79,"name":"Пельмешки «Робин Бобин»","mass":"250 гр","cost":650,"note":"","by":0,"g":12,"part":"","printed":"Пельмешки «Робин Бобин»","order":83},{"id":80,"name":"Паста «Светофорчики» с сыром","mass":"150 гр","cost":450,"note":"","by":0,"g":12,"part":"","printed":"Паста «Светофорчики» с сыром","order":84},{"id":81,"name":"Куриные наггетсы","mass":"290 гр","cost":750,"note":"картофель фри, кетчуп","by":0,"g":12,"part":"","printed":"Куриные наггетсы, картофель фри, кетчуп","order":85},{"id":82,"name":"Куриный шашлычок","mass":"200 гр","cost":750,"note":"картофель фри, кетчуп","by":0,"g":12,"part":"","printed":"Куриный шашлычок, картофель фри, кетчуп","order":87},{"id":83,"name":"Овощи в стаканчике","mass":"145 гр","cost":450,"note":"","by":0,"g":12,"part":"","printed":"Овощи в стаканчике","order":78},{"id":84,"name":"Твистер с курицей","mass":"200 гр","cost":690,"note":"","by":0,"g":12,"part":"","printed":"Твистер с курицей","order":79},{"id":85,"name":"Клаб сэндвич","mass":"250 гр","cost":790,"note":"","by":0,"g":12,"part":"","printed":"Клаб сэндвич","order":80},{"id":86,"name":"Сырные палочки","mass":"290 гр","cost":800,"note":"картофель фри, кетчуп","by":0,"g":12,"part":"","printed":"Сырные палочки, картофель фри, кетчуп","order":86},{"id":87,"name":"Цезаренок с нежным куриным филе","mass":"120 гр","cost":540,"note":"","by":0,"g":12,"part":"","printed":"Цезаренок с нежным куриным филе","order":88},{"id":88,"name":"Вода «Воргол»","mass":"500 мл","cost":300,"note":"С газом или без газа","by":0,"g":13,"part":"","archived":true},{"id":89,"name":"Боржоми","mass":"500 мл","cost":450,"note":"С газом","by":0,"g":13,"part":"","archived":true},{"id":90,"name":"Яблочный фреш","mass":"250 мл","cost":500,"note":"","by":0,"g":13,"part":"","archived":true},{"id":91,"name":"Апельсиновый фреш","mass":"250 мл","cost":500,"note":"","by":0,"g":13,"part":"","archived":true},{"id":92,"name":"Грейпфрутовый фреш","mass":"250 мл","cost":500,"note":"","by":0,"g":13,"part":"","archived":true},{"id":93,"name":"Морковный фреш","mass":"250 мл","cost":450,"note":"","by":0,"g":13,"part":"","archived":true},{"id":94,"name":"Малиновый лимонад","mass":"400 мл","cost":630,"note":"","by":0,"g":14,"part":"","archived":true},{"id":95,"name":"Малиновый лимонад","mass":"1000 мл","cost":1150,"note":"","by":0,"g":14,"part":"","archived":true},{"id":96,"name":"Цитрусовый лимонад","mass":"400 мл","cost":630,"note":"","by":0,"g":14,"part":"","archived":true},{"id":97,"name":"Лимонад «Тархун»","mass":"400 мл","cost":630,"note":"","by":0,"g":14,"part":"","archived":true},{"id":98,"name":"Клюквенный морс","mass":"250 мл","cost":180,"note":"","by":0,"g":14,"part":"","archived":true},{"id":99,"name":"Вишнёвый компот","mass":"250 мл","cost":180,"note":"","by":0,"g":14,"part":"","archived":true},{"id":100,"name":"Эспрессо","mass":"50 мл","cost":200,"note":"","by":0,"g":15,"part":"","archived":true},{"id":101,"name":"Американо","mass":"150 мл","cost":250,"note":"","by":0,"g":15,"part":"","archived":true},{"id":102,"name":"Капучино","mass":"180 мл","cost":310,"note":"","by":0,"g":15,"part":"","archived":true},{"id":103,"name":"Латте","mass":"200 мл","cost":340,"note":"","by":0,"g":15,"part":"","archived":true},{"id":104,"name":"Чай «Ассам»","mass":"400 мл","cost":350,"note":"","by":0,"g":15,"part":"","archived":true},{"id":105,"name":"Какао","mass":"250 мл","cost":600,"note":"На бельгийском шоколаде с маршмеллоу","by":0,"g":15,"part":"","archived":true},{"id":106,"name":"Мохито без алкоголя","mass":"350 мл","cost":500,"note":"Лайм, спрайт, свит сауэр и свежая мята","by":0,"g":16,"part":"","archived":true},{"id":107,"name":"Ягодный мохито без алкоголя","mass":"350 мл","cost":530,"note":"Черничный, ежевичный или клубничный","by":0,"g":16,"part":"","archived":true},{"id":108,"name":"Клубничная маргарита без алкоголя","mass":"250 мл","cost":530,"note":"Морс, клубничный сироп, свит сауэр и свежая клубника","by":0,"g":16,"part":"","archived":true},{"id":109,"name":"Клюквенный глинтвейн без алкоголя","mass":"250 мл","cost":350,"note":"","by":0,"g":16,"part":"","archived":true},{"id":110,"name":"Шардоне Le Grand Noir","mass":"125 мл","cost":800,"note":"Белое","by":0,"g":17,"part":"По бокалам","archived":true},{"id":111,"name":"Пино Гриджио Casa Sant’Orsola","mass":"125 мл","cost":960,"note":"Белое","by":0,"g":17,"part":"По бокалам","archived":true},{"id":112,"name":"Совиньон Блан Misty Cliff","mass":"125 мл","cost":950,"note":"Белое","by":0,"g":17,"part":"По бокалам","archived":true},{"id":113,"name":"Freschello Rosato","mass":"125 мл","cost":750,"note":"Розовое","by":0,"g":17,"part":"По бокалам","archived":true},{"id":114,"name":"Мерло Bio Bio","mass":"125 мл","cost":750,"note":"Красное","by":0,"g":17,"part":"По бокалам","archived":true},{"id":115,"name":"Urban Riesling","mass":"750 мл","cost":5200,"note":"Белое вино, Германия","by":0,"g":17,"part":"Бутылки","archived":true},{"id":116,"name":"Moët & Chandon Brut","mass":"750 мл","cost":18200,"note":"Шампанское","by":0,"g":17,"part":"Бутылки","archived":true},{"id":117,"name":"Camden Park Shiraz","mass":"750 мл","cost":4100,"note":"Красное вино, Австралия","by":0,"g":17,"part":"Бутылки","archived":true},{"id":118,"name":"Мохито с ромом","mass":"350 мл","cost":600,"note":"Тростниковый сахар, содовая, свежая мята и лайм","by":0,"g":18,"part":"Коктейли","archived":true},{"id":119,"name":"Дайкири","mass":"120 мл","cost":580,"note":"Ром, сок лайма и сахарный сироп","by":0,"g":18,"part":"Коктейли","archived":true},{"id":120,"name":"Мартини Рояль","mass":"250 мл","cost":850,"note":"Мартини Бьянко, просекко и сок лайма","by":0,"g":18,"part":"Коктейли","archived":true},{"id":121,"name":"Bayreuther Hell","mass":"300 мл","cost":590,"note":"Светлое разливное","by":0,"g":18,"part":"Пиво","archived":true},{"id":122,"name":"Maisel’s","mass":"300 мл","cost":550,"note":"Нефильтрованное разливное","by":0,"g":18,"part":"Пиво","archived":true},{"id":123,"name":"Виски Aberfeldy 12 лет","mass":"40 мл","cost":800,"note":"","by":0,"g":18,"part":"Крепкое","archived":true},{"id":124,"name":"Джин Beefeater","mass":"40 мл","cost":450,"note":"","by":0,"g":18,"part":"Крепкое","archived":true},{"id":125,"name":"Коньяк Hennessy VS","mass":"25 мл","cost":570,"note":"","by":0,"g":18,"part":"Крепкое","archived":true},{"id":126,"g":0,"part":"","printed":"Дополнение: бекон, сыр, томаты, ветчина, шампиньоны, тосты","mass":"30 гр","cost":250,"by":0,"name":"Дополнение: бекон, сыр, томаты, ветчина, шампиньоны, тосты","note":"","order":3},{"card":1,"group":"Пиво","part":"Разливное","name":"Bayreuther Hell","note":"Светлое · Германия · 4,9%","alias":"","ru":"","mass":"300 мл","cost":590,"key":0,"id":127,"g":13,"by":0,"order":89},{"card":1,"group":"Пиво","part":"Разливное","name":"Bayreuther Hell","note":"Светлое · Германия · 4,9%","alias":"","ru":"","mass":"500 мл","cost":880,"key":0,"id":128,"g":13,"by":0,"order":90},{"card":1,"group":"Пиво","part":"Разливное","name":"Maisel’s","note":"Нефильтрованное · Германия · 5,1%","alias":"","ru":"","mass":"300 мл","cost":550,"key":2,"id":129,"g":13,"by":0,"order":91},{"card":1,"group":"Пиво","part":"Разливное","name":"Maisel’s","note":"Нефильтрованное · Германия · 5,1%","alias":"","ru":"","mass":"500 мл","cost":820,"key":2,"id":130,"g":13,"by":0,"order":92},{"card":1,"group":"Пиво","part":"Разливное","name":"Abbe Blonde","note":"Светлый эль · Россия · 6,6%","alias":"","ru":"","mass":"330 мл","cost":450,"key":4,"id":131,"g":13,"by":0,"order":93},{"card":1,"group":"Пиво","part":"Разливное","name":"Abbe Blonde","note":"Светлый эль · Россия · 6,6%","alias":"","ru":"","mass":"500 мл","cost":550,"key":4,"id":132,"g":13,"by":0,"order":94},{"card":1,"group":"Пиво","part":"Бутылочное","name":"Kristoffel Dark","note":"Тёмное · Бельгия · 6%","alias":"","ru":"","mass":"330 мл","cost":600,"key":6,"id":133,"g":13,"by":0,"order":95},{"card":1,"group":"Пиво","part":"Бутылочное","name":"Kristoffel Blonde","note":"Светлое · Бельгия · 6%","alias":"","ru":"","mass":"330 мл","cost":600,"key":7,"id":134,"g":13,"by":0,"order":96},{"card":1,"group":"Пиво","part":"Бутылочное","name":"Maisel’s","note":"Германия · 5,1%","alias":"","ru":"","mass":"500 мл","cost":700,"key":8,"id":135,"g":13,"by":0,"order":97},{"card":1,"group":"Пиво","part":"Безалкогольное","name":"Maisel’s","note":"Германия","alias":"","ru":"","mass":"500 мл","cost":690,"key":9,"id":136,"g":13,"by":0,"order":98},{"card":1,"group":"Пиво","part":"Безалкогольное","name":"Brainstorm APA","note":"Россия","alias":"","ru":"","mass":"500 мл","cost":400,"key":10,"id":137,"g":13,"by":0,"order":99},{"card":1,"group":"Пиво","part":"Безалкогольное","name":"El Capulco","note":"Россия","alias":"","ru":"","mass":"400 мл","cost":400,"key":11,"id":138,"g":13,"by":0,"order":100},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Яблочный","note":"","alias":"","ru":"","mass":"250 мл","cost":500,"key":12,"id":139,"g":14,"by":0,"order":101},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Грейпфрутовый","note":"","alias":"","ru":"","mass":"250 мл","cost":500,"key":13,"id":140,"g":14,"by":0,"order":102},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Апельсиновый","note":"","alias":"","ru":"","mass":"250 мл","cost":500,"key":14,"id":141,"g":14,"by":0,"order":103},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Ананасовый","note":"","alias":"","ru":"","mass":"250 мл","cost":1200,"key":15,"id":142,"g":14,"by":0,"order":104},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Морковный","note":"","alias":"","ru":"","mass":"250 мл","cost":450,"key":16,"id":143,"g":14,"by":0,"order":105},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Сельдереевый","note":"","alias":"","ru":"","mass":"250 мл","cost":550,"key":17,"id":144,"g":14,"by":0,"order":106},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Томатно-морковно-сельдереевый","note":"","alias":"","ru":"","mass":"250 мл","cost":700,"key":18,"id":145,"g":14,"by":0,"order":107},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Апельсиново-морковный","note":"","alias":"","ru":"","mass":"250 мл","cost":500,"key":19,"id":146,"g":14,"by":0,"order":108},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Гранатовый","note":"","alias":"","ru":"","mass":"250 мл","cost":1200,"key":20,"id":147,"g":14,"by":0,"order":109},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Киви","note":"","alias":"","ru":"","mass":"250 мл","cost":550,"key":21,"id":148,"g":14,"by":0,"order":110},{"card":1,"group":"Свежевыжатые соки","part":"","name":"Апельсиново-грейфрутово-лимонный","note":"","alias":"","ru":"","mass":"250 мл","cost":550,"key":22,"id":149,"g":14,"by":0,"order":111},{"card":1,"group":"Безалкогольные коктейли","part":"","name":"Мохито","note":"Лайм, спрайт, свит сауэр, свежая мята","alias":"","ru":"","mass":"350 мл","cost":500,"key":23,"id":150,"g":15,"by":0,"order":112},{"card":1,"group":"Безалкогольные коктейли","part":"","name":"Мохито ягодный","note":"На выбор черничный, ежевичный, клубничный","alias":"","ru":"","mass":"350 мл","cost":530,"key":24,"id":151,"g":15,"by":0,"order":113},{"card":1,"group":"Безалкогольные коктейли","part":"","name":"Маргарита клубничная","note":"Морс, клубничный сироп, свит сауэр, свежая клубника","alias":"","ru":"","mass":"250 мл","cost":530,"key":25,"id":152,"g":15,"by":0,"order":114},{"card":1,"group":"Безалкогольные коктейли","part":"","name":"Пина колада","note":"Ананасовый сок, сливки, кокосовый сироп, взбитые сливки","alias":"","ru":"","mass":"420 мл","cost":550,"key":26,"id":153,"g":15,"by":0,"order":115},{"card":1,"group":"Безалкогольные коктейли","part":"","name":"Голубая лагуна","note":"Спрайт, сироп блю курасао, лаймовый сироп","alias":"","ru":"","mass":"250 мл","cost":500,"key":27,"id":154,"g":15,"by":0,"order":116},{"card":1,"group":"Молочные коктейли","part":"","name":"Клубничный","note":"","alias":"","ru":"","mass":"420 мл","cost":550,"key":28,"id":155,"g":16,"by":0,"order":117},{"card":1,"group":"Молочные коктейли","part":"","name":"Шоколадный","note":"","alias":"","ru":"","mass":"420 мл","cost":550,"key":29,"id":156,"g":16,"by":0,"order":118},{"card":1,"group":"Молочные коктейли","part":"","name":"Ванильный","note":"","alias":"","ru":"","mass":"420 мл","cost":550,"key":30,"id":157,"g":16,"by":0,"order":119},{"card":1,"group":"Молочные коктейли","part":"","name":"Черничный","note":"","alias":"","ru":"","mass":"420 мл","cost":550,"key":31,"id":158,"g":16,"by":0,"order":120},{"card":1,"group":"Молочные коктейли","part":"","name":"Ежевичный","note":"","alias":"","ru":"","mass":"420 мл","cost":550,"key":32,"id":159,"g":16,"by":0,"order":121},{"card":1,"group":"Молочные коктейли","part":"","name":"Лесная фея, ягодный","note":"","alias":"","ru":"","mass":"420 мл","cost":600,"key":33,"id":160,"g":16,"by":0,"order":122},{"card":1,"group":"Вода","part":"","name":"San Benedetto","note":"Сан Бенедетто · С газом, без газа","alias":"","ru":"","mass":"250 мл","cost":400,"key":34,"id":161,"g":17,"by":0,"order":123},{"card":1,"group":"Вода","part":"","name":"San Benedetto","note":"Сан Бенедетто · С газом, без газа","alias":"","ru":"","mass":"750 мл","cost":850,"key":34,"id":162,"g":17,"by":0,"order":124},{"card":1,"group":"Вода","part":"","name":"San Benedetto","note":"Сан Бенедетто","alias":"","ru":"","mass":"330 мл","cost":350,"key":36,"id":163,"g":17,"by":0,"order":125},{"card":1,"group":"Вода","part":"","name":"Воргол","note":"С газом, без газа","alias":"Vorgol","ru":"","mass":"500 мл","cost":300,"key":37,"id":164,"g":17,"by":0,"order":126},{"card":1,"group":"Вода","part":"","name":"Боржоми","note":"С газом","alias":"Borjomi","ru":"","mass":"500 мл","cost":450,"key":38,"id":165,"g":17,"by":0,"order":127},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад тархун","note":"","alias":"","ru":"","mass":"400 мл","cost":630,"key":39,"id":166,"g":18,"by":0,"order":128},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад тархун","note":"","alias":"","ru":"","mass":"1000 мл","cost":1150,"key":39,"id":167,"g":18,"by":0,"order":129},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад малиновый","note":"","alias":"","ru":"","mass":"400 мл","cost":630,"key":41,"id":168,"g":18,"by":0,"order":130},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад малиновый","note":"","alias":"","ru":"","mass":"1000 мл","cost":1150,"key":41,"id":169,"g":18,"by":0,"order":131},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад цитрусовый","note":"","alias":"","ru":"","mass":"400 мл","cost":630,"key":43,"id":170,"g":18,"by":0,"order":132},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад цитрусовый","note":"","alias":"","ru":"","mass":"1000 мл","cost":1150,"key":43,"id":171,"g":18,"by":0,"order":133},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад тропический","note":"","alias":"","ru":"","mass":"400 мл","cost":630,"key":45,"id":172,"g":18,"by":0,"order":134},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад тропический","note":"","alias":"","ru":"","mass":"1000 мл","cost":1150,"key":45,"id":173,"g":18,"by":0,"order":135},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад вишнёвый","note":"","alias":"","ru":"","mass":"400 мл","cost":630,"key":47,"id":174,"g":18,"by":0,"order":136},{"card":1,"group":"Домашние напитки","part":"","name":"Лимонад вишнёвый","note":"","alias":"","ru":"","mass":"1000 мл","cost":1150,"key":47,"id":175,"g":18,"by":0,"order":137},{"card":1,"group":"Домашние напитки","part":"","name":"Морс клюквенный","note":"","alias":"","ru":"","mass":"250 мл","cost":180,"key":49,"id":176,"g":18,"by":0,"order":138},{"card":1,"group":"Домашние напитки","part":"","name":"Компот из вишни","note":"","alias":"","ru":"","mass":"250 мл","cost":180,"key":50,"id":177,"g":18,"by":0,"order":139},{"card":1,"group":"Домашние напитки","part":"","name":"Компот из сухофруктов","note":"","alias":"","ru":"","mass":"250 мл","cost":140,"key":51,"id":178,"g":18,"by":0,"order":140},{"card":1,"group":"Домашние напитки","part":"","name":"Манго-маракуйя","note":"","alias":"лимонад","ru":"","mass":"400 мл","cost":630,"key":52,"id":179,"g":18,"by":0,"order":141},{"card":1,"group":"Домашние напитки","part":"","name":"Манго-маракуйя","note":"","alias":"лимонад","ru":"","mass":"1000 мл","cost":1150,"key":52,"id":180,"g":18,"by":0,"order":142},{"card":1,"group":"Напитки","part":"","name":"Кока-Кола","note":"","alias":"Coca-Cola","ru":"","mass":"330 мл","cost":400,"key":54,"id":181,"g":19,"by":0,"order":143},{"card":1,"group":"Напитки","part":"","name":"Кока-Кола Зеро","note":"","alias":"Coca-Cola Zero","ru":"","mass":"330 мл","cost":400,"key":55,"id":182,"g":19,"by":0,"order":144},{"card":1,"group":"Напитки","part":"","name":"Спрайт","note":"","alias":"Sprite","ru":"","mass":"330 мл","cost":400,"key":56,"id":183,"g":19,"by":0,"order":145},{"card":1,"group":"Напитки","part":"","name":"Фанта","note":"","alias":"Fanta","ru":"","mass":"330 мл","cost":400,"key":57,"id":184,"g":19,"by":0,"order":146},{"card":1,"group":"Напитки","part":"","name":"Тоник","note":"","alias":"Tonic","ru":"","mass":"250 мл","cost":350,"key":58,"id":185,"g":19,"by":0,"order":147},{"card":1,"group":"Напитки","part":"","name":"Соки «Рич» в ассортименте","note":"","alias":"Rich","ru":"","mass":"200 мл","cost":300,"key":59,"id":186,"g":19,"by":0,"order":148},{"card":1,"group":"Напитки","part":"","name":"Энергетический напиток","note":"","alias":"","ru":"","mass":"250 мл","cost":450,"key":60,"id":187,"g":19,"by":0,"order":149},{"card":1,"group":"Согревающие напитки","part":"Безалкогольный глинтвейн","name":"Глинтвейн клюквенный","note":"","alias":"","ru":"","mass":"250 мл","cost":350,"key":61,"id":188,"g":20,"by":0,"order":150},{"card":1,"group":"Согревающие напитки","part":"Безалкогольный глинтвейн","name":"Глинтвейн клюквенный","note":"","alias":"","ru":"","mass":"400 мл","cost":530,"key":61,"id":189,"g":20,"by":0,"order":151},{"card":1,"group":"Согревающие напитки","part":"Безалкогольный глинтвейн","name":"Глинтвейн вишнёвый","note":"","alias":"","ru":"","mass":"250 мл","cost":350,"key":63,"id":190,"g":20,"by":0,"order":152},{"card":1,"group":"Согревающие напитки","part":"Безалкогольный глинтвейн","name":"Глинтвейн вишнёвый","note":"","alias":"","ru":"","mass":"400 мл","cost":530,"key":63,"id":191,"g":20,"by":0,"order":153},{"card":1,"group":"Кофе","part":"","name":"Ристретто","note":"","alias":"","ru":"","mass":"25 мл","cost":200,"key":65,"id":192,"g":21,"by":0,"order":154},{"card":1,"group":"Кофе","part":"","name":"Эспрессо","note":"","alias":"","ru":"","mass":"50 мл","cost":200,"key":66,"id":193,"g":21,"by":0,"order":155},{"card":1,"group":"Кофе","part":"","name":"Двойной эспрессо","note":"","alias":"","ru":"","mass":"100 мл","cost":330,"key":67,"id":194,"g":21,"by":0,"order":156},{"card":1,"group":"Кофе","part":"","name":"Эспрессо без кофеина","note":"","alias":"","ru":"","mass":"50 мл","cost":250,"key":68,"id":195,"g":21,"by":0,"order":157},{"card":1,"group":"Кофе","part":"","name":"Американо","note":"","alias":"","ru":"","mass":"150 мл","cost":250,"key":69,"id":196,"g":21,"by":0,"order":158},{"card":1,"group":"Кофе","part":"","name":"Капучино","note":"","alias":"","ru":"","mass":"180 мл","cost":310,"key":70,"id":197,"g":21,"by":0,"order":159},{"card":1,"group":"Кофе","part":"","name":"Флэт уайт","note":"","alias":"","ru":"","mass":"180 мл","cost":400,"key":71,"id":198,"g":21,"by":0,"order":160},{"card":1,"group":"Кофе","part":"","name":"Гранд капучино","note":"","alias":"","ru":"","mass":"350 мл","cost":470,"key":72,"id":199,"g":21,"by":0,"order":161},{"card":1,"group":"Кофе","part":"","name":"Латте","note":"","alias":"","ru":"","mass":"200 мл","cost":340,"key":73,"id":200,"g":21,"by":0,"order":162},{"card":1,"group":"Кофе","part":"","name":"Глясе","note":"","alias":"","ru":"","mass":"200 мл","cost":400,"key":74,"id":201,"g":21,"by":0,"order":163},{"card":1,"group":"Кофе","part":"","name":"Горячий шоколад","note":"","alias":"","ru":"","mass":"120 мл","cost":450,"key":75,"id":202,"g":21,"by":0,"order":164},{"card":1,"group":"Кофе","part":"","name":"Какао","note":"На бельгийском шоколаде с маршмеллоу","alias":"","ru":"","mass":"250 мл","cost":600,"key":76,"id":203,"g":21,"by":0,"order":165},{"card":1,"group":"Кофе","part":"","name":"Карамельный айс лате","note":"","alias":"латте","ru":"","mass":"400 мл","cost":550,"key":77,"id":204,"g":21,"by":0,"order":166},{"card":1,"group":"Кофе","part":"","name":"Раф","note":"","alias":"","ru":"","mass":"350 мл","cost":400,"key":78,"id":205,"g":21,"by":0,"order":167},{"card":1,"group":"Чай","part":"Черный чай","name":"Ассам","note":"Индийский чёрный чай с солодовыми оттенками","alias":"","ru":"","mass":"400 мл","cost":350,"key":79,"id":206,"g":22,"by":0,"order":168},{"card":1,"group":"Чай","part":"Черный чай","name":"Ассам","note":"Индийский чёрный чай с солодовыми оттенками","alias":"","ru":"","mass":"1000 мл","cost":600,"key":79,"id":207,"g":22,"by":0,"order":169},{"card":1,"group":"Чай","part":"Черный чай","name":"Эрл Грей особый","note":"Чёрный чай и бергамот","alias":"","ru":"","mass":"400 мл","cost":350,"key":81,"id":208,"g":22,"by":0,"order":170},{"card":1,"group":"Чай","part":"Черный чай","name":"Эрл Грей особый","note":"Чёрный чай и бергамот","alias":"","ru":"","mass":"1000 мл","cost":600,"key":81,"id":209,"g":22,"by":0,"order":171},{"card":1,"group":"Чай","part":"Черный чай","name":"Пу Эр","note":"Юньнань · Древесно-фруктовые нотки","alias":"","ru":"","mass":"400 мл","cost":550,"key":83,"id":210,"g":22,"by":0,"order":172},{"card":1,"group":"Чай","part":"Черный чай","name":"Пу Эр","note":"Юньнань · Древесно-фруктовые нотки","alias":"","ru":"","mass":"1000 мл","cost":950,"key":83,"id":211,"g":22,"by":0,"order":173},{"card":1,"group":"Чай","part":"Зеленый чай","name":"Сенча классик","note":"Японский чай из листьев раннего сбора","alias":"","ru":"","mass":"400 мл","cost":370,"key":85,"id":212,"g":22,"by":0,"order":174},{"card":1,"group":"Чай","part":"Зеленый чай","name":"Сенча классик","note":"Японский чай из листьев раннего сбора","alias":"","ru":"","mass":"1000 мл","cost":650,"key":85,"id":213,"g":22,"by":0,"order":175},{"card":1,"group":"Чай","part":"Зеленый чай","name":"Жасмин","note":"Весенний чай и белый жасмин","alias":"","ru":"","mass":"400 мл","cost":400,"key":87,"id":214,"g":22,"by":0,"order":176},{"card":1,"group":"Чай","part":"Зеленый чай","name":"Жасмин","note":"Весенний чай и белый жасмин","alias":"","ru":"","mass":"1000 мл","cost":700,"key":87,"id":215,"g":22,"by":0,"order":177},{"card":1,"group":"Чай","part":"Белый чай","name":"Супериор Жу Бао","note":"Фуцзянь · Белый чай ручной скрутки","alias":"","ru":"","mass":"400 мл","cost":600,"key":89,"id":216,"g":22,"by":0,"order":178},{"card":1,"group":"Чай","part":"Белый чай","name":"Супериор Жу Бао","note":"Фуцзянь · Белый чай ручной скрутки","alias":"","ru":"","mass":"1000 мл","cost":1000,"key":89,"id":217,"g":22,"by":0,"order":179},{"card":1,"group":"Чай","part":"Бирюзовый чай","name":"Женьшеневый улун","note":"Китайский улун и женьшень","alias":"","ru":"","mass":"400 мл","cost":500,"key":91,"id":218,"g":22,"by":0,"order":180},{"card":1,"group":"Чай","part":"Бирюзовый чай","name":"Женьшеневый улун","note":"Китайский улун и женьшень","alias":"","ru":"","mass":"1000 мл","cost":850,"key":91,"id":219,"g":22,"by":0,"order":181},{"card":1,"group":"Чай","part":"Бирюзовый чай","name":"Молочный улун","note":"","alias":"","ru":"","mass":"400 мл","cost":550,"key":93,"id":220,"g":22,"by":0,"order":182},{"card":1,"group":"Чай","part":"Бирюзовый чай","name":"Молочный улун","note":"","alias":"","ru":"","mass":"1000 мл","cost":1000,"key":93,"id":221,"g":22,"by":0,"order":183},{"card":1,"group":"Чай","part":"Фруктовый чай","name":"Фруктовый чай","note":"Садовые ягоды и гибискус","alias":"","ru":"","mass":"400 мл","cost":500,"key":95,"id":222,"g":22,"by":0,"order":184},{"card":1,"group":"Чай","part":"Фруктовый чай","name":"Фруктовый чай","note":"Садовые ягоды и гибискус","alias":"","ru":"","mass":"1000 мл","cost":850,"key":95,"id":223,"g":22,"by":0,"order":185},{"card":1,"group":"Авторские чаи","part":"","name":"Чай «Душевный»","note":"Пуэр, молоко, имбирь и мёд","alias":"","ru":"","mass":"450 мл","cost":850,"key":97,"id":224,"g":23,"by":0,"order":186},{"card":1,"group":"Авторские чаи","part":"","name":"Чай «Душевный»","note":"Пуэр, молоко, имбирь и мёд","alias":"","ru":"","mass":"1000 мл","cost":1500,"key":97,"id":225,"g":23,"by":0,"order":187},{"card":1,"group":"Авторские чаи","part":"","name":"Согревающий чай","note":"Свежий имбирь, цитрус и мёд","alias":"","ru":"","mass":"450 мл","cost":700,"key":99,"id":226,"g":23,"by":0,"order":188},{"card":1,"group":"Авторские чаи","part":"","name":"Согревающий чай","note":"Свежий имбирь, цитрус и мёд","alias":"","ru":"","mass":"1000 мл","cost":1300,"key":99,"id":227,"g":23,"by":0,"order":189},{"card":1,"group":"Авторские чаи","part":"","name":"Ягодный чай","note":"Ежевика, клубника, малиновое пюре, голубика, лайм, лимон и мёд","alias":"","ru":"","mass":"450 мл","cost":900,"key":101,"id":228,"g":23,"by":0,"order":190},{"card":1,"group":"Авторские чаи","part":"","name":"Ягодный чай","note":"Ежевика, клубника, малиновое пюре, голубика, лайм, лимон и мёд","alias":"","ru":"","mass":"1000 мл","cost":1600,"key":101,"id":229,"g":23,"by":0,"order":191},{"card":1,"group":"Авторские чаи","part":"","name":"Облепиховый с грушей","note":"Облепиха, груша и мёд","alias":"","ru":"","mass":"450 мл","cost":800,"key":103,"id":230,"g":23,"by":0,"order":192},{"card":1,"group":"Авторские чаи","part":"","name":"Облепиховый с грушей","note":"Облепиха, груша и мёд","alias":"","ru":"","mass":"1000 мл","cost":1450,"key":103,"id":231,"g":23,"by":0,"order":193},{"card":1,"group":"Авторские чаи","part":"","name":"Малиново-имбирный","note":"Малина, мёд и имбирь","alias":"","ru":"","mass":"450 мл","cost":900,"key":105,"id":232,"g":23,"by":0,"order":194},{"card":1,"group":"Авторские чаи","part":"","name":"Малиново-имбирный","note":"Малина, мёд и имбирь","alias":"","ru":"","mass":"1000 мл","cost":1600,"key":105,"id":233,"g":23,"by":0,"order":195},{"card":1,"group":"Авторские чаи","part":"","name":"Клубнично-мятный","note":"Клубника, клюква, мята, мёд и имбирь","alias":"","ru":"","mass":"450 мл","cost":700,"key":107,"id":234,"g":23,"by":0,"order":196},{"card":1,"group":"Авторские чаи","part":"","name":"Клубнично-мятный","note":"Клубника, клюква, мята, мёд и имбирь","alias":"","ru":"","mass":"1000 мл","cost":1300,"key":107,"id":235,"g":23,"by":0,"order":197},{"card":1,"group":"Элитные чаи","part":"","name":"Дянь Хун Цзинь Хао «Золотой ворс»","note":"Красный чай из провинции Юньнань","alias":"","ru":"","mass":"400 мл","cost":800,"key":109,"id":236,"g":24,"by":0,"order":198},{"card":1,"group":"Элитные чаи","part":"","name":"Дянь Хун Цзинь Хао «Золотой ворс»","note":"Красный чай из провинции Юньнань","alias":"","ru":"","mass":"1000 мл","cost":1450,"key":109,"id":237,"g":24,"by":0,"order":199},{"card":1,"group":"Элитные чаи","part":"","name":"Да Хун Пао «Большой красный халат»","note":"","alias":"","ru":"","mass":"400 мл","cost":990,"key":111,"id":238,"g":24,"by":0,"order":200},{"card":1,"group":"Элитные чаи","part":"","name":"Да Хун Пао «Большой красный халат»","note":"","alias":"","ru":"","mass":"1000 мл","cost":1550,"key":111,"id":239,"g":24,"by":0,"order":201},{"card":1,"group":"Травяной чай","part":"","name":"Саган Дайля","note":"Трава саган-дайля","alias":"","ru":"","mass":"400 мл","cost":700,"key":113,"id":240,"g":25,"by":0,"order":202},{"card":1,"group":"Травяной чай","part":"","name":"Саган Дайля","note":"Трава саган-дайля","alias":"","ru":"","mass":"1000 мл","cost":1300,"key":113,"id":241,"g":25,"by":0,"order":203},{"card":1,"group":"Травяной чай","part":"","name":"Алтайский сбор","note":"Иван-чай, зелёный чай, таволга, лист берёзы, лист крапивы, эхинацея, душица, шиповник","alias":"","ru":"","mass":"400 мл","cost":550,"key":115,"id":242,"g":25,"by":0,"order":204},{"card":1,"group":"Травяной чай","part":"","name":"Алтайский сбор","note":"Иван-чай, зелёный чай, таволга, лист берёзы, лист крапивы, эхинацея, душица, шиповник","alias":"","ru":"","mass":"1000 мл","cost":1000,"key":115,"id":243,"g":25,"by":0,"order":205},{"card":1,"group":"Травяной чай","part":"","name":"Лавандовый","note":"Цветки лаванды","alias":"","ru":"","mass":"400 мл","cost":550,"key":117,"id":244,"g":25,"by":0,"order":206},{"card":1,"group":"Травяной чай","part":"","name":"Лавандовый","note":"Цветки лаванды","alias":"","ru":"","mass":"1000 мл","cost":1000,"key":117,"id":245,"g":25,"by":0,"order":207},{"card":1,"group":"Травяной чай","part":"","name":"Ромашковый","note":"Цветки ромашки","alias":"","ru":"","mass":"400 мл","cost":500,"key":119,"id":246,"g":25,"by":0,"order":208},{"card":1,"group":"Травяной чай","part":"","name":"Ромашковый","note":"Цветки ромашки","alias":"","ru":"","mass":"1000 мл","cost":900,"key":119,"id":247,"g":25,"by":0,"order":209},{"card":1,"group":"Травяной чай","part":"","name":"Иван-чай","note":"","alias":"","ru":"","mass":"400 мл","cost":500,"key":121,"id":248,"g":25,"by":0,"order":210},{"card":1,"group":"Травяной чай","part":"","name":"Иван-чай","note":"","alias":"","ru":"","mass":"1000 мл","cost":900,"key":121,"id":249,"g":25,"by":0,"order":211},{"card":1,"group":"Травяной чай","part":"","name":"Крем-карамель","note":"Южная Африка · Ваниль и карамель","alias":"","ru":"","mass":"400 мл","cost":600,"key":123,"id":250,"g":25,"by":0,"order":212},{"card":1,"group":"Травяной чай","part":"","name":"Крем-карамель","note":"Южная Африка · Ваниль и карамель","alias":"","ru":"","mass":"1000 мл","cost":1100,"key":123,"id":251,"g":25,"by":0,"order":213},{"card":1,"group":"Травяной чай","part":"","name":"Французская роза","note":"Бутоны роз","alias":"","ru":"","mass":"400 мл","cost":600,"key":125,"id":252,"g":25,"by":0,"order":214},{"card":1,"group":"Травяной чай","part":"","name":"Французская роза","note":"Бутоны роз","alias":"","ru":"","mass":"1000 мл","cost":1100,"key":125,"id":253,"g":25,"by":0,"order":215},{"card":2,"group":"Вина по бокалам","part":"Белые вина","name":"Le Grand Noir Winemaker'S Selection Chardonnay","note":"","alias":"LE GRAND NOIR WINEMAKER'S SELECTION CHARDONNAY","ru":"Ле Гран Нуар Вайнмэйкерс Селекшн Шардоне","mass":"125 мл","cost":800,"key":127,"id":254,"g":26,"by":0,"order":216},{"card":2,"group":"Вина по бокалам","part":"Белые вина","name":"Pinot Grigio Delle Venezie Casa Sant'Orsola","note":"","alias":"PINOT GRIGIO DELLE VENEZIE CASA SANT'ORSOLA","ru":"Пино Гриджио Делле Венезье Каса Сант'Орсола","mass":"125 мл","cost":960,"key":128,"id":255,"g":26,"by":0,"order":217},{"card":2,"group":"Вина по бокалам","part":"Белые вина","name":"Sauvignon Blanc Misty Cliff","note":"","alias":"SAUVIGNON BLANC MISTY CLIFF","ru":"Совиньон Блан Мисти Клифф","mass":"125 мл","cost":950,"key":129,"id":256,"g":26,"by":0,"order":218},{"card":2,"group":"Вина по бокалам","part":"Розовые вина","name":"Freschello Rosato VDT","note":"","alias":"FRESCHELLO ROSATO VDT","ru":"Фрескелло Розато","mass":"125 мл","cost":750,"key":130,"id":257,"g":26,"by":0,"order":219},{"card":2,"group":"Вина по бокалам","part":"Красные вина","name":"Le Grand Noir Winemaker'S Selection Cabernet Sauvignon","note":"","alias":"LE GRAND NOIR WINEMAKER'S SELECTION CABERNET SAUVIGNON","ru":"Ле Гран Нуар Вайнмэйкерс Селекшн Каберне Совиньон","mass":"125 мл","cost":800,"key":131,"id":258,"g":26,"by":0,"order":220},{"card":2,"group":"Вина по бокалам","part":"Красные вина","name":"Bio Bio Merlot","note":"","alias":"BIO BIO MERLOT","ru":"Био Био Мерло","mass":"125 мл","cost":750,"key":132,"id":259,"g":26,"by":0,"order":221},{"card":2,"group":"Вина по бокалам","part":"Красные вина","name":"Montepulciano D'Abruzzo Fratelli Martini Secondo Luigi","note":"","alias":"MONTEPULCIANO D'ABRUZZO FRATELLI MARTINI SECONDO LUIGI","ru":"Монтепульчано Д'Абруццо Фрателли Мартини Секондо Луиджи","mass":"125 мл","cost":960,"key":133,"id":260,"g":26,"by":0,"order":222},{"card":2,"group":"Вина по бокалам","part":"Белый портвейн","name":"Barros White","note":"","alias":"BARROS WHITE","ru":"Барруш Уайт","mass":"100 мл","cost":1050,"key":134,"id":261,"g":26,"by":0,"order":223},{"card":2,"group":"Вина по бокалам","part":"Красный портвейн","name":"Barros Ruby","note":"","alias":"BARROS RUBY","ru":"Барруш Руби","mass":"100 мл","cost":1050,"key":135,"id":262,"g":26,"by":0,"order":224},{"card":2,"group":"Вина по бокалам","part":"Херес","name":"Valdespino Cream Isabela","note":"","alias":"VALDESPINO CREAM ISABELA","ru":"Вальдеспино Крим Изабелла","mass":"100 мл","cost":1300,"key":136,"id":263,"g":26,"by":0,"order":225},{"card":2,"group":"Шампанские вина","part":"","name":"Moet & Chandon Brut","note":"","alias":"MOET & CHANDON BRUT","ru":"Моет Шандон Брют","mass":"750 мл","cost":18200,"key":137,"id":264,"g":27,"by":0,"order":226},{"card":2,"group":"Шампанские вина","part":"","name":"Moet & Chandon Rose","note":"","alias":"MOET & CHANDON ROSE","ru":"Моет Шандон Розе","mass":"750 мл","cost":22900,"key":138,"id":265,"g":27,"by":0,"order":227},{"card":2,"group":"Шампанские вина","part":"","name":"Veuve Clicquot Rose","note":"","alias":"VEUVE CLICQUOT ROSE","ru":"Вдова Клико Розе","mass":"750 мл","cost":24100,"key":139,"id":266,"g":27,"by":0,"order":228},{"card":2,"group":"Шампанские вина","part":"","name":"Louis Roederer Brut Premier","note":"","alias":"LOUIS ROEDERER BRUT PREMIER","ru":"Луи Родерер Брют Премьер","mass":"375 мл","cost":15500,"key":140,"id":267,"g":27,"by":0,"order":229},{"card":2,"group":"Шампанские вина","part":"","name":"Louis Roederer Brut Premier","note":"","alias":"LOUIS ROEDERER BRUT PREMIER","ru":"Луи Родерер Брют Премьер","mass":"750 мл","cost":28500,"key":140,"id":268,"g":27,"by":0,"order":230},{"card":2,"group":"Шампанские вина","part":"","name":"Louis Roederer Vintage Rose","note":"","alias":"LOUIS ROEDERER VINTAGE ROSE","ru":"Луи Родерер Винтаж Розе","mass":"750 мл","cost":39000,"key":142,"id":269,"g":27,"by":0,"order":231},{"card":2,"group":"Игристые вина","part":"","name":"Prosecco DOC Spumante Oro Casa Defra","note":"","alias":"PROSECCO DOC SPUMANTE ORO CASA DEFRA","ru":"Просекко Спуманте Оро Каса Дефра","mass":"200 мл","cost":1750,"key":143,"id":270,"g":28,"by":0,"order":232},{"card":2,"group":"Игристые вина","part":"","name":"Martini Brut","note":"","alias":"MARTINI BRUT","ru":"Мартини Брют","mass":"750 мл","cost":4000,"key":144,"id":271,"g":28,"by":0,"order":233},{"card":2,"group":"Игристые вина","part":"","name":"Martini Prosecco DOC","note":"","alias":"MARTINI PROSECCO DOC","ru":"Мартини Просекко","mass":"187 мл","cost":1500,"key":145,"id":272,"g":28,"by":0,"order":234},{"card":2,"group":"Игристые вина","part":"","name":"Martini Prosecco DOC","note":"","alias":"MARTINI PROSECCO DOC","ru":"Мартини Просекко","mass":"750 мл","cost":4800,"key":145,"id":273,"g":28,"by":0,"order":235},{"card":2,"group":"Игристые вина","part":"","name":"Martini Asti DOCG","note":"","alias":"MARTINI ASTI DOCG","ru":"Мартини Асти","mass":"187 мл","cost":1500,"key":147,"id":274,"g":28,"by":0,"order":236},{"card":2,"group":"Игристые вина","part":"","name":"Martini Asti DOCG","note":"","alias":"MARTINI ASTI DOCG","ru":"Мартини Асти","mass":"750 мл","cost":4800,"key":147,"id":275,"g":28,"by":0,"order":237},{"card":2,"group":"Игристые вина","part":"","name":"Prosecco Spumante Fiorino D'Oro","note":"","alias":"PROSECCO SPUMANTE FIORINO D'ORO","ru":"Просекко Спуманте Фиорино Д'Оро","mass":"750 мл","cost":4200,"key":149,"id":276,"g":28,"by":0,"order":238},{"card":2,"group":"Игристые вина","part":"","name":"Prosecco Spumante Fiorino D'Oro","note":"","alias":"PROSECCO SPUMANTE FIORINO D'ORO","ru":"Просекко Спуманте Фиорино Д'Оро","mass":"150 мл","cost":1000,"key":149,"id":277,"g":28,"by":0,"order":239},{"card":2,"group":"Игристые вина","part":"","name":"Prosecco Rose Casa Defra","note":"","alias":"PROSECCO ROSE CASA DEFRA","ru":"Просекко Розе Каза Дефра","mass":"750 мл","cost":5100,"key":151,"id":278,"g":28,"by":0,"order":240},{"card":2,"group":"Игристые вина","part":"","name":"Cava Castell Llord","note":"","alias":"CAVA CASTELL LLORD","ru":"Кава Кастел Лорд","mass":"750 мл","cost":4800,"key":152,"id":279,"g":28,"by":0,"order":241},{"card":2,"group":"Игристые вина","part":"","name":"Cremant De Bourgogne Brut Rose, Andre Delorme","note":"","alias":"CREMANT DE BOURGOGNE BRUT ROSE, ANDRE DELORME","ru":"Креман Де Бургонь Брют Розе, Андре Делорм","mass":"750 мл","cost":7000,"key":153,"id":280,"g":28,"by":0,"order":242},{"card":2,"group":"Игристые вина","part":"","name":"Cremant De Bourgogne Extra Brut, Andre Delorme","note":"","alias":"CREMANT DE BOURGOGNE EXTRA BRUT, ANDRE DELORME","ru":"Креман Де Бургонь Экстра Брют, Андре Делорм","mass":"750 мл","cost":7000,"key":154,"id":281,"g":28,"by":0,"order":243},{"card":2,"group":"Белые вина","part":"Франция","name":"Riesling Alsace, Trimbach","note":"Эльзас · Рислинг","alias":"RIESLING ALSACE, TRIMBACH","ru":"Рислинг Эльзас, Тримбах","mass":"375 мл","cost":7500,"key":155,"id":282,"g":29,"by":0,"order":244},{"card":2,"group":"Белые вина","part":"Франция","name":"Riesling Alsace, Trimbach","note":"Эльзас · Рислинг","alias":"RIESLING ALSACE, TRIMBACH","ru":"Рислинг Эльзас, Тримбах","mass":"750 мл","cost":11700,"key":155,"id":283,"g":29,"by":0,"order":245},{"card":2,"group":"Белые вина","part":"Франция","name":"Gewurztraminer Alsace, Trimbach","note":"Эльзас · Гевюрцтраминер","alias":"GEWURZTRAMINER ALSACE, TRIMBACH","ru":"Гевюрцтраминер Эльзас, Тримбах","mass":"375 мл","cost":7500,"key":157,"id":284,"g":29,"by":0,"order":246},{"card":2,"group":"Белые вина","part":"Франция","name":"Gewurztraminer Alsace, Trimbach","note":"Эльзас · Гевюрцтраминер","alias":"GEWURZTRAMINER ALSACE, TRIMBACH","ru":"Гевюрцтраминер Эльзас, Тримбах","mass":"750 мл","cost":11700,"key":157,"id":285,"g":29,"by":0,"order":247},{"card":2,"group":"Белые вина","part":"Франция","name":"Puligny-Montrachet, Joseph Drouhin","note":"Бургундия · Шардоне","alias":"PULIGNY-MONTRACHET, JOSEPH DROUHIN","ru":"Пюлиньи-Монраше, Жозеф Друэн","mass":"375 мл","cost":26000,"key":159,"id":286,"g":29,"by":0,"order":248},{"card":2,"group":"Белые вина","part":"Франция","name":"Puligny-Montrachet, Joseph Drouhin","note":"Бургундия · Шардоне","alias":"PULIGNY-MONTRACHET, JOSEPH DROUHIN","ru":"Пюлиньи-Монраше, Жозеф Друэн","mass":"750 мл","cost":46500,"key":159,"id":287,"g":29,"by":0,"order":249},{"card":2,"group":"Белые вина","part":"Франция","name":"Chablis, Jean-Marc Brocard","note":"Бургундия · Шардоне","alias":"CHABLIS, JEAN-MARC BROCARD","ru":"Шабли, Жан-Марк Брокар","mass":"375 мл","cost":7500,"key":161,"id":288,"g":29,"by":0,"order":250},{"card":2,"group":"Белые вина","part":"Франция","name":"Chablis, Jean-Marc Brocard","note":"Бургундия · Шардоне","alias":"CHABLIS, JEAN-MARC BROCARD","ru":"Шабли, Жан-Марк Брокар","mass":"750 мл","cost":12300,"key":161,"id":289,"g":29,"by":0,"order":251},{"card":2,"group":"Белые вина","part":"Франция","name":"Chablis Premier Cru, Jean-Marc Brocard","note":"Бургундия · Шардоне","alias":"CHABLIS PREMIER CRU, JEAN-MARC BROCARD","ru":"Шабли Премье Крю, Жан-Марк Брокар","mass":"750 мл","cost":19500,"key":163,"id":290,"g":29,"by":0,"order":252},{"card":2,"group":"Белые вина","part":"Франция","name":"Les Carmes De Rieussec (sauternes)","note":"Бордо · Мюскадель 2%, Семильон 97%, Совиньон Блан 1%","alias":"LES CARMES DE RIEUSSEC (SAUTERNES)","ru":"Карм Де Риессек (сотерн)","mass":"375 мл","cost":8000,"key":164,"id":291,"g":29,"by":0,"order":253},{"card":2,"group":"Белые вина","part":"Франция","name":"Chateau Argadens Maison Sichel","note":"Бордо · Совиньон Блан, Семийон","alias":"CHATEAU ARGADENS MAISON SICHEL","ru":"Шато Аргаданс Мезон Сишель","mass":"750 мл","cost":9200,"key":165,"id":292,"g":29,"by":0,"order":254},{"card":2,"group":"Белые вина","part":"Франция","name":"Sancerre Les Baronnes, Henri Bourgeois","note":"Долина Луары · Совиньон Блан","alias":"SANCERRE LES BARONNES, HENRI BOURGEOIS","ru":"Сансер Ле Барон, Анри Буржуа","mass":"375 мл","cost":8900,"key":166,"id":293,"g":29,"by":0,"order":255},{"card":2,"group":"Белые вина","part":"Франция","name":"Sancerre Les Baronnes, Henri Bourgeois","note":"Долина Луары · Совиньон Блан","alias":"SANCERRE LES BARONNES, HENRI BOURGEOIS","ru":"Сансер Ле Барон, Анри Буржуа","mass":"750 мл","cost":14700,"key":166,"id":294,"g":29,"by":0,"order":256},{"card":2,"group":"Белые вина","part":"Италия","name":"Vellodoro Pecorino Umani Ronchi","note":"Абруццо · Пекорино","alias":"VELLODORO PECORINO UMANI RONCHI","ru":"Веллодоро Пекорино Умани Ронки","mass":"750 мл","cost":6450,"key":168,"id":295,"g":29,"by":0,"order":257},{"card":2,"group":"Белые вина","part":"Италия","name":"Gavi Dei Gavi DOCG Etichetta Nera La Scolca","note":"Пьемонт · Кортезе","alias":"GAVI DEI GAVI DOCG ETICHETTA NERA LA SCOLCA","ru":"Гави Дей Гави Этикетта Нера Ла Сколька","mass":"375 мл","cost":7800,"key":169,"id":296,"g":29,"by":0,"order":258},{"card":2,"group":"Белые вина","part":"Италия","name":"Gavi Dei Gavi DOCG Etichetta Nera La Scolca","note":"Пьемонт · Кортезе","alias":"GAVI DEI GAVI DOCG ETICHETTA NERA LA SCOLCA","ru":"Гави Дей Гави Этикетта Нера Ла Сколька","mass":"750 мл","cost":13800,"key":169,"id":297,"g":29,"by":0,"order":259},{"card":2,"group":"Белые вина","part":"Италия","name":"Gavi Fratelli Martini Secondo Luigi","note":"Пьемонт · Кортезе","alias":"GAVI FRATELLI MARTINI SECONDO LUIGI","ru":"Гави Фрателли Мартини Секондо Луиджи","mass":"750 мл","cost":7000,"key":171,"id":298,"g":29,"by":0,"order":260},{"card":2,"group":"Белые вина","part":"Италия","name":"Pinot Grigio Mongris Collio DOC Marco Felluga","note":"Фриули-Венеция-Джулия · Пино Гриджио","alias":"PINOT GRIGIO MONGRIS COLLIO DOC MARCO FELLUGA","ru":"Пино Гриджио Монгрис Коллио Марко Феллуга","mass":"375 мл","cost":6300,"key":172,"id":299,"g":29,"by":0,"order":261},{"card":2,"group":"Белые вина","part":"Италия","name":"Pinot Grigio Mongris Collio DOC Marco Felluga","note":"Фриули-Венеция-Джулия · Пино Гриджио","alias":"PINOT GRIGIO MONGRIS COLLIO DOC MARCO FELLUGA","ru":"Пино Гриджио Монгрис Коллио Марко Феллуга","mass":"750 мл","cost":10000,"key":172,"id":300,"g":29,"by":0,"order":262},{"card":2,"group":"Белые вина","part":"Италия","name":"Priara Pinot Grigio","note":"Фриули-Венеция-Джулия · Пино Гриджио","alias":"PRIARA PINOT GRIGIO","ru":"Приара Пино Гриджио","mass":"750 мл","cost":6100,"key":174,"id":301,"g":29,"by":0,"order":263},{"card":2,"group":"Белые вина","part":"Италия","name":"Pfefferer, Colterenzio","note":"Трентино-Альто Адидже · Мускат жёлтый","alias":"PFEFFERER, COLTERENZIO","ru":"Пфефферер, Кольтеренцио","mass":"750 мл","cost":6100,"key":175,"id":302,"g":29,"by":0,"order":264},{"card":2,"group":"Белые вина","part":"Италия","name":"Albizzia Toscana Igt, Frescobaldi","note":"Тоскана · Шардоне","alias":"ALBIZZIA TOSCANA IGT, FRESCOBALDI","ru":"Альбицция Тоскана, Фрескобальди","mass":"750 мл","cost":6000,"key":176,"id":303,"g":29,"by":0,"order":265},{"card":2,"group":"Белые вина","part":"Италия","name":"Vermentino Rocca Di Frassinello","note":"Тоскана · Верментино","alias":"VERMENTINO ROCCA DI FRASSINELLO","ru":"Верментино Рокка Ди Фрассинелло","mass":"750 мл","cost":11000,"key":177,"id":304,"g":29,"by":0,"order":266},{"card":2,"group":"Белые вина","part":"Испания","name":"Pontellon Albarino Rias Baixas DO","note":"Риас Байшас · Альбариньо","alias":"PONTELLON ALBARINO RIAS BAIXAS DO","ru":"Понтейон Альбариньо Риас Байшас","mass":"750 мл","cost":7200,"key":178,"id":305,"g":29,"by":0,"order":267},{"card":2,"group":"Белые вина","part":"Португалия","name":"Mare & Grill Vinho Verde, White","note":"Виньо Верде · Аринто, Лоурейро, Тражадура","alias":"MARE & GRILL VINHO VERDE, WHITE","ru":"Маре & Гриль Виньо Верде, Белое","mass":"750 мл","cost":3900,"key":179,"id":306,"g":29,"by":0,"order":268},{"card":2,"group":"Белые вина","part":"Германия","name":"Urban Riesling","note":"Мозель · Рислинг","alias":"URBAN RIESLING","ru":"Урбан Рислинг","mass":"750 мл","cost":5200,"key":180,"id":307,"g":29,"by":0,"order":269},{"card":2,"group":"Белые вина","part":"Чили","name":"Carolina Reserva Chardonnay","note":"Аконкагуа · Шардоне","alias":"CAROLINA RESERVA CHARDONNAY","ru":"Каролина Резерва Шардоне","mass":"750 мл","cost":4200,"key":181,"id":308,"g":29,"by":0,"order":270},{"card":2,"group":"Белые вина","part":"Новая Зеландия","name":"Ned Sauvignon Blanc Marisco","note":"Мальборо · Совиньон Блан","alias":"NED SAUVIGNON BLANC MARISCO","ru":"Нед Совиньон Блан Мариско","mass":"750 мл","cost":9400,"key":182,"id":309,"g":29,"by":0,"order":271},{"card":2,"group":"Белые вина","part":"Южная Африка","name":"KWV Classic Sauvignon Blanc","note":"Западный Кейп · Совиньон Блан","alias":"KWV CLASSIC SAUVIGNON BLANC","ru":"Квв Классик Совиньон Блан","mass":"750 мл","cost":6000,"key":183,"id":310,"g":29,"by":0,"order":272},{"card":2,"group":"Белые вина","part":"Россия","name":"Рислинг Сикоры","note":"Кубань · Рислинг","alias":"","ru":"","mass":"750 мл","cost":5100,"key":184,"id":311,"g":29,"by":0,"order":273},{"card":2,"group":"Розовые вина","part":"Франция","name":"Belouve Rose Domaines Bunan","note":"Прованс · Сенсо, Каберне совиньон, Уньи блан","alias":"BELOUVE ROSE DOMAINES BUNAN","ru":"Белуве Розе, Домен Бюнан","mass":"750 мл","cost":9800,"key":185,"id":312,"g":30,"by":0,"order":274},{"card":2,"group":"Розовые вина","part":"Италия","name":"Pfefferer Pink, Colterenzio","note":"Трентино-Альто Адидже · Мускат жёлтый, Мерло, Пино нуар","alias":"PFEFFERER PINK, COLTERENZIO","ru":"Пфефферер Пинк, Кольтеренцио","mass":"750 мл","cost":6450,"key":186,"id":313,"g":30,"by":0,"order":275},{"card":2,"group":"Розовые вина","part":"Португалия","name":"Mare & Grill Vinho Verde Rose","note":"Виньо Верде · Эспадейро, Турига, Насьонал","alias":"MARE & GRILL VINHO VERDE ROSE","ru":"Маре & Гриль Виньо Верде Розе","mass":"750 мл","cost":3900,"key":187,"id":314,"g":30,"by":0,"order":276},{"card":2,"group":"Розовые вина","part":"США","name":"Crab & More Zinfandel","note":"Калифорния · Зинфандель","alias":"CRAB & MORE ZINFANDEL","ru":"Краб Энд Мо Зинфандель","mass":"750 мл","cost":4500,"key":188,"id":315,"g":30,"by":0,"order":277},{"card":2,"group":"Красные вина","part":"Франция","name":"Coteaux Bourguignon Rouge, Domaines Dominique Piron","note":"Бургундия · Гаме","alias":"COTEAUX BOURGUIGNON ROUGE, DOMAINES DOMINIQUE PIRON","ru":"Кото Бургион Руж, Домен Доминик Пирон","mass":"750 мл","cost":6900,"key":189,"id":316,"g":31,"by":0,"order":278},{"card":2,"group":"Красные вина","part":"Франция","name":"Grand Conseiller Pinot Noir Bouchard Aine & Fils","note":"Бургундия · Пино нуар","alias":"GRAND CONSEILLER PINOT NOIR BOUCHARD AINE & FILS","ru":"Гран Конселье Пино Нуар Бушар Эне И Фис","mass":"750 мл","cost":6900,"key":190,"id":317,"g":31,"by":0,"order":279},{"card":2,"group":"Красные вина","part":"Франция","name":"Pommard, Bouchard Pere & Fils","note":"Бургундия · Пино нуар","alias":"POMMARD, BOUCHARD PERE & FILS","ru":"Поммар, Бушар Пэр Э Фис","mass":"750 мл","cost":35000,"key":191,"id":318,"g":31,"by":0,"order":280},{"card":2,"group":"Красные вина","part":"Франция","name":"Chateau D'Arvigny Haut-Medoc AOC","note":"Бордо · Каберне Совиньон, Мерло, Каберне фран, Пти вердо","alias":"CHATEAU D'ARVIGNY HAUT-MEDOC AOC","ru":"Шато Д'Арвиньи О-Медок Аос","mass":"375 мл","cost":5500,"key":192,"id":319,"g":31,"by":0,"order":281},{"card":2,"group":"Красные вина","part":"Франция","name":"Chateau D'Arvigny Haut-Medoc AOC","note":"Бордо · Каберне Совиньон, Мерло, Каберне фран, Пти вердо","alias":"CHATEAU D'ARVIGNY HAUT-MEDOC AOC","ru":"Шато Д'Арвиньи О-Медок Аос","mass":"750 мл","cost":9000,"key":192,"id":320,"g":31,"by":0,"order":282},{"card":2,"group":"Красные вина","part":"Франция","name":"Chevalier D'Anthelme Cotes Du Rhone, Cellier Des Chartreux","note":"Южная Рона · Гренаш, Кариньян, Мурведр, Сенсо, Сира","alias":"CHEVALIER D'ANTHELME COTES DU RHONE, CELLIER DES CHARTREUX","ru":"Шевалье Д'Антельме Кот Дю Рон, Селье Де Шартро","mass":"750 мл","cost":5300,"key":194,"id":321,"g":31,"by":0,"order":283},{"card":2,"group":"Красные вина","part":"Франция","name":"Chateauneuf Du Pape Telegramme","note":"Южная Рона · Гренаш, Сира, Мурведр, Сенсо","alias":"CHATEAUNEUF DU PAPE TELEGRAMME","ru":"Шатонёф Дю Пап Телеграмм","mass":"750 мл","cost":27000,"key":195,"id":322,"g":31,"by":0,"order":284},{"card":2,"group":"Красные вина","part":"Италия","name":"Amarone Della Valpolicella Classico Doc, Domini Veneti","note":"Венето · Корвина веронезе, Корвиноне, Рондинелла","alias":"AMARONE DELLA VALPOLICELLA CLASSICO DOC, DOMINI VENETI","ru":"Амароне Делла Вальполичелла Классико, Домини Венети","mass":"750 мл","cost":17500,"key":196,"id":323,"g":31,"by":0,"order":285},{"card":2,"group":"Красные вина","part":"Италия","name":"Valpolicella Classico Speri Bio","note":"Венето · Корвина, Молинара, Рондинелла","alias":"VALPOLICELLA CLASSICO SPERI BIO","ru":"Вальполичелла Классико Спери Био","mass":"750 мл","cost":9200,"key":197,"id":324,"g":31,"by":0,"order":286},{"card":2,"group":"Красные вина","part":"Италия","name":"Briccotondo Barbera Fontanafredda","note":"Пьемонт · Барбера","alias":"BRICCOTONDO BARBERA FONTANAFREDDA","ru":"Бриккотондо Барбера Фонтанафредда","mass":"750 мл","cost":8200,"key":198,"id":325,"g":31,"by":0,"order":287},{"card":2,"group":"Красные вина","part":"Италия","name":"Barolo Mauro Molino","note":"Пьемонт · Неббиоло","alias":"BAROLO MAURO MOLINO","ru":"Бароло Мауро Молино","mass":"750 мл","cost":23400,"key":199,"id":326,"g":31,"by":0,"order":288},{"card":2,"group":"Красные вина","part":"Италия","name":"Montepulciano D'Abruzzo DOC Riparosso, Dino Illuminati","note":"Абруццо · Монтепульчано","alias":"MONTEPULCIANO D'ABRUZZO DOC RIPAROSSO, DINO ILLUMINATI","ru":"Монтепульчано Рипароссо, Дина Иллюминати","mass":"750 мл","cost":6300,"key":200,"id":327,"g":31,"by":0,"order":289},{"card":2,"group":"Красные вина","part":"Италия","name":"Brunello Di Montalcino DOCG Castello Banfi","note":"Тоскана · Санджовезе","alias":"BRUNELLO DI MONTALCINO DOCG CASTELLO BANFI","ru":"Брунелло Ди Монтальчино Кастелло Банфи","mass":"375 мл","cost":11700,"key":201,"id":328,"g":31,"by":0,"order":290},{"card":2,"group":"Красные вина","part":"Италия","name":"Brunello Di Montalcino DOCG Castello Banfi","note":"Тоскана · Санджовезе","alias":"BRUNELLO DI MONTALCINO DOCG CASTELLO BANFI","ru":"Брунелло Ди Монтальчино Кастелло Банфи","mass":"750 мл","cost":21500,"key":201,"id":329,"g":31,"by":0,"order":291},{"card":2,"group":"Красные вина","part":"Италия","name":"Sassi Chiusi","note":"Тоскана · Санджовезе, Мерло","alias":"SASSI CHIUSI","ru":"Сасси Кьюзи","mass":"750 мл","cost":14000,"key":203,"id":330,"g":31,"by":0,"order":292},{"card":2,"group":"Красные вина","part":"Италия","name":"Nipozzano Chianti Rufina Riserva DOCG","note":"Тоскана · Санджовезе, Мальвазия нера, Колорино, Мерло, Каберне Совиньон","alias":"NIPOZZANO CHIANTI RUFINA RISERVA DOCG","ru":"Нипоцциано Кьянти Руфина Резерва","mass":"375 мл","cost":6450,"key":204,"id":331,"g":31,"by":0,"order":293},{"card":2,"group":"Красные вина","part":"Италия","name":"Nipozzano Chianti Rufina Riserva DOCG","note":"Тоскана · Санджовезе, Мальвазия нера, Колорино, Мерло, Каберне Совиньон","alias":"NIPOZZANO CHIANTI RUFINA RISERVA DOCG","ru":"Нипоцциано Кьянти Руфина Резерва","mass":"750 мл","cost":10100,"key":204,"id":332,"g":31,"by":0,"order":294},{"card":2,"group":"Красные вина","part":"Италия","name":"Guidalberto, Tenuta San Guido","note":"Тоскана · Каберне Совиньон, Мерло, Санджовезе","alias":"GUIDALBERTO, TENUTA SAN GUIDO","ru":"Гуидальберто, Тенута Сан Гуидо","mass":"750 мл","cost":32200,"key":206,"id":333,"g":31,"by":0,"order":295},{"card":2,"group":"Красные вина","part":"Италия","name":"Remole Rosso","note":"Тоскана · Каберне Совиньон, Санджовезе","alias":"REMOLE ROSSO","ru":"Ремоле Россо","mass":"750 мл","cost":4650,"key":207,"id":334,"g":31,"by":0,"order":296},{"card":2,"group":"Красные вина","part":"Италия","name":"Pietraluna Felline","note":"Апулия · Негроамаро","alias":"PIETRALUNA FELLINE","ru":"Пьетралуна Феллине","mass":"750 мл","cost":8100,"key":208,"id":335,"g":31,"by":0,"order":297},{"card":2,"group":"Красные вина","part":"Испания","name":"Siglo Crianza, Bodegas Manzanos","note":"Риоха · Гарнача, Гринсиано, Темпранильо","alias":"SIGLO CRIANZA, BODEGAS MANZANOS","ru":"Сигло Крианса, Бодегас Мансанос","mass":"750 мл","cost":4600,"key":209,"id":336,"g":31,"by":0,"order":298},{"card":2,"group":"Красные вина","part":"Испания","name":"Finca Resalso Ribera Del Duero DO","note":"Рибера Дель Дуэро · Темпранильо","alias":"FINCA RESALSO RIBERA DEL DUERO DO","ru":"Финка Ресальсо Рибера Дель Дуэро","mass":"750 мл","cost":7200,"key":210,"id":337,"g":31,"by":0,"order":299},{"card":2,"group":"Красные вина","part":"США","name":"Crab & More Zinfandel","note":"Калифорния · Зинфандель","alias":"CRAB & MORE ZINFANDEL","ru":"Краб Энд Мо Зинфандель","mass":"750 мл","cost":4500,"key":211,"id":338,"g":31,"by":0,"order":300},{"card":2,"group":"Красные вина","part":"США","name":"Crossbarn Paul Hobbs Cabernet Sauvignon","note":"Калифорния · Каберне Совиньон","alias":"CROSSBARN PAUL HOBBS CABERNET SAUVIGNON","ru":"Кроссбарн Пол Хоббс Каберне Совиньон","mass":"750 мл","cost":32000,"key":212,"id":339,"g":31,"by":0,"order":301},{"card":2,"group":"Красные вина","part":"Аргентина","name":"Malbec Luigi Bosca","note":"Мендоса · Мальбек","alias":"MALBEC LUIGI BOSCA","ru":"Мальбек Луиджи Боска","mass":"750 мл","cost":6000,"key":213,"id":340,"g":31,"by":0,"order":302},{"card":2,"group":"Красные вина","part":"Чили","name":"Carolina Reserva Carmenere","note":"Долина Качапоаль · Карменер","alias":"CAROLINA RESERVA CARMENERE","ru":"Каролина Резерва Карменер","mass":"750 мл","cost":4500,"key":214,"id":341,"g":31,"by":0,"order":303},{"card":2,"group":"Красные вина","part":"Чили","name":"Vina Tarapaca Merlot","note":"Долина Маипо · Мерло","alias":"VINA TARAPACA MERLOT","ru":"Вина Тарапака Мерло","mass":"750 мл","cost":5300,"key":215,"id":342,"g":31,"by":0,"order":304},{"card":2,"group":"Красные вина","part":"Австралия","name":"Camden Park Shiraz, Byrne Vineyards","note":"Долина Баросса · Шираз","alias":"CAMDEN PARK SHIRAZ, BYRNE VINEYARDS","ru":"Камден Парк Шираз, Бёрн Виньярдз","mass":"750 мл","cost":4100,"key":216,"id":343,"g":31,"by":0,"order":305},{"card":2,"group":"Красные вина","part":"Южная Африка","name":"KWV Classic Shiraz","note":"Западный Кейп · Шираз","alias":"KWV CLASSIC SHIRAZ","ru":"Квв Классик Шираз","mass":"750 мл","cost":5800,"key":217,"id":344,"g":31,"by":0,"order":306},{"card":2,"group":"Красные вина","part":"Грузия","name":"Dugladze Kindzmarauli","note":"Кахетия · Саперави","alias":"DUGLADZE KINDZMARAULI","ru":"Дугладзе Киндзмараули","mass":"750 мл","cost":4100,"key":218,"id":345,"g":31,"by":0,"order":307}],"names":["Завтрак до 14:00","Стартеры","Холодные закуски","Салаты","Горячие закуски","Паста","Супы","Пицца/фокачча/хлеб","Мангал","Горячие блюда","Гарниры","Десерты","Детское меню","Пиво","Свежевыжатые соки","Безалкогольные коктейли","Молочные коктейли","Вода","Домашние напитки","Напитки","Согревающие напитки","Кофе","Чай","Авторские чаи","Элитные чаи","Травяной чай","Вина по бокалам","Шампанские вина","Игристые вина","Белые вина","Розовые вина","Красные вина"],"crops":[[0.016575,0.09047,0.312155,0.25],[0.358195,0.096685,0.641805,0.259669],[0.69337,0.095994,0.974217,0.236878],[0.040516,0.325967,0.313076,0.484116],[0.353591,0.319751,0.637201,0.481354],[0.688766,0.312845,0.973297,0.470304],[0.027624,0.541436,0.309392,0.70511],[0.35267,0.527624,0.64733,0.712707],[0.679558,0.539365,0.977901,0.706492],[0.018416,0.774862,0.313996,0.956492],[0.357274,0.780387,0.635359,0.957873],[0.683241,0.773481,0.966851,0.947514],[0.035912,0.05663,0.322284,0.247928],[0.35175,0.054558,0.650092,0.25],[0.678637,0.062155,0.97698,0.236878],[0.026703,0.292127,0.325967,0.480663],[0.349908,0.299724,0.640884,0.481354],[0.662063,0.289365,0.977901,0.477901],[0.020258,0.518646,0.32965,0.72721],[0.356354,0.53384,0.639963,0.718923],[0.661142,0.520028,0.97698,0.72721],[0.03407,0.769337,0.315838,0.973066],[0.335175,0.757597,0.654696,0.974448],[0.674954,0.787983,0.963168,0.952348],[0.017495,0.047652,0.309392,0.225138],[0.344383,0.044199,0.652855,0.220994],[0.686924,0.043508,0.980663,0.218232],[0.017495,0.296961,0.3186,0.458564],[0.347145,0.286602,0.651934,0.470304],[0.687845,0.30732,0.976059,0.44337],[0.035912,0.531768,0.293738,0.71547],[0.356354,0.525552,0.651934,0.720994],[0.68232,0.542127,0.97698,0.707873],[0.016575,0.763122,0.305709,0.978591],[0.348987,0.786602,0.64825,0.964779],[0.674033,0.779006,0.98895,0.973066],[0.021179,0.05732,0.322284,0.221685],[0.356354,0.05663,0.64733,0.220994],[0.677716,0.051105,0.96593,0.220994],[0.016575,0.308011,0.31768,0.471685],[0.349908,0.305249,0.650092,0.459945],[0.674954,0.311464,0.985267,0.468923],[0.015654,0.558702,0.315838,0.708564],[0.349908,0.549724,0.650092,0.714088],[0.680479,0.552486,0.981584,0.708564],[0.014733,0.796271,0.320442,0.96547],[0.349908,0.793508,0.638122,0.967541],[0.674954,0.808011,0.984346,0.95511],[0.027624,0.058011,0.310313,0.247238],[0.357274,0.063536,0.638122,0.244475],[0.676796,0.062845,0.970534,0.232044],[0.025783,0.298343,0.311234,0.485497],[0.348066,0.314227,0.631676,0.459254],[0.656538,0.292127,0.972376,0.48826],[0.028545,0.542818,0.312155,0.70511],[0.341621,0.54558,0.622468,0.708564],[0.660221,0.531768,0.977901,0.722376],[0.028545,0.78453,0.321363,0.946823],[0.337937,0.781077,0.635359,0.963398],[0.662983,0.787983,0.968692,0.950276],[0.030387,0.060083,0.325046,0.244475],[0.355433,0.049724,0.631676,0.244475],[0.674954,0.072514,0.968692,0.23895],[0.018416,0.298343,0.314917,0.482044],[0.342541,0.301105,0.64733,0.468923],[0.684162,0.290746,0.965009,0.477901],[0.048803,0.560083,0.299263,0.68163],[0.345304,0.529006,0.642726,0.708564],[0.674954,0.526934,0.968692,0.70511],[0.037753,0.790055,0.3186,0.93232],[0.339779,0.773481,0.641805,0.948895],[0.674954,0.78453,0.967772,0.934392]]};
const src={"j14":"../assets/14.jpg","j17":"../assets/17.jpg","base":"../assets/base.webp","l0":"../assets/l0.webp","l1":"../assets/l1.webp","l2":"../assets/l2.webp","l3":"../assets/l3.webp","l4":"../assets/l4.webp","l5":"../assets/l5.webp","levitate":"../assets/levitate.webp","logo":"../assets/logo.webp","p11":"../assets/p11.jpg","p15":"../assets/p15.jpg","p17":"../assets/p17.jpg","p18":"../assets/p18.webp","p19":"../assets/p19.webp","p20":"../assets/p20.jpg","p22":"../assets/p22.jpg","p23":"../assets/p23.jpg","p25":"../assets/p25.jpg","p26":"../assets/p26.jpg","p27":"../assets/p27.webp","p30":"../assets/p30.jpg","p32":"../assets/p32.webp","p33":"../assets/p33.jpg","p34":"../assets/p34.jpg","p35":"../assets/p35.jpg","p37":"../assets/p37.jpg","p39":"../assets/p39.jpg","p40":"../assets/p40.webp","p41":"../assets/p41.jpg","p48":"../assets/p48.webp","p49":"../assets/p49.jpg","p64":"../assets/p64.jpg","p65":"../assets/p65.jpg","p66":"../assets/p66.jpg","p75":"../assets/p75.jpg","p76":"../assets/p76.webp","p8":"../assets/p8.jpg","p9":"../assets/p9.webp","pass":"../assets/pass.webp","pizza":"../assets/pizza.webp","plated":"../assets/plated.webp","rest":"../assets/rest.webp","salmon":"../assets/salmon.webp","stone":"../assets/stone.webp","t11":"../assets/t11.webp","t15":"../assets/t15.webp","t17":"../assets/t17.webp","t18":"../assets/t18.webp","t19":"../assets/t19.webp","t20":"../assets/t20.webp","t22":"../assets/t22.webp","t23":"../assets/t23.webp","t25":"../assets/t25.webp","t26":"../assets/t26.webp","t27":"../assets/t27.webp","t29":"../assets/t29.webp","t30":"../assets/t30.webp","t32":"../assets/t32.webp","t33":"../assets/t33.webp","t34":"../assets/t34.webp","t35":"../assets/t35.webp","t37":"../assets/t37.webp","t39":"../assets/t39.webp","t40":"../assets/t40.webp","t41":"../assets/t41.webp","t48":"../assets/t48.webp","t49":"../assets/t49.webp","t52":"../assets/t52.webp","t64":"../assets/t64.webp","t65":"../assets/t65.webp","t66":"../assets/t66.webp","t75":"../assets/t75.webp","t76":"../assets/t76.webp","t8":"../assets/t8.webp","t9":"../assets/t9.webp","trays":"../assets/trays.webp"};
const popular=[32,29,40,39,49,26,25,41,52];
const slidePhoto=d=>d.id===32?'rest':d.photo;
const slideName=d=>d.id===26?'Уха «Поместье»':d.name;
const slideMeta=d=>d.by?money(d.by)+' за 100 гр · от '+d.mass:d.mass+' · '+cost(d);
let currentSlide=0,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function slideMarkup(){
 const d=menu[popular[currentSlide]];
 const dots=popular.map((id,i)=>btn('pick','<i></i>',i,'dot','aria-label="'+slideName(menu[id])+'" aria-pressed="'+(i===currentSlide)+'"')).join('');
 return '<section class="feature" aria-roledescription="карусель" aria-label="Популярные блюда">'+
 '<img class="cover active" alt="" fetchpriority="high" src="'+src[slidePhoto(d)]+'"><img class="cover" alt="">'+
 '<div class="shade"></div><canvas aria-hidden="true" width="1170" height="960"></canvas><div class="tagline">Популярные блюда</div>'+
 btn('dish','<span><strong>'+slideName(d)+'</strong><small>'+slideMeta(d)+'</small></span><i>'+icon('M5 19 19 5M6 5h13v13')+'</i>',d.id,'peek')+
 '<div class="player">'+dots+'</div></section>';
}
async function featuredParts(d){
 const result=[];
 const add=(pic,box,w,h,text,x,y,ratio=1)=>{
  result.push({pic,box:box.map((n,i)=>n*(i%2?pic.height/h:pic.width/w)),text,x,y,ratio});
 };
 if(d.id===52){
  const [p,b]=await Promise.all([load('pizza'),load('base')]);
  const part=(box,t,x,y)=>add(p,box,1536,1024,t,x,y);
  part([23,18,708,322],'Рукола',200,176);
  part([796,99,714,212],'Креветки',222,200);
  part([39,449,696,165],'Лосось',158,248);
  part([808,415,684,224],'Кальмар',258,190);
  part([20,718,721,258],'Цукини',214,235);
  part([787,730,720,244],'Страчателла',211,217);
  add(pizzaCrust(b),[0,0,806,598],806,598,'Основа пиццы',207,229,1.52);
 }else{
  const [p,source]=await Promise.all([load('salmon'),load(slidePhoto(d))]);
  const fillet=document.createElement('canvas');fillet.width=310;fillet.height=324;
  const c=fillet.getContext('2d');c.translate(-407,-243);
  c.clip(new Path2D('M409 278 Q415 252 432 246Q442 243 458 248L505 264L560 276Q590 279 602 300Q629 318 643 357L664 400Q671 421 689 439Q712 466 714 488Q720 511 704 535Q694 546 672 555Q643 569 631 562L602 529L557 477L525 432L494 384L469 344L436 317Q408 300 409 278Z'));c.drawImage(source,0,0);
  add(fillet,[0,0,310,324],310,324,'Лосось на гриле',191,214);
  add(p,[104,92,473,422],1254,1254,'Огурец',152,216);
  add(p,[675,95,490,458],1254,1254,'Устричные грибы',236,170);
  add(p,[651,744,550,421],1254,1254,'Соус Унаги',280,216);
  add(p,[23,753,578,402],1254,1254,'Крем из тыквы',177,248,1.48);
  add(lemonSlice(source),[0,0,216,192],216,192,'Лимон',86,208);
 }
 return result;
}
// The serving surface stays below the food throughout both directions of motion.
function drawFeature(canvas,scene,p,clock=0){
 const W=390,width=canvas.clientWidth||390,height=canvas.clientHeight||322;
 const H=Math.round(height*W/width),bottom=(width>410?112:98)*W/width;
 if(scene.paint){
  if(canvas.height!==H*3)canvas.height=H*3;
  scene.paint(canvas.getContext('2d'),p,true,clock);return;
 }
 const short=H-bottom,parts=scene.food,n=parts.length;
 if(!scene.bg||scene.height!==H||scene.bottom!==bottom){
  scene.bg=serviceLayer(scene.id,scene.trays,scene.stone,true,H,bottom);
  scene.height=H;scene.bottom=bottom;
  canvas.height=H*3;
 }
 const c=canvas.getContext('2d');
 c.save();c.scale(canvas.width/W,canvas.height/H);
 c.drawImage(scene.bg,0,0,W,H);
 const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 const cols=Math.ceil(n/(n<=3?1:2));
 const available=short-Math.min(1.24,short/220)*80;
 for(let i=n-1;i>=0;i--){
  const {pic,box,text,x,y,ratio=1}=parts[i],second=i>=cols;
  const rowCount=second?n-cols:cols,cell=(W-14)/rowCount;
  const f=smooth((p-.019*i)/.84),arc=Math.sin(f*Math.PI);
  const a=box[2]/box[3]*ratio;
  const maxH=n<=3?available*.57:available*.31;
  const w=Math.min(cell*.84,maxH*a),h=w/a;
  const X=7+cell*((i%cols)+.5),Y=available*(n<=3?.42:second?.69:.20);
  const ox=x*W/414,oy=H*.49+(y-215)*.78;
  c.save();
  c.translate(ox+(X-ox)*f+arc*(i%2?11:-11),oy+(Y-oy)*f-arc*(14+i*2));
  c.rotate(arc*(i%2?.13:-.13));c.scale(.74+.26*f,.74+.26*f);
  c.globalAlpha=smooth(p/.28);
  c.shadowColor='#080401aa';c.shadowBlur=10;c.shadowOffsetY=6;
  c.drawImage(pic,...box,-w/2,-h/2,w,h);c.restore();
  c.save();c.fillStyle='#ffefd7';c.font='500 13.5px -apple-system, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.globalAlpha=smooth((f-.59)/.41);
  {
   const lines=[];
   const maxW=cell-3;
   for(const word of text.split(' ')){
    const k=lines.length-1,seq=lines[k]+' '+word;
    if(k<0||c.measureText(seq).width>maxW)lines.push(word);else lines[k]=seq
   }
   lines.forEach((v,j)=>c.fillText(v,X,Y+maxH/2+11+14*j,maxW));
  }
  c.restore();
 }
 c.restore();
}
function startSlider(){
 const hero=q('.feature'),peek=q('.peek'),dots=[...hero.querySelectorAll('.dot')];
 const photos=[...hero.querySelectorAll('.cover')],canvas=q('.feature canvas');
 const duration=6400;
 let live=true,stamp=0,wanted=currentSlide,point=null,visible=true,down=false,swiped=false;
 let elapsed=0,frame=0,last=0,parts=null,waiting=false,prepared=false,phase=-1,ready=false;
 const step=n=>(n+popular.length)%popular.length;
 const active=()=>live&&!paused&&visible&&!document.hidden&&!down&&document.activeElement!==field&&!waiting&&ready;
 function schedule(){
  cancelAnimationFrame(frame);frame=0;last=0;
  if(active())frame=requestAnimationFrame(tick);
 }
 function draw(p){
  if(phase===p&&!(parts?.paint&&p===1)&&(!p||!parts||parts.width===canvas.clientWidth&&parts.h===canvas.clientHeight))return;
  phase=p;
  const fade=Math.min(1,p*2.7);hero.style.setProperty('--unfold',fade*fade*(3-2*fade));
  if(parts&&(p>0||parts.paint)){
   parts.width=canvas.clientWidth;parts.h=canvas.clientHeight;
   drawFeature(canvas,parts,p,elapsed);
   hero.classList.toggle('gravity',!!parts.paint);
  }
 }
 function tick(t){
  if(!active())return;
  const dt=last?Math.min(70,t-last):0;last=t;
  elapsed+=dt;
  if(!prepared&&elapsed>900){
   prepared=true;load(slidePhoto(menu[popular[step(currentSlide+1)]])).catch(()=>{});
  }
  if(!parts&&elapsed>=1500&&!hero.classList.contains('static'))elapsed=1500;
  dots[currentSlide].style.setProperty('--progress',Math.min(1,elapsed/duration));
  if(parts){
   const f=parts.paint?Math.min((elapsed-1050)/1560,(5570-elapsed)/1380):Math.min((elapsed-1650)/890,(5030-elapsed)/900);
   draw(Math.max(0,Math.min(1,f)));
  }
  if(elapsed>=duration){show(step(wanted+1));return}
  frame=requestAnimationFrame(tick);
 }
 function reset(){
  elapsed=0;prepared=false;parts=null;waiting=false;ready=false;phase=-1;hero.classList.remove('gravity');draw(0);
  hero.classList.remove('static');
  dots.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===currentSlide));b.style.setProperty('--progress',0)});
  const d=menu[popular[currentSlide]],token=stamp;
  load(slidePhoto(d)).then(()=>{
   if(!live||token!==stamp)return;
   ready=true;schedule();
   if(!paused)prepare(d,token);
  }).catch(()=>{if(live&&token===stamp){hero.classList.add('static');ready=true;schedule()}});
 }
 function prepare(d,token){
  const expiry=setTimeout(()=>{if(live&&token===stamp&&!parts)hero.classList.add('static')},4500);
  makeScene(d,true).then(items=>{
   if(live&&token===stamp&&!hero.classList.contains('static')){parts=items;phase=-1;}
  }).catch(()=>{if(live&&token===stamp)hero.classList.add('static')}).finally(()=>clearTimeout(expiry));
 }
 async function show(index){
  const n=++stamp,d=menu[popular[index]];wanted=index;waiting=true;schedule();
  if(currentSlide!==index){
   try{
    await load(slidePhoto(d));
    if(!live||n!==stamp)return;
    const next=photos.find(im=>!im.classList.contains('active'));
    next.src=src[slidePhoto(d)];
    if(next.decode)await next.decode().catch(()=>{});
    if(!live||n!==stamp)return;
    currentSlide=index;peek.dataset.id=d.id;
    peek.querySelector('strong').textContent=slideName(d);peek.querySelector('small').textContent=slideMeta(d);
    for(const im of photos)im.classList.toggle('active',im===next);
   }catch{if(n!==stamp||!live)return;wanted=index}
  }
  reset();
 }
 function click(e){
  const b=e.target.closest('button');
  if(!b)return;
  if(swiped&&e.detail){e.preventDefault();e.stopPropagation();swiped=false;return}
  if(b.dataset.act==='pick')show(Number(b.dataset.id));
 }
 function key(e){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(step(wanted+(e.key==='ArrowRight'?1:-1)))}
 }
 function begin(e){
  if(!e.isPrimary)return;
  down=true;swiped=false;point=[e.clientX,e.clientY];schedule();
 }
 function end(e){
  if(!point||!e.isPrimary)return;
  const dx=e.clientX-point[0],dy=e.clientY-point[1];point=null;down=false;
  if(e.type==='pointerup'&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){
   swiped=true;show(step(wanted+(dx<0?1:-1)));
  }else schedule();
 }
 hero.addEventListener('click',click);hero.addEventListener('keydown',key);hero.addEventListener('pointerdown',begin);
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
 field.addEventListener('focus',schedule);field.addEventListener('blur',schedule);
 document.addEventListener('visibilitychange',schedule);
 const observer=window.IntersectionObserver?new IntersectionObserver(es=>{visible=es[0].isIntersecting;schedule()}):null;
 observer?.observe(hero);
 reset();
 dispose=()=>{live=false;stamp++;cancelAnimationFrame(frame);observer?.disconnect();
  window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end);
  field.removeEventListener('focus',schedule);field.removeEventListener('blur',schedule);
  document.removeEventListener('visibilitychange',schedule)};
}

const root=document.getElementById('pp-flow'),q=s=>root.querySelector(s),box=q('.content'),foot=q('footer'),field=q('input'),find=q('.finder');
const btn=(a,t,id='',cls='',more='')=>'<button type="button" class="control '+cls+'" data-act="'+a+'" data-id="'+id+'" '+more+'>'+t+'</button>';
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
const arrow=icon('M9 5l7 7-7 7'),stack=icon('M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5');
const money=v=>String(v).replace(/(\d)(?=(\d{3})+$)/g,'$1 ')+' ₽';
const cost=(d,num=1)=>(d.by?'от ':'')+money(d.cost*num);
const measure=d=>(d.by?'от ':'')+d.mass+(d.by?' · '+money(d.by)+' за 100 гр':'');
const back=t=>btn('back',arrow+t,'','back');
const title=(t,sub='')=>'<div class="split"><h2>'+t+'</h2><span class="count">'+sub+'</span></div>';
root.style.setProperty('--mark','url("'+src.logo+'")');
const initial=()=>({tab:0,group:-1,part:0,search:'',mode:'menu',id:-1,limit:10});
const ordered=menu.filter(d=>!d.archived).sort((a,b)=>a.order-b.order);
const special=[...popular.map(i=>menu[i]),...ordered.filter(d=>d.photo&&!popular.includes(d.id))];
const clean=x=>x.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').replace(/стейк[а-я]*/g,'стейк').replace(/кревет[а-я]*/g,'кревет').replace(/лосос[а-я]*/g,'лосос').replace(/кури[а-я]*/g,'кури').replace(/цыплен[а-я]*/g,'кури').replace(/гриб[а-я]*/g,'гриб').replace(/рыб[а-я]*/g,'рыб').replace(/руккол/g,'рукол').replace(/цу[к]+ини/g,'цукини').replace(/помидор[а-я]*/g,'томат').replace(/томат[а-я]*/g,'томат').trim();
const aliases={26:'уха поместье',29:'стейк лосося рыба',28:'рыба',39:'стейк миньон',40:'рибай',41:'каре ягненка ягнятина',49:'лосось аль сальмоне',52:'рукола морепродукты'};
const searchIndex=menu.map(d=>clean([d.name,d.note,d.printed,d.part,names[d.g],d.ru,d.alias,d.mass,d.card===2?'вино винная карта':d.card===1?'барная карта напитки':'',names[d.g]==='Свежевыжатые соки'?'фреш':'',aliases[d.id],d.layers?.map(r=>r[1]).join(' ')].join(' ')));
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
async function makeScene(d,partsOnly=false){
 if(d.id===32){
  const paint=antigravity(...await Promise.all([load('pass'),load('levitate')]));
  return partsOnly?{id:32,paint}:paint;
 }
 const table=Promise.all([load('trays'),load('stone')]);
 if(partsOnly){
  const [[trays,stone],food]=await Promise.all([table,d.layers?standardParts(d,true):featuredParts(d)]);
  return {id:d.id,trays,stone,food};
 }
 if(!d.layers){
  const K=['j14','j17','pizza','salmon','base'];
  const [[trays,stone],imgs]=await Promise.all([table,Promise.all(K.map(async k=>[k,await load(k)]))]);
  const scene=kitchen(Object.fromEntries(imgs),(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return v},Path2D,serviceLayer(d.id,trays,stone));
  return (ctx,p)=>scene.draw(ctx,d.id===52?0:1,p);
 }
 return standardParts(d,false,table);
}
async function standardParts(d,partsOnly,table){
 const keys=[...new Set(d.layers.filter(([id])=>id>=0).map(([id])=>id>=72?'pizza':'l'+Math.floor(id/12)))];
 const [pic,layers,serving]=await Promise.all([load(d.photo),Promise.all(keys.map(async k=>[k,await load(k)])),table]);
 const bg=partsOnly?null:serviceLayer(d.id,serving[0],serving[1]);
 return layersFor(d,pic,Object.fromEntries(layers),crops,partsOnly,bg);
}
const limited=window.matchMedia('(prefers-reduced-motion: reduce)');
function wire(d,preview){
 const pic=q('.pic'),can=q('canvas'),ctx=can.getContext('2d'),hint=q('.reveal span'),reveal=q('.reveal');
 const ratio=Math.min(3,Math.max(2,window.devicePixelRatio||1));
 can.width=414*ratio;can.height=(d.id===32?478:430)*ratio;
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
   const elapsed=(t-start)/(d.id===32?1.54:1);
   const u=Math.max(0,Math.min(1,elapsed/540,(1330-elapsed)/510));
   if(elapsed>=1330||limited.matches){stopIntro();now=dest=0;put(0);return}
   now=.4*(d.id===32?u:u*u*(3-2*u));put(now);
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
 if(d.id===126)return '<p class="hint extra">'+d.name+' · '+d.mass+' · '+money(d.cost)+'</p>';
 const count=bag[d.id]||0;
 const meta=[measure(d),d.card?names[d.g]:'',d.card&&d.part?d.part:'',d.noDiscount?'Без скидок':'',d.g===12?'Детское меню':d.g===0?'до 14:00':!d.card&&d.part&&s.search&&!cart?d.part:'',!cart?d.note:''].filter(Boolean).join(' · ');
 const name=(waiter?count+' × ':'')+(cart&&d.part&&d.g===8&&d.part!=='Стейки'?d.part+' · ':'')+d.name+'<small>'+meta+(cart?' · '+cost(d,count):'')+'</small>';
 const head=d.photo&&!cart?btn('dish','<span class="thumb"><img loading="lazy" src="'+src['t'+d.id]+'" alt="">'+stack+'</span><span>'+name+'</span>',d.id,'name open'):'<span class="name">'+name+'</span>';
 const ops=waiter?'':cart?'<div class="qty">'+btn('minus','−',d.id,'touch','aria-label="Убрать одну порцию — '+d.name+'"')+'<span>'+count+'</span>'+btn('plus','+',d.id,'touch','aria-label="Добавить порцию — '+d.name+'"')+'</div>':'<div class="price">'+cost(d)+'</div>'+btn(count?'bag':'plus',count?'✓ '+count:'+',d.id,'touch'+(count?' on':''),'aria-label="'+(count?'В выборе — ':'Добавить — ')+d.name+'"');
 return '<div class="line">'+head+ops+'</div>'
}
const cardTitles=['Меню','Барная карта','Винная карта'];
const cardGroups=cardTitles.map((_,i)=>[...new Set(ordered.filter(d=>(d.card||0)===i).map(d=>d.g))]);
const categoryCount=g=>new Set(ordered.filter(d=>d.g===g).map(d=>d.key)).size;
function drinkRow(offer,searched){
 const d=offer[0];
 const info=[searched?names[d.g]:'',searched?d.part:'',d.ru,d.note].filter(Boolean);
 const lines=offer.map(x=>{
  const n=bag[x.id]||0;
  const add=btn(n?'bag':'plus',n?'✓ '+n:'+',x.id,'touch'+(n?' on':''),'aria-label="'+(n?'В выборе — ':'Добавить — ')+x.name+', '+x.mass+'"');
  return '<div class="pour"><span>'+x.mass+'</span><strong>'+money(x.cost)+'</strong>'+add+'</div>'
 }).join('');
 return '<article class="drink"><div class="caption"><h3>'+d.name+'</h3>'+info.map(t=>'<p>'+t+'</p>').join('')+'</div><div class="sizes">'+lines+'</div></article>'
}
function list(){
 const term=clean(s.search),searched=!!s.search.trim(),g=s.group;
 let rows=ordered.filter(d=>searched?term!==''&&term.split(' ').every(w=>searchIndex[d.id].includes(w)):d.g===g);
 const parts=[...new Set(rows.map(d=>d.part).filter(Boolean))];
 const label=searched?'Сбросить поиск':s.tab?cardTitles[s.tab]:'Все разделы';
 let html=back(label);
 if(!searched&&g===8){
  html+=title(names[g],String(rows.length));
  html+='<div class="tools">'+parts.map((p,i)=>btn('part',p,i,'','aria-pressed="'+(s.part===i)+'"')).join('')+'</div>';
  rows=rows.filter(d=>d.part===parts[s.part]);
 }
 const sets=[];
 for(const d of rows){
  if(d.card&&sets.at(-1)?.[0].key===d.key)sets.at(-1).push(d);
  else sets.push([d]);
 }
 if(searched||g!==8)html+=title(searched?'Результаты':names[g],String(sets.length));
 if(!searched&&names[g]==='Кофе')html+='<p class="addition">Альтернативное молоко +80 ₽</p>';
 if(!searched&&['Чай','Травяной чай','Авторские чаи','Элитные чаи'].includes(names[g]))html+='<p class="addition">К чаю можно добавить имбирь, мяту или чабрец по 80 ₽</p>';
 if(!sets.length)html+='<p class="empty">Ничего не нашли. Попробуйте другое название или ингредиент.</p>';
 let prev='';
 for(const set of sets.slice(0,s.limit)){
  const d=set[0];
  if(!searched&&d.card&&d.part&&prev!==d.part){
   html+='<h3 class="region">'+d.part+'</h3>';prev=d.part;
  }
  html+=d.card?drinkRow(set,searched):row(d);
 }
 if(sets.length>s.limit)html+=btn('more','Показать ещё · '+(sets.length-s.limit),'','more');
 return html;
}
function home(){
 const groups=cardGroups[s.tab];
 if(s.tab){
  const cards=groups.map(g=>btn('cat','<span>'+names[g]+'</span><small>'+categoryCount(g)+'</small>'+arrow,g)).join('');
  return btn('home',arrow+'К меню','','back')+title(cardTitles[s.tab])+'<div class="directory">'+cards+'</div>';
 }
 const html='<div class="cats">'+groups.map(i=>btn('cat','<span>'+names[i].replaceAll('/','/<wbr>')+'</span>'+arrow,i)).join('')+'</div>';
 return '<div class="overview">'+slideMarkup()+'<section class="sections"><div class="cap"><h2>Меню</h2></div>'+html+'</section></div>';
}
function detail(d){
 const alt=d.layers?d.layers.map((v,i)=>i?v[1].toLowerCase():v[1]).join(', '):d.note;
 return '<div class="dishTop">'+back('К меню')+'<div class="steps">'+btn('prev',arrow,'','before','aria-label="Предыдущее блюдо"')+'<span>'+(special.indexOf(d)+1)+' / '+special.length+'</span>'+btn('next',arrow,'','','aria-label="Следующее блюдо"')+'</div></div>'+
 '<button type="button" class="pic" aria-label="Разобрать на ингредиенты"><img class="fallback" alt="'+d.name+'" src="'+src[d.id===32?'plated':d.photo]+'"><canvas hidden role="img" aria-label="'+alt+'"></canvas></button>'+
 '<div class="solo"><div class="strip"><i></i></div><div class="meters"><span>'+(d.part||names[d.g])+' · '+measure(d)+'</span><span class="cue">Листайте вниз</span></div>'+title(d.name)+'<p class="hint">'+(d.note||(d.name.length>43?'':alt))+(d.noDiscount?' · Без скидок':'')+'</p></div>'+
 '<button class="reveal" type="button" aria-expanded="false">'+stack+'<span>Разобрать на ингредиенты</span>'+arrow+'</button>'
}
function render(y=0,preview=false){
 dispose();dispose=()=>{};
 const {num,sum,min}=total(),normal=s.mode==='menu',wait=s.mode==='waiter',dish=s.mode==='dish';
 document.body.classList.toggle('viewing',dish);
 const landing=normal&&!s.search.trim()&&s.group<0&&s.tab===0;
 root.classList.toggle('landing',landing);
 const b=q('.bag b');b.textContent=num;b.hidden=!num;
 q('.bag small').textContent=num?sum:'';
 q('.dock').hidden=dish||wait;
 q('.maps').hidden=!normal;
 root.querySelectorAll('.maps button').forEach(b=>b.setAttribute('aria-pressed',String(!s.search&&Number(b.dataset.id)===s.tab)));
 field.placeholder=s.tab===2?'Вино, страна или сорт винограда':s.tab===1?'Напиток или ингредиент':'Блюдо или ингредиент';
 field.setAttribute('aria-label',field.placeholder);
 find.hidden=!normal;if(field.value!==s.search)field.value=s.search;
 root.querySelectorAll('.dock button').forEach((a,i)=>a.setAttribute('aria-pressed',String(i===(s.mode==='bag'?1:normal&&s.search?2:0))));
 let html='',action='';
 if(normal){
  html=s.search.trim()||s.group>=0?list():home();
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
 document.title=(dish?menu[s.id].name:wait?'Для официанта':s.mode==='bag'?'Мой выбор':cardTitles[s.tab])+' — Поместье-Парк';
 window.scrollTo(0,y);if(dish)wire(menu[s.id],preview);else if(landing)startSlider();
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
const stamp=()=>({pp:3,s,depth,y:window.scrollY});
const remember=()=>history.replaceState(stamp(),'');
function visit(state,replace=false){
 if(!replace){remember();depth++}s=state;
 history[replace?'replaceState':'pushState']({...stamp(),y:0},'');render(0,s.mode==='dish');
}
function goBack(){if(depth>0)history.back();else visit(initial(),true)}
window.addEventListener('popstate',e=>{const h=e.state;if(h?.pp!==3){s=initial();depth=0;render();return}depth=h.depth;s=h.s;render(h.y)});
root.addEventListener('click',e=>{
 const a=e.target.closest('button[data-act]');if(!a)return;
 const id=Number(a.dataset.id),op=a.dataset.act;
 if(op==='home'){visit(initial(),s.mode==='menu'&&!s.search&&s.group<0&&s.tab===0);return}
 if(op==='card'){if(id===s.tab&&s.group<0&&!s.search)return;visit({...initial(),tab:id},s.mode==='menu'&&!!s.tab&&s.group<0&&!s.search);return}
 if(op==='search'){
  if(s.mode!=='menu')visit(initial());
  window.scrollTo(0,0);field.focus({preventScroll:true});field.select();return
 }
 if(op==='back'){
  if(s.search&&s.mode==='menu'){s.search='';s.limit=50;render();remember()}else goBack();return
 }
 if(op==='bag'){if(s.mode==='bag'||s.mode==='waiter')goBack();else visit({...s,mode:'bag'});return}
 if(op==='cat'){visit({...s,group:id,part:0,limit:50});return}
 if(op==='part'){s.part=id;s.limit=50;render();remember();return}
 if(op==='dish'){visit({...s,mode:'dish',id});return}
 if(op==='waiter'){visit({...s,mode:op});return}
 if(op==='next'||op==='prev'){
 const idx=special.findIndex(x=>x.id===s.id);visit({...s,id:special[(idx+special.length+(op==='next'?1:-1))%special.length].id},true);return
 }
 if(op==='more'){s.limit+=10;render(window.scrollY);return}
 if(op==='plus'||op==='minus'||op==='add'){
  const v=Math.min(99,(bag[id]||0)+(op==='minus'?-1:1));if(v<=0)delete bag[id];else bag[id]=v;
  save();if(op==='add')goBack();else render(window.scrollY);
 }
});
field.addEventListener('keydown',e=>{if(e.key==='Enter')field.blur()});
field.addEventListener('input',()=>{s.search=field.value;s.limit=10;render();remember()});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.activeElement!==field)goBack()});
if(history.state?.pp===3){depth=history.state.depth;s=history.state.s;render(history.state.y)}else{render();remember()}

})();
