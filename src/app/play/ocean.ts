// Simulation coordinates are relative to the waterline. The player stays at x=0.
// Distances between challenges are measured in seconds at their arrival speed.
export const zones = ["Sunrise Sound", "Glacier Bay", "Ember Strait", "Aurora Reach"];
export const zoneLength = 240;
export const shieldCost = 10;
export const hazards = {
  buoy:    { name: "Signal buoy",  width: 43, top: -51, bottom: 18, path: "either" },
  net:     { name: "Fishing net",  width: 75, top: -31, bottom: 175, path: "jump" },
  jelly:   { name: "Jellyfish",    width: 53, top: -27, bottom: 151, path: "jump" },
  mine:    { name: "Sea mine",     width: 52, top: -47, bottom: 175, path: "jump" },
  boat:    { name: "Trawler",      width: 96, top: -131, bottom: 23, path: "dive" },
  berg:    { name: "Iceberg",      width: 100, top: -150, bottom: 39, path: "dive" },
  tunnel:  { name: "Ice tunnel",   width: 322, top: -153, bottom: 41, path: "dive" },
  barrel:  { name: "Drift cargo",  width: 52, top: -31, bottom: 19, path: "either" },
  spires:  { name: "Ice spires",   width: 64, top: -62, bottom: 3, path: "jump" },
  crates:  { name: "Supply boxes", width: 64, top: -54, bottom: 3, path: "jump" },
  snow:    { name: "Snowball",     width: 55, top: -55, bottom: 0, path: "jump" },
  sled:    { name: "Lost sled",    width: 84, top: -44, bottom: 0, path: "jump" },
} as const;

export type HazardKind = keyof typeof hazards;
export type Action = "jump" | "dive";
export type Phase = "title" | "running" | "paused" | "over";
export type EventName = Action | "pearl" | "shield" | "break" | "splash" | "slide" | "bump" | "zone";
type Obstacle = { x: number; cue: number; kind: HazardKind; floor: number; guide: Action; index: number };
type Pearl = { x: number; y: number };
type Shelf = { from: number; to: number; seed: number };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; ttl: number; color: string; size: number };
const iceHeight = -52;
const ramp = 117;
const impulse = 515;
const gravity = 970;
const jumpTime = impulse / gravity;
const sea: HazardKind[] = ["buoy", "barrel", "net", "boat", "jelly", "berg", "mine"];
const land: HazardKind[] = ["spires", "crates", "snow", "sled"];
const opening: HazardKind[] = ["buoy", "boat", "spires", "sled", "jelly", "berg"];
const clamp = (x: number, low: number, high: number) => Math.max(low, Math.min(x, high));
const speedAt = (x: number) => 221 + 151 * (1 - Math.exp(-x / 15700));
const ease = (v: number) => v * v * (3 - 2 * v);

export function shelfHeight(shelf: Shelf, x: number) {
  return iceHeight * ease(clamp(Math.min(x - shelf.from, shelf.to - x) / ramp, 0, 1));
}

export class Ocean {
  phase: Phase = "title";
  clock = 0;
  distance = 0;
  y = 0;
  vy = 0;
  tilt = 0;
  air = false;
  holding = false;
  diveTime = 0;
  invincible = 0;
  shield = false;
  pearls = 0;
  charge = 0;
  cause: HazardKind = "buoy";
  obstacles: Obstacle[] = [];
  pearlsAhead: Pearl[] = [];
  shelves: Shelf[] = [];
  spray: Particle[] = [];
  private buffered = 0;
  private next = 510;
  private count = 0;
  private intro = opening;
  private untilLand = 2;
  private onLand = 0;
  private last?: HazardKind;
  private wake = 0;
  private random: () => number;
  private emit: (event: EventName) => void;

  constructor(emit: (event: EventName) => void, random = Math.random) {
    this.emit = emit;
    this.random = random;
  }

  get metres() { return Math.floor(this.distance / 17); }
  get speed() { return speedAt(this.distance); }
  get zone() { return Math.floor(this.metres / zoneLength); }
  get prompt() {
    const next = this.obstacles.find(o => o.index >= 0 && o.cue > this.distance);
    if (!next || next.cue - this.distance > this.speed * .71) return "";
    return next.guide;
  }
  get floor() {
    const shelf = this.shelves.find(s => s.from <= this.distance && s.to >= this.distance);
    return shelf ? shelfHeight(shelf, this.distance) : 0;
  }

