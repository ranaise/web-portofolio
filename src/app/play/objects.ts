import { box, gradient, oval, poly, randomAt, shape, star, tau, type Brush } from "./drawing";
import { type HazardKind, type Ocean, shelfHeight } from "./ocean";

const red = "#e84538", orange = "#ff8044", shade = "#902b3b", white = "#fffadd", ink = "#163958";

function buoy(c: Brush) {
  oval(c,ink,0,0,26,10);
  box(c,red,-25,-8,50,10,4);
  shape(c,"M-19 -8 L-12 -36H12L19 -8Z", gradient(c,-36,-8,orange,red),shade,2);
  poly(c,white,-14,-28,14,-28,16,-20,-16,-20);
  box(c,ink,-14,-40,28,5,2);
  box(c,"#ffb94b",-6,-52,12,12,3);
  box(c,white,-4,-50,4,8,1);
  box(c,red,-8,-54,16,4,2);
  oval(c,"#ffeca244",0,-47,15);
}

function cargo(c:Brush,x:number,y:number,scale:number) {
  c.save();c.translate(x,y);c.scale(scale,scale);
  box(c,shade,-18,-36,36,36,2);
  box(c,"#d56835",-16,-34,32,32);
  box(c,"#aa3b2c",-12,-30,24,24);
  shape(c,"M-13 -32L13 -4M-13 -4L13 -32",undefined,"#ffac52",4);
  box(c,"#ffd18b",-15,-35,30,3);
  c.restore();
}

export function obstacle(c:Brush,kind:HazardKind,t:number){
  c.save();
  c.lineCap=c.lineJoin="round";
  switch(kind){
    case "buoy":
      c.rotate(Math.sin(t*3)*.105);
      buoy(c);
      break;
    case "net":
      box(c,"#b3303540",-35,0,70,166);
      for(let i=0;i<8;i++) {
        const y=i*21;
        c.save();c.translate(0,y);
        shape(c,"M-35 0l35 21 35 -21M-35 21l35 -21 35 21",undefined,"#b94438",2.8);
        c.restore();
      }
      box(c,shade,-37,0,4,173);box(c,shade,33,0,4,173);
      for(const x of [-35,35]){
        c.save();c.translate(x,0);c.scale(.52,.59);buoy(c);c.restore();
        oval(c,ink,x,166,7,11);
      }
      for(let i=-2;i<=2;i++)oval(c,i%2 ? white:orange,i*12,-2,7,6);
      break;
    case "jelly":
      for(let i=-2;i<=2;i++) {
        c.save();c.translate(i*10,Math.sin(t*3+i)*4);
        c.transform(1,0,Math.sin(t*2+i)*.05,1,0,0);
        shape(c,"M0 0Q-12 24 0 48T0 97T0 149",undefined,i%2 ? "#cb3051":"#f15977",6);
        c.restore();
      }
      shape(c,"M-32 4C-30 -38 28 -40 32 4Q21 15 13 4Q0 19 -11 4Q-22 15 -32 4",gradient(c,-29,12,"#ffaf82","#ff5167","#b02f71"),"#932f62",2);
      oval(c,white,-12,-17,8,4,-.44);oval(c,white,0,-20,2);
      break;
    case "mine":
      for(let i=0;i<16;i++){
        c.beginPath();c.ellipse(0,i*11+6, i%2 ? 2:5,7,0,0,tau);
        c.lineWidth=3.7;c.strokeStyle=ink;c.stroke();
      }
      c.translate(0,-16);
      c.rotate(t*.48);
      for(let i=0;i<8;i++) {
        c.rotate(Math.PI/4);
        box(c,ink,-4,-33,8,18,3);box(c,red,-5,-35,10,6,2);
      }
      oval(c,ink,0,0,25);oval(c,"#425476",-2,-3,21);
      oval(c,shade,0,0,13);oval(c,red,0,0,10);oval(c,"#ffbf74",-3,-3,3.5);
      break;
    case "barrel":
      c.translate(0,-6);c.rotate(.35+Math.sin(t*1.6)*.18);
      box(c,shade,-26,-25,52,50,8);
      box(c,gradient(c,-24,22,"#ffb24a","#dc5835",shade),-23,-24,46,47,5);
      for (const x of [-19,11])box(c,ink,x,-26,8,52,2);
      box(c,white,-8,-13,16,9,2);
      break;
    case "boat":
      c.rotate(.02*Math.sin(t*2.4));
      box(c,ink,-17,-134,3,96);
      poly(c,red,-15,-132,24,-125,-15,-116);
      shape(c,"M-53 -20L-17 -120L47 -10",undefined,"#24435c",2);
      box(c,ink,20,-81,12,45);
      box(c,red,19,-74,14,8);
      box(c,"#ffd28a",-26,-61,47,50,4);
      box(c,white,-30,-71,54,30,3);
      for(let i=0;i<3;i++)box(c,ink,-26+16*i,-66,13,18,2);
      box(c,red,-34,-76,61,7,3);
      shape(c,"M-61 -32Q-36 -19 54 -25L43 6Q41 18 26 19H-24Q-47 17 -61 -32",gradient(c,-30,15,"#ff703c","#e0392e","#982b42"),ink,3);
      shape(c,"M-55 -21Q-30 -12 49 -16L47 -9Q-38 -4 -52 -14Z",white);
      for(let i=-1;i<2;i++)oval(c,ink,i*21,1,5);
      break;
    case "berg":
      shape(c,"M-58 -3L-37 -77 -21 -89 -11 -140 7 -151 22 -108 39 -97 56 0 29 34 -6 44 -34 24Z",gradient(c,-150,35,"#fffdf4","#89e6f5","#2188c2"),"#285783",2.6);
      poly(c,"#439bcc",5,-147,23,-107,39,-97,56,0,30,31,10,-37,18,-85);
      poly(c,"#f7fffc",-37,-76,-21,-89,-11,-139,7,-150,-5,-84,-30,-20,-20,-71);
      poly(c,"#2474aa",-26,23,-2,-35,9,14,27,32,-6,43);
      box(c,red,-29,-48,58,10,2);box(c,white,-29,-38,58,5);
      break;
    case "tunnel":
      // An ice arch with submerged teeth. Red flags mark the start and exit.
      shape(c,"M-162 0L-143 -93 -120 -114 -90 -116 -58 -149 29 -159 87 -129 139 -117 162 0Z",
        gradient(c,-155,0,"#e7fffc","#77ceef","#3897bf"),"#31537a",2);
      shape(c,"M-162 0L-143 -93 -120 -114 -90 -116 -58 -149 29 -159 87 -129 139 -117 124 -98 77 -103 24 -137 -33 -128 -77 -87 -122 -82Z", "#fcffff");
      shape(c,"M-101 0L-93 -56 -49 -97 14 -113 77 -84 100 -48 115 0", "#2a7eb1");
      shape(c,"M-91 0L-61 -66 8 -96 57 -78 84 -23 88 0", "#12436a");
      poly(c,"#54a8cc", 76,-100,120,-98,110,-54,88,-64);
      for(let i=-3;i<4;i++){
        const x=i*19;
        const y=-88+Math.abs(i)*8;
        poly(c,"#b6f9ff",x-8,y,x+8,y,x,y+20+randomAt(i)*35);
      }
      for(const side of [-1,1]){
        const x=side*136;
        box(c,ink,x,-141,3,55);
        poly(c,red,x+2,-141,x+29,-132,x+2,-124);
        box(c,red,x-5,-51,14,35,2);
        box(c,white,x-5,-40,14,12);
      }
      for(let i=0;i<9;i++){
        const x=i*35-158;
        poly(c,i%2?"#83dfee":"#b0faff",x,-4,x+35,-4,x+21,26+randomAt(i)*20);
        poly(c,"#358fba",x+19,-4,x+35,-4,x+21,26+randomAt(i)*20);
      }
      box(c,white,-162,-13,324,14,6);
      box(c,"#7de2f5",-161,-4,322,10,5);
      break;
    case "crates":
      cargo(c,-18,0,1);cargo(c,18,0,.95);cargo(c,5,-34,.79);
      box(c,"#f5ffff",-11,-65,32,6,3);
      break;
    case "spires":
      for(let i=-1;i<=1;i++){
        c.save(); c.translate(i*21,0); c.scale(i? .8:1,i ? .69:1);c.rotate(i*.2);
        shape(c,"M-15 0L-10 -40 0 -68 15 -29 14 1Z",gradient(c,-64,0,"#fff","#6dc7ef","#2487c0"),"#276c99",2);
        poly(c,"#d6fffa",-13,-2,-9,-39,0,-65,-3,-21);
        box(c,red,-10,-29,22,8);c.restore();
      }
      break;
    case "snow":
      c.translate(0,-28);c.rotate(-t*4.7);
      oval(c,"#245280",0,0,30);
      oval(c,gradient(c,-28,28,"#fafffa","#d0f3ff","#70bcdf"),0,0,27.5);
      for(let i=0;i<7;i++){
        c.rotate(tau/7);
        oval(c,"#97c8de",0,-20,5,2.7);
      }
      box(c,red,-23,-5,46,10,4);
      box(c,red,-5,-23,10,46,4);
      break;
    case "sled":
      shape(c,"M-51 -15Q-50 -2 -35 -2H46 M-23 -2V-12M28 -2V-12",undefined,ink,5);
      box(c,red,-42,-19,86,9,3);
      cargo(c,18,-18,.89);cargo(c,-14,-18,.65);
      box(c,ink,38,-70,3,51);
      poly(c,red,40,-70,68,-61,40,-52);
      break;
  }
  c.restore();
}

