import { box, orca, oval, randomAt, shape, star, tau, type Brush } from "./drawing";
import { drawIce, obstacle, pearl } from "./objects";
import { type Ocean } from "./ocean";
import { scenery } from "./scenery";

function breach(c: Brush, x: number, size: number, t: number) {
  c.save();
  c.translate(x, 0);
  c.scale(size / 360, size / 360);
  const lift = Math.sin(t * 1.65);
  oval(c, "#2b8fb777", -102, 14, 150, 12);
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.ellipse(-92, 10, 73 + 35 * i + lift * 3, 6 + i * 4, 0, 0, tau);
    c.strokeStyle = i % 2 ? "#eaffffaf" : "#81fdffb5";
    c.lineWidth = 2.5;
    c.stroke();
  }
  c.save();
  c.scale(1, 1 + lift * .05);
  shape(c, "M-167 6 Q-184 -23 -231 -26 Q-195 -40 -154 -16 Q-183 -68 -225 -74 Q-188 -88 -157 -61 Q-155 -103 -194 -136 Q-110 -116 -116 -40 Q-94 -146 39 -123 Q-76 -97 -50 -34 Q-18 -66 35 -48 Q-30 -42 -30 4Z", "#f4ffff");
  shape(c, "M-170 6 Q-189 -24 -213 -22 Q-182 -25 -144 -5 Q-162 -55 -205 -67 Q-176 -64 -150 -35 Q-164 -63 -133 -53 Q-157 -60 -169 -110 Q-113 -78 -122 -15 Q-99 -73 -67 -64 Q-111 -23 -72 -12 Q-52 -47 5 -48 Q-41 -35 -43 7Z", "#8aedf8");
  shape(c, "M-163 0 Q-154 -12 -129 -6 L-116 -40 Q-117 -5 -94 -18 Q-105 4 -73 -7 L-51 -27 L-57 4Z", "#30c3e2");
  c.restore();
  for (let i = 0; i < 43; i++) {
    const side = i % 2 ? -1 : 1;
    const age = (i * .37 + t * .7) % 1;
    const dx = -112 + (80 + randomAt(i) * 129) * age * side;
    const dy = -440 * age * (1 - age) * (.4 + randomAt(45 + i));
    const s = Math.sin(age * Math.PI) * (1.6 + randomAt(i + 38) * 4);
    oval(c, "#f2ffff", dx, dy, s, s * 1.7, side * Math.atan2(1, 2 - 4 * age));
  }
  c.save();
  c.beginPath();
  c.rect(-300, -350, 600, 354);
  c.clip();
  c.translate(0, -127 + 6 * lift);
  orca(c, t, -.43 + lift * .036, 360, "breach");
  c.restore();
  shape(c, "M-216 6 Q-201 -8 -177 -3 Q-189 -18 -218 -20 Q-187 -31 -157 -4 Q-169 -27 -158 -48 Q-150 -18 -128 -13 Q-116 -28 -94 -32 L-106 -12 Q-48 -60 9 -33 Q-44 -33 -48 -3 Q-21 -14 -1 -1 Q-23 -4 -33 7 Q-104 17 -216 6", "#efffff");
  shape(c, "M-194 6 Q-141 1 -146 -15 Q-102 3 -82 -16 Q-67 -28 -45 -29 Q-78 -8 -50 6 Q-130 12 -194 6", "#8ceafc");
  star(c, 136, -246, 10 + 4 * lift);
  star(c, 173, -216, 5);
  star(c, -198, -115, 9 - 4 * lift);
  star(c, -12, -54, 6);
  c.restore();
}

function course(c: Brush, g: Ocean, w: number, player: number, quiet: boolean) {
  const t = g.clock;
  c.save();
  c.translate(player, 0);
  for (const s of g.shelves) {
    if (s.from - g.distance < w) drawIce(c, s, g.distance);
  }
  for (const o of g.obstacles) {
    const x = o.x - g.distance;
    if (x > w - player + 175 || x < -player - 175) continue;
    c.save();
    c.translate(x, o.floor);
    obstacle(c, o.kind, t);
    const hold = o.kind === "tunnel";
    const remaining = o.cue - g.distance;
    if (o.index >= 0 && (hold ? x > -85 : remaining > 48)) {
      const up = o.guide === "jump";
      const label = o.index < 6 || hold;
      const wide = label ? 40 : 14;
      c.translate(hold ? Math.max(-104, 58 - x) : remaining - x, up ? -89 : 62);
      const size = w <= 600 ? 1.18 : 1;
      c.scale(size, size);
      c.globalAlpha = Math.min(1, (hold ? x + 85 : remaining - 48) / 36);
      box(c, "#092640", -wide, -13, wide * 2, 26, 13);
      box(c, remaining < g.speed * .71 ? "#ffdd65" : "#fffdf2", 1 - wide, -12, wide * 2 - 2, 24, 12);
      if (label) {
        c.fillStyle = "#092640";
        c.font = "bold 15px sans-serif";
        c.textAlign = "center";
        c.fillText(hold ? "HOLD" : up ? "JUMP" : "DIVE", 9, 5);
        c.translate(-25, 0);
      }
      if (!up) c.scale(1, -1);
      shape(c,"M-5 0L0 -6L5 0M0 -6V6",undefined,"#092640",2.7);
    }
    c.restore();
  }
  for (const p of g.pearlsAhead) {
    const x = p.x - g.distance;
    if (x < w - player + 20) pearl(c, x, p.y, t);
  }
  if (g.y < 5) oval(c, "#104c725c", 0, g.floor + 13, 43 - Math.abs(g.y - g.floor) * .12, 4);
  if (!quiet) {
    for (const p of g.spray) {
      c.globalAlpha = Math.min(1, p.life * 4);
      oval(c, p.color, p.x, p.y, p.size * p.life / p.ttl);
    }
    c.globalAlpha = 1;
  }
  c.translate(0, g.y);
  if (g.shield) {
    oval(c, "#51e6ff4a", 0, 0, 52);
    c.strokeStyle = "#b8ffff";
    c.lineWidth = 2.4;
    c.stroke();
    shape(c, "M-42 -19Q-36 -37 -15 -43", undefined, "#fff", 4);
    star(c, 32, -39, 7);
  }
  if (!quiet && g.invincible > 0 && Math.sin(t * 24) < 0) c.globalAlpha = .57;
  orca(c, t, g.tilt, 95, g.air ? "breach" : g.floor ? "slide" : "swim");
  if (Math.abs(g.y) < 4 && !g.air) {
    shape(c, "M-61 8Q-31 0 -14 6Q8 11 41 4Q20 15 -7 12L-61 10", "#e9ffffdc");
  }
  c.restore();
}

export function render(c: Brush, g: Ocean, time: number, quiet: boolean) {
  const { width, height } = c.canvas;
  const title = g.phase === "title";
  const tall = width / height <= .95;
  const scale = title
    ? Math.min(width / (tall ? 560 : 975), height / 665)
    : Math.min(width / 555, height / 570);
  const w = width / scale, h = height / scale;
  const top = h * (title ? .634 : .56);
  const t = title ? (quiet ? 0 : time) : g.clock;
  c.setTransform(scale, 0, 0, scale, 0, top * scale);
  c.lineJoin = c.lineCap = "round";
  scenery(c, w, top, h - top, quiet ? 0 : t, g.distance, title, quiet);
  if (title) {
    breach(c, w * (tall ? .535 : .695), Math.min(w * (tall ? .7 : .39), h * (tall ? .37 : .59)), t);
  } else {
    course(c, g, w, Math.min(260, .19 * w), quiet);
  }
}
