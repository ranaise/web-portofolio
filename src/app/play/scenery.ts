import { box, gradient, oval, poly, randomAt as rand, shape, star, tau, wrap, type Brush } from "./drawing";
import { zoneLength } from "./ocean";

// Color stops follow the distance travelled, so a paused scene never changes.
const palettes = [
  ["#59bdd9","#c4eee7","#ffe1a5","#ffb08a","#a6c4ce","#789fb9","#457f9b","#fcf5dc","#91c5de","#1d6476","#124059","#54d5d8","#1a9eb5","#115882","#0b335e"],
  ["#4799d3","#a4e3f4","#e3f7ff","#ffc8aa","#a1ccea","#79afda","#417fac","#fbffff","#8dcce9","#146a92","#194467","#54e7ea","#1faec6","#1a699a","#0b3c69"],
  ["#8078bd","#ee9da6","#ffcb91","#ff9968","#cf91a5","#986f98","#645989","#ffe2bc","#cca2ba","#574d7d","#3c3761","#fab891","#ab7696","#4f5385","#22295a"],
  ["#11163e","#1d4178","#497c9b","#97d5c3","#386788","#304f79","#23365c","#acd9f2","#6289b8","#1b3858","#101f3c","#53bbb9","#215c83","#133863","#081d3e"],
].map(row => row.map(color => parseInt(color.slice(1),16)));

function palette(zone: number, blend: number) {
  const row = palettes[zone % 4], next = palettes[(zone + 1) % 4];
  return row.map((a,i) => {
    const mix = (bit: number) => Math.round(((a >> bit) & 255) * (1 - blend) + ((next[i] >> bit) & 255) * blend);
    return `rgb(${mix(16)},${mix(8)},${mix(0)})`;
  });
}

function tree(c: Brush, x: number, y: number, h: number, ink: string) {
  poly(c,ink,x,y-h,x+h*.14,y-h*.56,x+h*.07,y-h*.58,x+h*.22,y-h*.26,x+h*.12,y-h*.3,
    x+h*.27,y,x-h*.25,y,x-h*.13,y-h*.33,x-h*.2,y-h*.29,x-h*.07,y-h*.59,x-h*.13,y-h*.58);
}

function peak(c: Brush, x: number, y: number, w: number, h: number, p: string[], shadow: string, light: string) {
  c.save(); c.translate(x,y); c.scale(w / 300,h / 180);
  shape(c,"M-182 0 L-137 -38 -106 -51 -79 -98 -59 -108 -42 -137 -33 -136 -3 -180 18 -154 31 -146 64 -105 78 -102 112 -55 174 0Z",gradient(c,-166,0,light,shadow));
  shape(c,"M-3 -180 L-17 -125 -11 -115 -32 -93 -41 -55 -57 -38 -65 -8 2 0 143 0 82 -62 60 -91 45 -96 31 -146 18 -154Z",shadow);
  shape(c,"M-130 -41L-106 -51 -79 -98 -59 -108 -42 -137 -33 -136 -3 -180 18 -154 31 -146 64 -105 78 -102 94 -78 59 -93 50 -92 31 -117 28 -103 0 -139 -17 -109 -33 -100 -49 -65 -49 -89 -80 -70 -65 -94Z",p[7]);
  shape(c,"M-3 -180L18 -154 31 -146 64 -105 78 -102 94 -78 59 -93 50 -92 31 -117 28 -103 0 -139 -17 -109 -33 -100 -17 -125Z",p[8]);
  shape(c,"M-38 -119L-77 -82 -60 -105ZM-7 -151L-27 -108 -24 -131ZM5 -161L25 -134 18 -149Z",light);
  shape(c,"M-76 -60L-98 -22 -87 -56ZM-17 -82L-28 -40 -10 -63ZM19 -103L41 -63 38 -82ZM80 -76L96 -50 103 -51Z",p[8]);
  c.restore();
}