  start(remix = false) {
    if (remix) this.intro = [];
    this.phase = "running";
    this.populate();
  }

  pause() {
    if (this.phase === "running") this.phase = "paused";
    if (this.holding) this.diveTime = Math.max(this.diveTime, .65);
    this.holding = false;
  }

  action(input: Action) {
    if (this.phase !== "running") return;
    if (input === "jump") {
      if (this.air) {
        // A slightly early press still counts on landing.
        this.buffered = .12;
        return;
      }
      this.holding = false;
      this.diveTime = 0;
      this.vy = -Math.sqrt(impulse ** 2 + 2 * gravity * Math.max(0, this.y));
      this.air = true;
      this.buffered = 0;
      this.emit("jump");
      this.splatter(13, "#e5ffff");
    } else {
      this.buffered = 0;
      this.holding = true;
      this.diveTime = .86;
      if (this.air) this.vy = Math.max(435, this.vy);
      if (!this.floor && this.y < 50) {
        this.emit("dive");
        this.splatter(9, "#e1fbff");
      }
    }
  }

  private pick(pool: HazardKind[]) {
    const options = pool.filter(t => t !== this.last);
    return options[Math.floor(this.random() * options.length)];
  }

  private populate() {
    while (this.next - this.distance < 2100) {
      const x = this.next;
      const pace = speedAt(x);
      const difficulty = Math.min(1, x / 26000);
      // The ice rises and falls gradually. Both ramps are clear of hazards.
      if (!this.onLand && !this.untilLand) {
        this.onLand = this.count === 2 && this.intro.length ? 2 : 1 + Math.floor(this.random() * 3);
        this.shelves.push({ from: x - pace * 1.19, to: x + pace * 1.08, seed: this.count });
      }
      const icy = this.onLand > 0;
      const floor = icy ? iceHeight : 0;
      if (icy) this.shelves[this.shelves.length - 1].to = x + pace * 1.08;
      // Leave enough sea on both sides of a tunnel for a long, held dive.
      const tunnel = !icy && this.last !== "tunnel" && this.count >= 6 &&
        ((this.count === 6 && this.intro.length > 0) || this.random() < .15);
      const kind = tunnel ? "tunnel" : this.intro[this.count] ?? this.pick(icy ? land : sea);
      const route = hazards[kind].path;
      const guide = route === "either" ? (this.count && this.random() < .5 ? "dive" : "jump") : route;
      // Center the arc over both objects. At lower speeds it can't span the pair.
      const pair = pace >= 317 && guide === "jump" && this.random() < difficulty * .33;
      const cue = tunnel ? x - hazards.tunnel.width / 2 : x;
      this.obstacles.push({ x: x - (pair ? 37 : 0), cue, kind, floor, guide, index: this.count });
      if (pair) this.obstacles.push({ x: x + 37, cue, kind: icy ? "snow" : "buoy", floor, guide, index: -1 });
      this.last = kind;

      const count = tunnel ? 4 : 2;
      for (let i = -count; i <= count; i++) {
        const offset = i * .167;
        const y = guide === "jump"
          ? floor - gravity * (jumpTime ** 2 - offset ** 2) / 2
          : tunnel ? 107 : 107 - 5 * i * i;
        this.pearlsAhead.push({ x: x + (tunnel ? i * 43 : offset * pace), y });
      }

      if (icy) {
        if (!--this.onLand) this.untilLand = 3 + Math.floor(this.random() * 4);
      } else this.untilLand--;
      this.count++;
      const transition = icy !== (this.onLand > 0 || this.untilLand === 0);
      const gap = transition ? 2.77 : tunnel ? 2.36 : 2.14 - .72 * difficulty + this.random() * .46;
      this.next += pace * gap;
    }
  }