export function drawIce(c: Brush, shelf: Ocean["shelves"][number], distance: number) {
  const x = shelf.from-distance, length = shelf.to-shelf.from;
  c.save();c.translate(x,0);
  c.beginPath();
  for(let px=0;px<length;px+=7)c.lineTo(px,14+shelfHeight(shelf,shelf.from+px));
  c.lineTo(length,14);
  for(let i=Math.floor(length/55);i>0;i--)c.lineTo(i*55-30,48+randomAt(i+shelf.seed)*45);
  c.lineTo(0,14);c.closePath();
  c.fillStyle=gradient(c,-40,84,"#d8fffd","#5fc8de","#2064a5");c.fill();
  c.save(); c.clip();
  for(let i=0;i<length;i+=52){
    const r=randomAt(i+shelf.seed);
    poly(c,i%3?"#ffffff40":"#1d639555",i,-28,i+42,-28,i+20+r*80,94);
  }
  c.restore();
  c.beginPath();
  for(let i=0;i<length;i+=6)c.lineTo(i,14+shelfHeight(shelf,shelf.from+i));
  c.strokeStyle="#5481af";c.lineWidth=15;c.stroke();
  c.strokeStyle="#faffff";c.lineWidth=11;c.stroke();
  c.restore();
}

export function pearl(c:Brush,x:number,y:number,t:number) {
  oval(c,"#fff5ac4f",x,y,14);
  oval(c,"#b25c24",x,y+1,9.1);
  oval(c,"#fff9d1",x,y,8.8);
  oval(c,"#ffac21",x,y,7.4);
  oval(c,"#ffda44",x-1,y-1.2,5.75);
  star(c,x-1,y-1.2,4.35,"#fffce2");
  if(Math.sin(t*4+x)>.6)star(c,x+6,y-7,3.6);
}
