export type Brush = CanvasRenderingContext2D;
type Ink = string | CanvasGradient;

export const tau = Math.PI * 2;
export const randomAt = (i: number) => {
  const n = Math.sin(i * 637.71 + 19.31) * 47781.3123;
  return n - Math.floor(n);
};
export const wrap = (x: number, span: number) => ((x % span) + span) % span;

export function gradient(c: Brush, y: number, bottom: number, ...colors: string[]) {
  const g = c.createLinearGradient(0, y, 0, bottom);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}

// Cache only fixed outlines. Procedural scenery uses native canvas paths.
const paths = new Map<string, Path2D>();
export function shape(c: Brush, d: string, fill?: Ink, stroke?: Ink, width = 1) {
  let path = paths.get(d);
  if (!path) {
    path = new Path2D(d);
    paths.set(d, path);
  }
  if (fill) { c.fillStyle = fill; c.fill(path); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(path); }
}

export function oval(c: Brush, ink: Ink, x: number, y: number, rx: number, ry = rx, angle = 0) {
  c.fillStyle = ink;
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, tau);
  c.fill();
}

export function poly(c: Brush, ink: Ink, ...coords: number[]) {
  c.fillStyle = ink;
  c.beginPath();
  for (let i = 0; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1]);
  c.closePath();
  c.fill();
}

export function box(c: Brush, ink: Ink, x: number, y: number, w: number, h: number, radius = 0) {
  c.fillStyle = ink;
  if (!radius) { c.fillRect(x, y, w, h); return; }
  c.beginPath(); c.roundRect(x, y, w, h, radius); c.fill();
}

export function star(c: Brush, x: number, y: number, size: number, color = "#fff") {
  c.save();
  c.translate(x,y); c.scale(size,size);
  shape(c,"M0 -1 Q.08 -.09 .8 0 Q.08 .08 0 1 Q-.08 .08 -.8 0 Q-.08 -.09 0 -1",color);
  c.restore();
}

// The dorsal fin, two flukes, leading flipper and face are separate silhouettes.
export function orca(c: Brush, t: number, angle: number, size: number, pose: "breach" | "swim" | "slide") {
  const black = "#081c34";
  const rim = "#d3f8ff";
  const beat = Math.sin(t * (pose === "swim" ? 8 : 3.2));
  const high = pose === "breach";
  c.save();
  c.scale(size / 216, size / 216);
  c.rotate(angle);
  c.lineJoin = c.lineCap = "round";
  c.save();
  c.translate(0,16);
  c.rotate((pose === "slide" ? .82 : 0) + beat * .12);
  shape(c,"M10 2 Q-2 35 -30 41 Q-38 42 -35 32 L-26 2Z", "#163654",black,1.7);
  c.restore();
  // Tail flexes at the peduncle.
  c.save();
  c.translate(-74,8);
  c.rotate((high ? -.24 : .04) + beat * .18);
  shape(c,"M6 -8 Q-6 1 -20 -2 Q-39 -5 -58 -26 Q-61 -5 -39 6 Q-57 11 -60 29 Q-42 16 -25 15 Q-2 14 6 7Z",gradient(c,-16,20,"#285176",black,"#0e2d4b"),black,2);
  shape(c,"M-58 -25 Q-42 -8 -28 -5 Q-44 -3 -58 -25 M-58 26 Q-43 13 -28 13 Q-44 17 -58 26", "#6596b8");
  c.restore();
  shape(c,"M-36 -16 C-34 -44 -52 -72 -47 -74 Q-21 -70 -1 -30Z",gradient(c,-72,-20,"#254a6e",black),black,2);
  shape(c,"M-46 -73 Q-19 -59 -5 -29 L-8 -27 Q-24 -58 -46 -73", "#7fc2da");
  const body = "M-77 5 C-47 2 -39 -30 8 -36 C53 -45 94 -27 97 -1 Q99 14 70 22 C35 35 12 29 -16 25 Q-50 15 -77 17";
  shape(c,body,gradient(c,-39,30,"#254a70","#0d2443","#07192f","#164262"),black,2.6);
  shape(c,"M-76 4 Q-58 3 -33 -19 C-2 -42 58 -47 85 -21 Q40 -43 6 -30 Q-18 -24 -35 -13 Q-60 5 -76 4Z", "#417499");
  shape(c,"M-50 -6 Q-26 -27 3 -35 C41 -44 83 -30 93 -10 C76 -33 39 -40 8 -33 Q-16 -30 -50 -6", "#a8e6ee");
  shape(c,"M-75 15 Q-53 12 -32 4 Q-22 0 -10 6 C-29 0 -19 18 12 19 Q43 22 61 11 Q81 12 96 3 Q91 18 57 24 Q25 36 -18 24 Q-39 16 -75 15Z",
    gradient(c,9,31,"#fffdf3","#e7faff","#95d7ed"));
  shape(c,"M-48 -2 Q-31 -21 -17 -21 Q-35 -15 -38 -5Z", "#8eb3c7");
  shape(c,"M18 -9 C21 -22 49 -31 58 -23 C64 -16 43 -10 36 -8 C24 -4 17 -5 18 -9",gradient(c,-26,-5,"#fffcf0","#f3ffff","#b2dfed"));
  shape(c,"M60 8 Q73 15 94 5 M59 10 Q60 7 63 7",undefined,"#041526",1.9);
  // Gloss and small eye glints stay visible at play scale.
  oval(c,"#315172",66,-4,6.5,6.7);
  oval(c,"#020f20",66.3,-4.5,6,6.2);
  oval(c,"#fff",68,-6.6,2.15); oval(c,"#8dd6ee",64.4,-2.2,1);
  oval(c,"#ffa883",60,4,4.3,1.6,-.15);
  oval(c,"#c3edf8",78,-16,6,1.4,.55);
  c.save();
  c.translate(23,10);
  c.rotate((pose === "slide" ? .96 : high ? -.21 : .28) + beat * .14);
  shape(c,"M9 2 C10 18 -17 49 -36 47 C-52 45 -34 26 -27 12 Q-16 -5 -1 -4",gradient(c,0,46,black,"#123552","#355c7c"),black,1.8);
  shape(c,"M5 12 Q-16 47 -40 45 Q-19 52 5 12",rim);
  c.restore();
  c.restore();
}