  private splatter(n: number, color: string, x = 0, y = this.y) {
    for (let i = 0; i < n; i++) {
      const ttl = .22 + Math.random() * .32;
      this.spray.push({
        x: x + Math.random() * 35 - 19, y, ttl, life: ttl, color,
        vx: -this.speed * (.3 + Math.random() * .64), vy: -55 - Math.random() * 185, size: 1.7 + Math.random() * 4,
      });
    }
  }

  private collide() {
    for (let i = this.pearlsAhead.length - 1; i >= 0; i--) {
      const p = this.pearlsAhead[i];
      const dx = p.x - this.distance;
      if (Math.abs(dx) > 39 || Math.abs(this.y - p.y) > 34) continue;
      this.pearlsAhead.splice(i, 1);
      this.splatter(5, "#fff3a7", dx, p.y);
      this.pearls++;
      if (!this.shield && ++this.charge === shieldCost) {
        this.charge = 0;
        this.shield = true;
        this.emit("shield");
      } else this.emit("pearl");
    }
    if (this.invincible > 0) return;
    for (const o of this.obstacles) {
      const def = hazards[o.kind];
      const dx = Math.max(0, Math.abs(o.x - this.distance - 4) - def.width * .44 - 10);
      const dy = Math.max(0, def.top + o.floor - this.y, this.y - def.bottom - o.floor);
      // Round the corners and leave the tail and fins outside the hit area.
      if (dx * dx + dy * dy > 14 * 14) continue;
      if (this.shield) {
        this.shield = false;
        this.invincible = Math.max(1.2, (def.width + 56) / this.speed);
        this.emit("break");
        this.splatter(24, "#86fffc");
      } else {
        this.cause = o.kind;
        this.phase = "over";
        this.emit("bump");
      }
      return;
    }
  }

  step(dt: number) {
    if (this.phase !== "running") return;
    const prevFloor = this.floor;
    const zone = this.zone;
    this.distance += dt * this.speed;
    this.clock += dt;
    this.buffered -= dt;
    this.diveTime -= dt;
    this.invincible -= dt;
    if (zone !== this.zone) this.emit("zone");
    const floor = this.floor;
    if (this.air) {
      this.y += this.vy * dt + gravity * dt * dt / 2;
      this.vy += gravity * dt;
      if (this.vy > 0 && this.y >= floor) {
        this.air = false;
        this.vy = 0;
        this.y = floor;
        this.splatter(15, "#fff");
        this.emit(floor ? "slide" : "splash");
        if (this.buffered > 0) this.action("jump");
      }
    } else {
      // The current lifts the orca before the beach, even when dive is held.
      const entry = this.shelves.find(s => s.from > this.distance);
      const depth = entry ? 107 * ease(clamp((entry.from - this.distance) / 130, 0, 1)) : 107;
      const target = !floor && (this.holding || this.diveTime > 0) ? depth : floor;
      const move = clamp(target - this.y, -465 * dt, 530 * dt);
      this.vy = move / dt;
      this.y += move;
      if (!prevFloor && floor) {
        this.splatter(18, "#fff");
        this.emit("slide");
        this.diveTime = 0;
      }
      if (prevFloor && !floor) {
        this.splatter(20, "#dbffff");
        this.emit("splash");
      }
    }
    this.tilt += (clamp(this.vy / 688, -.78, .78) - this.tilt) * Math.min(1, 15 * dt);
    this.wake -= dt;
    if (this.wake <= 0 && !this.air) {
      this.wake = .037;
      this.splatter(1, "#b7f8ff", -27, this.y + (floor ? 14 : 1));
    }
    for (let i = this.spray.length - 1; i >= 0; i--) {
      const p = this.spray[i];
      p.life -= dt;
      if (p.life <= 0) { this.spray.splice(i, 1); continue; }
      p.x += dt * p.vx;
      p.y += dt * p.vy;
      p.vy += (p.y > 28 ? 75 : 795) * dt;
    }
    while (this.obstacles.length && this.obstacles[0].x < this.distance - 510) this.obstacles.shift();
    while (this.pearlsAhead.length && this.pearlsAhead[0].x < this.distance - 140) this.pearlsAhead.shift();
    while (this.shelves.length && this.shelves[0].to < this.distance - 510) this.shelves.shift();
    this.populate();
    this.collide();
  }
}