function beacon(c:Brush,night:number) {
  c.save();
  c.translate(0,-23);
  if(night>.05){
    c.save(); c.globalAlpha=night*.36;
    const g=c.createLinearGradient(-255,0,0,0);
    g.addColorStop(0,"#ffedb400");g.addColorStop(1,"#fff5b2");
    poly(c,g,-5,-89,-265,-123,-265,-61,-5,-84);
    c.restore();
  }
  shape(c,"M-15 0 L-8 -75 8 -75 16 0Z","#fff3d6","#294358",1.6);
  shape(c,"M-13 -17 L-11 -39 12 -39 14 -17ZM-9 -60L-8 -73 9 -73 10 -60Z","#de493f");
  poly(c,"#2f486657",2,-74,8,-74,15,0,3,0);
  box(c,"#20384d",-4,-12,8,12,2);
  for(let i=0;i<2;i++) box(c,"#234255",-3,-30-22*i,4,7,2);
  box(c,"#162f46",-13,-80,26,5);
  box(c,"#23455e",-9,-94,18,14);
  box(c,"#ffdb79",-6,-93,12,11);
  box(c,"#fff7b4",-5,-93,5,10);
  poly(c,"#cc3832",-14,-94,-1,-105,14,-94);
  box(c,"#253c4f",-1,-113,2,10);
  oval(c,"#ffe7ab",0,-113,2.6);
  for(const x of [-13,13])box(c,"#193e55",x,-86,1,7);
  box(c,"#193e55",-13,-86,27,1);
  c.restore();
}

function headland(c: Brush, x:number, y:number, p:string[], kind:number, night:number) {
  c.save(); c.translate(x,y);
  for(let i=0;i<39;i++){
    const tx=-164+i*8;
    const size=(1-Math.abs(tx)/190)*(18+rand(i+12)*72);
    tree(c,tx,-10,size, i%3 ? p[9] : p[6]);
  }
  if(kind===0){
    c.save();c.translate(44,0);beacon(c,night);c.restore();
  } else if(kind===1) {
    for(let i=0;i<3;i++){
      const bx=-58+i*40,by=-36+Math.abs(i-1)*7;
      box(c,i===0?"#bb4a33":"#d6804b",bx,by,32,25);
      poly(c,"#fff1d7",bx-5,by,bx+5,by-13,bx+28,by-13,bx+37,by);
      box(c,"#2b4257",bx+7,by-20,5,10);
      for(let j=0;j<3;j++)box(c,"#ffe08a",bx+4+j*9,by+4,5,6);
    }
  } else if(kind===2){
    shape(c,"M-95 -15L-79 -61 -57 -68 -33 -115 1 -128 27 -94 49 -107 72 -83 109 -68 139 -16Z",p[8]);
    shape(c,"M-93 -18L-56 -66 -36 -59 -33 -115 1 -128 -9 -94 20 -19 34 -91 49 -107 48 -65 88 -14Z",p[7]);
  }
  shape(c,"M-194 0L-149 -15 -103 -18 -88 -26 -26 -32 27 -27 74 -27 119 -17 172 -9 206 0Z",p[10]);
  shape(c,"M-168 -8L-128 -17 -98 -18 -86 -29 -30 -34 -9 -31 28 -29 68 -31 115 -19 166 -10 117 -14 78 -22 44 -23 15 -20 -35 -26 -78 -20 -113 -12Z",p[7]);
  for(let j=0;j<9;j++) oval(c,p[10],-156+j*44,1+rand(j)*3,18+rand(j+10)*13,1.3);
  c.restore();
}

function waves(c: Brush, width:number, t:number, offset:number, tint:string, amp:number) {
  c.beginPath();c.moveTo(-3,9);
  for(let x=-3;x<width+10;x+=6){
    const y=Math.sin((x+offset)*.034+t*2.5)*amp+Math.sin((x+offset)*.09-t*1.6)*.8;
    c.lineTo(x,y);
  }
  c.strokeStyle=tint;c.lineWidth=2.5;c.stroke();
}

