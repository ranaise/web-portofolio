// Run with node --experimental-strip-types --test tests/orca-drift.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { Ocean, hazards, shieldCost, zones } from "../src/app/play/ocean.ts";

const dt = 1 / 120;

function seededRandom(initial) {
  let seed = initial;
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

function advance(game, seconds) {
  for (let i = 0; i < Math.round(seconds / dt); i++) game.step(dt);
}

test("the first buoy ends an unattended run, and pause freezes time and score", () => {
  const game = new Ocean(() => {});
  game.start();
  advance(game, 1);
  game.pause();
  const before = game.distance;
  advance(game, 10);
  assert.equal(game.clock.toFixed(2), "1.00");
  assert.equal(game.distance, before);
  game.phase = "running";
  advance(game, 2);
  assert.equal(game.phase, "over");
  assert.equal(game.cause, "buoy");
});

test("a tap resurfaces automatically, a held dive follows the ramp onto land", () => {
  const game = new Ocean(() => {});
  game.start();
  game.action("dive");
  game.holding = false;
  advance(game, .45);
  assert.equal(game.y, 107);
  advance(game, .8);
  assert.equal(game.y, 0);
  game.action("dive");
  const spires = game.obstacles.find(o => o.kind === "spires");
  while (game.phase === "running" && spires.cue - game.distance > game.speed * .53) game.step(dt);
  assert.equal(game.phase, "running");
  assert.equal(game.y, -52);
  game.action("jump");
  advance(game, .5);
  assert.ok(game.y < -180);
});

test("pearls protect against one collision, then the next hit ends the run", () => {
  const events = [];
  const game = new Ocean(event => events.push(event), seededRandom(7));
  game.start();
  for (const obstacle of game.obstacles.slice(0, 2)) {
    while (game.phase === "running" && obstacle.cue - game.distance > game.speed * .53) game.step(dt);
    game.action(obstacle.guide);
    game.holding = false;
  }
  advance(game, 1);
  assert.equal(game.pearls, shieldCost);
  assert.equal(game.shield, true);
  advance(game, 6);
  assert.equal(game.phase, "over");
  assert.equal(game.cause, "sled");
  assert.equal(events.filter(e => e === "break").length, 1);
});

test("each route is clearable with a timing margin and bounded working sets", () => {
  for (const lead of [.47, .53, .58]) {
    let hits = 0;
    const game = new Ocean(event => { if (event === "break" || event === "bump") hits++; }, seededRandom(lead * 100));
    game.start(lead !== .53);
    const seen = new Set();
    let last = -1, releaseAt = 0;
    for (let tick = 0; tick < 120000; tick++) {
      const next = game.obstacles.find(o => o.index > last);
      if (game.distance > releaseAt) game.holding = false;
      if (next.cue - game.distance < game.speed * lead) {
        seen.add(next.kind);
        game.action(next.guide);
        if (next.kind === "tunnel") releaseAt = next.x + 180;
        last = next.index;
      }
      game.step(dt);
      if (tick % 120 === 0) {
        assert.ok(game.obstacles.length < 16 && game.pearlsAhead.length < 80);
        assert.ok(game.shelves.length < 6 && game.spray.length < 120);
      }
    }
    assert.equal(hits, 0);
    assert.equal(game.phase, "running");
    assert.deepEqual(seen, new Set(Object.keys(hazards)));
    assert.ok(game.zone > zones.length && last > 350);
  }
});
