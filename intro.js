// Intro di 15 secondi: un tocco la salta.
(()=>{
const c=document.createElement('canvas'),x=c.getContext('2d');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:10;touch-action:none';
document.body.append(c);
const head=new Image(),logo=new Image();head.src='head.png';logo.src='icon-512.png';
let start,done=false;
const end=()=>{done=true;c.remove()};
c.onclick=end;head.onerror=end;
const box=(l,t,w,h,col,r=0)=>{x.fillStyle=col;x.beginPath();x.roundRect?x.roundRect(l,t,w,h,r):x.rect(l,t,w,h);x.fill()};
const line=(col,w,...p)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()};
const dot=(a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const rnd=n=>Math.abs(Math.sin(n*127.1)*43758.5)%1;

// Palazzo popolare: intonaco, balconi, persiane, panni stesi, condizionatori e antenne.
function building(px,i){
  const floors=5+i%2,top=285-floors*40;
  box(px,top,196,285-top,['#b9826a','#c4a97d','#a9a39a','#b56f5d'][i%4]);
  box(px,top-6,200,8,'#6d5a52');line('#333',2,px+40,top-6,px+40,top-30,px+28,top-30,px+52,top-30);
  for(let f=0;f<floors;f++)for(let k=0;k<3;k++){
    const a=px+18+k*62,b=top+8+f*40,n=rnd(i*31+f*7+k);
    box(a-2,b-2,30,30,'#e5ded2');box(a,b,26,28,n>.7?'#ffd983':'#2c3444');
    if(n<.35){box(a,b,12,28,'#3f6b57');for(let s=4;s<28;s+=5)line('#2b4a3c',1,a,b+s,a+12,b+s)}
    if((f+k+i)%2){box(a-8,b+28,42,4,'#776b66');for(let s=-8;s<=34;s+=6)line('#2e2e33',1,a+s,b+16,a+s,b+30);line('#2e2e33',2,a-8,b+16,a+34,b+16)}
    if(n>.82){line('#ddd',1,a-10,b+17,a+38,b+17);['#e11d48','#f8fafc','#0ea5e9'].forEach((col,j)=>box(a-6+j*14,b+17,9,13,col))}
    if(n>.55&&n<.64)box(a+30,b+12,14,10,'#d5d8da',2);
  }
  box(px+84,247,30,38,'#4a352e');
}
function kid(px,py,i,t){
  const col=['#ef4444','#22d3ee','#f59e0b','#84cc16','#e5e7eb'][i%5],g=Math.sin(t*5+i*2);
  line('#1f2937',7,px-5,py-34,px-7,py);line('#1f2937',7,px+5,py-34,px+7,py);
  box(px-11,py-66,22,36,col,8);line(col,6,px-9,py-60,px-18,py-46);line(col,6,px+9,py-60,px+19,py-52-g*8);
  dot(px,py-77,10,'#e8a982');dot(px,py-82,9,['#241a17','#5b3a1e','#111'][i%3]);
}
function walker(px,t,walking){
  const s=walking?Math.sin(t*5.5):.12,bob=walking?Math.abs(Math.cos(t*5.5))*4:0;
  x.save();x.translate(px,338-bob);
  for(const d of[-1,1]){
    const f=d*s*34,col=d<0?'#171226':'#241b3a';
    line(col,21,d*7,-100,d*7+f*.55,-55,f,-9);line('#22d3ee',3,d*14,-100,d*14+f*.55,-55,f+d*6,-12);
    box(f-9,-12,30,12,'#fff',6);box(f-9,-4,30,4,'#ec4899',2);
  }
  line('#4c1d95',17,-28,-165,-40-s*14,-128,-34-s*26,-98);dot(-34-s*26,-94,7,'#f2b28c');
  box(-33,-182,66,90,'#6d28d9',18);box(-33,-137,66,10,'#22d3ee');box(-33,-127,66,4,'#ec4899');
  line('#ddd6fe',3,3,-178,3,-95);
  line('#7c3aed',17,28,-165,42+s*14,-128,36+s*26,-98);line('#22d3ee',3,33,-164,48+s*14,-128);dot(36+s*26,-94,7,'#f2b28c');
  // Testa presa dal logo (270 x 315 ridotta).
  const k=.4;x.drawImage(head,-58,-288,270*k,315*k);
  // Occhiali: coprono gli occhi, poi scendono sul naso.
  const drop=17*Math.min(1,Math.max(0,(t-9.4)/1.2));
  x.save();x.translate(0,drop);
  const L=[-58+112*k,-288+133*k],R=[-58+185*k,-288+145*k];
  for(const e of[L,R]){box(e[0]-13,e[1]-9,26,17,'#08080c',7);line('#22d3ee',2,e[0]-8,e[1]-5,e[0]-1,e[1]-5)}
  line('#08080c',3,L[0]+12,L[1]-4,R[0]-12,R[1]-4);line('#08080c',3,L[0]-12,L[1]-4,-58+55*k,-288+150*k);
  x.restore();x.restore();
}
function frame(now){
  if(done)return;
  start??=now;const t=(now-start)/1000;
  if(t>=15)return end();
  const d=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;
  if(c.width!==w*d||c.height!==h*d){c.width=w*d;c.height=h*d}
  // Scena alta 360 unità, ancorata in basso; la larghezza segue lo schermo.
  const s=Math.min(h/360,w/300),W=w/s,H=h/s;
  x.setTransform(d*s,0,0,d*s,0,d*(h-360*s));
  const sky=x.createLinearGradient(0,360-H,0,285);sky.addColorStop(0,'#150a2e');sky.addColorStop(1,'#d9667f');
  box(0,360-H,W,H,sky);
  const move=Math.min(t,9)*34;
  for(let i=Math.floor(move*.6/200);i*200-move*.6<W;i++)building(i*200-move*.6,i);
  box(0,285,W,35,'#8b8790');box(0,320,W,40,'#3a3842');line('#d1d5db',3,0,320,W,320);
  for(let i=0;i<5;i++){
    const px=90+i*260-move;
    if(px<-100||px>W+100)continue;
    [-28,6,38].forEach((o,j)=>kid(px+o,306+j%2*5,i*3+j,t));
    const say=["Ciao N'bare","Ciao Vita","N'Bare - N'bare"][(i+Math.floor(t/2))%3];
    x.font='bold 12px sans-serif';x.textAlign='center';const bw=x.measureText(say).width+18;box(px+1-bw/2,194,bw,22,'#fff',10);x.fillStyle='#111';x.fillText(say,px+1,209);
  }
  walker(Math.min(W/2,-60+(W/2+60)*t/5),t,t<9);
  if(t>11.5){
    const a=Math.min(1,(t-11.5)/1.2),n=Math.min(W*.8,250)*(.7+.3*a);
    x.globalAlpha=a;box(0,360-H,W,H,'#0d0620');x.drawImage(logo,W/2-n/2,360-H/2-n/2,n,n);x.globalAlpha=1;
  }
  requestAnimationFrame(frame);
}
head.onload=()=>requestAnimationFrame(frame);
})();