function kelp(c:Brush,w:number,h:number,scroll:number,t:number) {
  for(let k=0;k<Math.ceil(w/110)+2;k++){
    const i=k+Math.floor(scroll/110);
    const x=i*110-scroll+rand(i)*65;
    c.save();c.translate(x,h);
    c.scale(1,Math.min(1.6,h/310)*(.5+rand(i+5)*.84));
    for(let j=0;j<4;j++){
      c.save();c.rotate((j-1.5)*.26+Math.sin(t*.84+i+j)*.12);
      c.scale(.7+rand(i+j),.45+rand(4*i+j)*.8);
      shape(c,"M-9 6 Q-19 -14 -4 -48 Q8 -70 -6 -115 Q18 -89 9 -53 Q0 -34 11 6Z", j%2 ? "#04284d77":"#063250a3");
      c.restore();
    }
    c.restore();
  }
}

export function scenery(c:Brush,w:number,top:number,bottom:number,t:number,distance:number,menu:boolean,quiet:boolean) {
  const drift=quiet?0:distance;
  const stage=distance/17/zoneLength;
  const k=Math.floor(stage);
  const fade=Math.min(1,Math.max(0,(stage-k-.69)/.31));
  const p=palette(k,fade);
  const night=k%4===3 ? 1-fade : k%4===2 ? fade : 0;
  const horizon=-48;
  const sunX=w*(menu ? .73 : .63)+Math.sin(drift*.00038)*w*.09;
  const sunY=-Math.min(225,top*.61)+Math.sin(drift*.00058)*48;
  box(c,gradient(c,-top,horizon,p[0],p[1],p[2],p[3]),-1,-top-1,w+2,top);
  if(night>0){
    c.save();c.globalAlpha=night;
    for(let i=0;i<95;i++)oval(c,"#fffedfbd",rand(i)*w,-top*rand(94+i),.4+rand(i+53)*1.4);
    for(let i=0;i<3;i++){
      const g=gradient(c,-top,-top*.29,"#78f2eb00",i===1?"#ae99ed66":"#5cffe885","#59f7d400");
      c.fillStyle=g;c.beginPath();c.moveTo(0,-top);
      for(let x=0;x<=w+6;x+=6)c.lineTo(x,-top*(.5+i*.11+Math.sin(x*.005+t*.28+i*.6)*.12+Math.cos(x*.014+t*.42+i)*.04));
      c.lineTo(w,-top);c.fill();
    }
    c.restore();
  }
  const glow=c.createRadialGradient(sunX,sunY,40,sunX,sunY,244);
  glow.addColorStop(0,night>.5?"#cef1ff72":"#fff3b9ca");glow.addColorStop(1,"#fff0a700");
  oval(c,glow,sunX,sunY,244);
  oval(c,night>.55?"#e3fbff":"#fff8d1",sunX,sunY,menu ? 73:52);
  c.save();c.globalAlpha=1-night*.82;
  for(let i=-1;i<Math.ceil(w/220)+1;i++){
    const slot=i+Math.floor((t*6+drift*.027)/220);
    const x=i*220-wrap(t*6+drift*.027,220);
    const y=-top*(.49+rand(slot)*.43);
    c.save();c.translate(x,y);c.scale(.72+rand(slot+6)*.87,.55+rand(slot+9)*.64);
    shape(c,"M-51 0 Q-40 -7 -19 -7 Q-1 -26 18 -17 Q42 -56 78 -29 Q90 -20 97 -19 Q112 -23 126 -10 Q151 -9 165 0Z","#fff6e8af");
    shape(c,"M-33 0 Q10 -10 43 -8 L65 -14 100 -12 165 0Z","#ffd6b680");
    oval(c,"#fffbe3ae",20,6,47,1.4);
    c.restore();
  }
  c.restore();
  const shift=drift*.08;
  for(let i=-1;i<Math.ceil(w/208)+2;i++){
    const j=i+Math.floor(shift/208);
    peak(c,i*208-wrap(shift,208),horizon,318,95+rand(j)*113,p,p[5],p[4]);
  }
  for(let i=-1;i<Math.ceil(w/352)+2;i++){
    const j=i+Math.floor(shift*1.77/352);
    peak(c,i*352-wrap(shift*1.77,352)+30,horizon+2,466,95+rand(j+88)*149,p,p[6],p[5]);
  }
  box(c,gradient(c,-146,horizon,"#bddded00","#cfe8ec55"),0,-146,w,98);
  box(c,gradient(c,horizon,4,p[8],p[11]),0,horizon,w,54);
  // Reflections get shorter towards the horizon.
  for(let i=0;i<85;i++){
    const x=wrap(rand(i)*w-drift*.18,w),y=-48+rand(i+91)*46;
    oval(c,Math.abs(x-sunX)<94 ? "#fff5cbbd" : "#e4ffff70",x,y,rand(i+22)*40+2,.5+rand(i+8)*.9);
  }
  const islandShift=drift*.23,spacing=Math.max(590,w*.79);
  for(let i=-1;i<3;i++){
    const j=i+Math.floor(islandShift/spacing);
    const x=w*.855+i*spacing-wrap(islandShift,spacing);
    if(x> -225 && x<w+225)headland(c,x,-29,p,wrap(j,4),night);
  }
  if(night<.9){
    for(let i=0;i<6;i++){
      const x=wrap(w*.48+i*36-t*9-drift*.034,w+100)-30;
      c.save();c.translate(x,-top*.69+Math.cos(t*.7+i)*22);
      c.scale(.64+rand(i)*.63,.74+.38*Math.sin(i+t*2.7));
      shape(c,"M-12 -5Q-4 -5 0 0Q4 -6 12 -6Q5 -4 0 4Q-4 -2 -12 -5","#27546c");
      c.restore();
    }
  }
  box(c,gradient(c,-2,bottom,p[11],p[12],p[13],p[14]),-1,-2,w+2,bottom+4);
  for(let i=0;i<9;i++){
    const x=wrap(rand(i+51)*(w+280)-drift*.09,w+280)-40;
    poly(c,gradient(c,0,bottom*.88,"#e3ffff30","#efffff00"),x,0,x+rand(i)*116,0,x-140,bottom*.88,x-216,bottom*.88);
  }
  for(let i=0;i<82;i++){
    const x=wrap(rand(i)*w-drift*.33,w);
    const y=rand(i+37)**2*bottom;
    oval(c,i%4 ? "#c7ffff2e":"#12528021",x,y,4+rand(i+88)*(y<50?42:14),1.2);
    if(i%9===0&&y<80)star(c,x,y,2.7+Math.sin(t*2.1+i)*2.6,"#fffcdb");
  }
  for(let i=0;i<26;i++){
    const group=1+Math.floor(i/9);
    const x=wrap(rand(group)*(w+225)+rand(i+21)*133-drift*.43-20*t,w+225)-106;
    const y=bottom*(.32+group*.15)+Math.sin(i*.1+t)*12+rand(i)*42;
    c.save();c.translate(x,y);c.scale(.49+rand(i+5)*.45,.7);
    shape(c,"M-15 0Q-8 -9 6 -1L13 -6L11 0L13 6L6 1Q-8 9 -15 0","#073f6561");
    c.restore();
  }
  for(let i=0;i<38;i++){
    const x=wrap(rand(i+57)*w-drift*.47+Math.sin(t+i)*7,w);
    const y=wrap(rand(i+2)*bottom-t*(12+i%6),bottom);
    c.beginPath();c.arc(x,y,1+rand(i)*3,0,tau);c.strokeStyle="#dbffff5c";c.lineWidth=1;c.stroke();
  }
  kelp(c,w,bottom,drift*.64,t);
  waves(c,w,t,drift*.62,"#b3f7f8",3);
  waves(c,w,t*.68,drift*.77,"#f4fffd",1.9);
  if(k%4===1||night>.5) {
    for(let i=0;i<54;i++){
      const x=wrap(rand(i+97)*w-drift*.18,w);
      const y=wrap(rand(i+48)*top+t*18,top)-top;
      oval(c,"#ffffffa8",x,y,rand(i+9)*1.75+.4);
    }
  }
}
