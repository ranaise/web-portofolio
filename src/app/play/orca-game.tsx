"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown, ArrowLeft, ArrowUp, CircleHelp, Maximize, Minimize, Pause, Play,
  RotateCcw, Shield, Snowflake, Trophy, Volume2, VolumeX,
} from "lucide-react";
import { Ocean, hazards, zones, zoneLength, shieldCost, type Action, type Phase } from "./ocean";
import { render } from "./render";
import { Sound } from "./sound";
import { Wordmark } from "./wordmark";
import { saveForOffline } from "./offline";
import styles from "./play.module.css";

type Screen = Phase | "help";
type Command = Action | "start" | "release" | "sound" | "resume" | "pause" | "menu" | "help";
const bestKey = "orca-drift-best";
const soundKey = "orca-drift-muted";

function read(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function save(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Private browsing may block storage. */ }
}

export function OrcaGame() {
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const meters = useRef<HTMLSpanElement>(null);
  const command = useRef<(command: Command) => void>(() => {});
  const [screen, setScreen] = useState<Screen>("title");
  const [sound, setSound] = useState(true);
  const [expand, setExpand] = useState<boolean | null>(null);
  const [best, setBest] = useState(0);
  const [stats, setStats] = useState({ pearls: 0, shield: false, charge: 0, zone: 0 });
  const [result, setResult] = useState({ metres: 0, record: false, hint: "" });
  const send = (cmd: Command) => command.current(cmd);

  useEffect(() => {
    const root = stage.current!;
    const surface = canvas.current!;
    const c = surface.getContext("2d", { alpha: false })!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const audio = new Sound();
    // A private browser or a full cache must never block play.
    void saveForOffline().catch(() => {});
    const create = () => new Ocean(event => audio.play(event));
    let game = create();
    let help = false;
    let record = Number(read(bestKey)) || 0;
    let last = 0, frame = 0, accumulated = 0, menuTime = 0;
    let previousMetres = -1, previousStats = "";
    const dt = 1 / 120;
    audio.enabled = read(soundKey) !== "true";

    function paint() {
      render(c, game, menuTime, reduced.matches);
      const prompt = game.prompt;
      if (root.dataset.prompt !== prompt) root.dataset.prompt = prompt;
      if (meters.current && previousMetres !== game.metres) {
        previousMetres = game.metres;
        meters.current.textContent = game.metres + " m";
      }
      const key = [game.pearls, game.shield, game.zone].join("-");
      if (key !== previousStats) {
        previousStats = key;
        setStats({ pearls: game.pearls, shield: game.shield, charge: game.charge, zone: game.zone });
      }
    }

    function finish() {
      const isBest = game.metres > record;
      if (isBest) {
        record = game.metres;
        setBest(record);
        save(bestKey, String(record));
      }
      const { name, path } = hazards[game.cause];
      const object = name.toLowerCase();
      const hint = game.cause === "tunnel" ? "Hold Dive until you clear the ice tunnel."
        : path === "either" ? `Jump over the ${object} or dive below it.`
        : path === "dive" ? `Dive under the ${object}.` : `Jump over the ${object}.`;
      setResult({ metres: game.metres, record: isBest, hint });
      setScreen("over");
    }

    function tick(now: number) {
      frame = 0;
      const elapsed = last ? Math.min(.08, (now - last) / 1000) : 0;
      if (game.phase === "title") {
        if (!last || elapsed >= .032) {
          last = now;
          menuTime += elapsed;
          paint();
        }
      } else if (game.phase === "running") {
        last = now;
        accumulated += elapsed;
        while (accumulated >= dt) {
          game.step(dt);
          accumulated -= dt;
        }
        paint();
        if ((game.phase as Phase) === "over") finish();
      }
      schedule();
    }

    function schedule() {
      if (!frame && !document.hidden && (game.phase === "running" || (game.phase === "title" && !reduced.matches && !help))) {
        frame = requestAnimationFrame(tick);
      }
    }

    function resize() {
      const w = root.clientWidth, h = root.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2900000 / (w * h)));
      surface.width = Math.round(w * ratio);
      surface.height = Math.round(h * ratio);
      paint();
      schedule();
    }

    function act(cmd: Command) {
      if (cmd === "jump" || cmd === "dive") {
        game.action(cmd);
        return;
      }
      if (cmd === "release") { game.holding = false; return; }
      if (cmd === "sound") {
        audio.enabled = !audio.enabled;
        audio.unlock();
        audio.play("pearl");
        save(soundKey, String(!audio.enabled));
        setSound(audio.enabled);
        return;
      }
      help = cmd === "help";
      if (cmd === "start" || cmd === "menu") {
        game = create();
        previousMetres = -1;
        // Returning players who cleared the opening zone get a new course from the start.
        if (cmd === "start") game.start(record >= zoneLength);
      }
      if (cmd === "pause") game.pause();
      if (cmd === "resume") game.phase = "running";
      if (game.phase === "running") {
        audio.unlock();
        previousMetres = -1;
      }
      root.focus({ preventScroll: true });
      setScreen(help ? "help" : game.phase);
      last = accumulated = 0;
      paint();
      schedule();
    }

    function keydown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.code;
      const jump = ["Space", "ArrowUp", "KeyW"].includes(key);
      const down = ["ArrowDown", "KeyS"].includes(key);
      const pause = key === "Escape" || key === "KeyP";
      if (!jump && !down && !pause) return;
      if (key === "Space" && (e.target as Element)?.closest?.("button,a")) return;
      e.preventDefault();
      if (e.repeat) return;
      if (help) act(pause ? "menu" : "start");
      else if (game.phase === "running") act(pause ? "pause" : down ? "dive" : "jump");
      else if (game.phase === "paused") act("resume");
      else if (jump) act("start");
      else if (pause && game.phase === "over") act("menu");
    }

    function keyup(e: KeyboardEvent) {
      if (e.code === "ArrowDown" || e.code === "KeyS") act("release");
    }

    function pauseRun() {
      if (game.phase === "running") act("pause");
    }
    function visibility() {
      if (document.hidden) pauseRun();
      else schedule();
    }
    function fullscreen() {
      if (document.fullscreenEnabled) setExpand(Boolean(document.fullscreenElement));
    }
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    command.current = act;
    frame = requestAnimationFrame(() => {
      frame = 0;
      setSound(audio.enabled);
      setBest(record);
      fullscreen();
      resize();
    });
    reduced.addEventListener("change", resize);
    window.addEventListener("blur", pauseRun);
    window.addEventListener("keydown", keydown);
    window.addEventListener("keyup", keyup);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      audio.dispose();
      reduced.removeEventListener("change", resize);
      window.removeEventListener("blur", pauseRun);
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("keyup", keyup);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("fullscreenchange", fullscreen);
    };
  }, []);

  const running = screen === "running";
  const paused = screen === "paused";
  const again = screen === "over";
  const primary = (
    <button className={styles.primary} onClick={() => send(paused ? "resume" : "start")}>
      {again ? <RotateCcw /> : <Play fill="currentColor" />}
      {paused ? "Resume" : again ? "Play again" : "Start run"}
    </button>
  );
  const inputs = (action: Action) => ({
    onPointerDown(e: React.PointerEvent<HTMLButtonElement>) {
      if (e.button !== 0) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      send(action);
    },
    onPointerUp() { if (action === "dive") send("release"); },
    onLostPointerCapture() { if (action === "dive") send("release"); },
    onClick(e: React.MouseEvent) {
      if (e.detail === 0) { send(action); send("release"); }
    },
  });

  return (
    <main ref={stage} className={styles.stage} tabIndex={-1} aria-label="Orca Drift">
      <canvas ref={canvas} className={styles.surface} aria-hidden="true"
        onPointerDown={e => { if (running && e.button === 0) send("jump"); }} />
      <h1 className="sr-only">Orca Drift</h1>
      <div className={styles.bar}>
        {running ? (
          <div className={styles.score}>
            <span ref={meters}>0 m</span>
            <span aria-label={stats.shield ? `Shield active, ${stats.pearls} pearls` : stats.charge + " of 10 pearls"}>
              <i />
              {stats.shield ? stats.pearls : stats.charge + "/" + shieldCost}
              {stats.shield && <Shield size={18} fill="#67edf2" />}
            </span>
          </div>
        ) : <Link className={styles.back} href="/" prefetch={false}><ArrowLeft size={18} /> Portfolio</Link>}
        <div className={styles.tools}>
          <button aria-label={sound ? "Mute sound" : "Enable sound"} onClick={e => {
            send("sound");
            if (running && e.detail) stage.current?.focus();
          }}>{sound ? <Volume2 /> : <VolumeX />}</button>
          {expand !== null && !running && (
            <button aria-label={expand ? "Exit fullscreen" : "Enter fullscreen"} onClick={() => {
              const change = expand ? document.exitFullscreen() : stage.current?.requestFullscreen();
              void change?.catch(() => setExpand(null));
            }}>{expand ? <Minimize /> : <Maximize />}</button>
          )}
          {running && <button aria-label="Pause run" onClick={() => send("pause")}><Pause fill="currentColor" /></button>}
        </div>
      </div>

      {screen === "title" && (
        <div className={styles.intro}>
          <div className={styles.logo}><Wordmark /></div>
          <div className={styles.start}>
            {primary}
            <button className={styles.help} onClick={() => send("help")}><CircleHelp size={18} /> How to play</button>
            {best > 0 && <span className={styles.best}><Trophy size={16} /> Best {best} m</span>}
          </div>
        </div>
      )}

      {running && <>
        <span key={stats.zone} className={styles.zone} aria-live="polite">{zones[stats.zone % zones.length]}</span>
        <div className={styles.controls}>
          <button {...inputs("dive")}><ArrowDown /> Dive <kbd>↓</kbd></button>
          <button {...inputs("jump")}><ArrowUp /> Jump <kbd>Space</kbd></button>
        </div>
      </>}

      {!running && screen !== "title" && (
        <div className={styles.overlay}>
          <div className={styles.dialog} role="region" aria-live="polite">
            {screen === "help" ? <>
              <h2>How to play</h2>
              <ul>
                <li><ArrowUp /><span><b>Jump</b> over nets and buoys. Tap the sea or press Space.</span></li>
                <li><ArrowDown /><span><b>Dive</b> under boats and icebergs. Hold Dive or ↓ through ice tunnels.</span></li>
                <li><Snowflake /><span><b>Slide</b> onto ice automatically. Jump to clear the path.</span></li>
                <li><Shield /><span>Follow the gold trail. <b>10 pearls</b> block one hit.</span></li>
              </ul>
            </> : <>
              <p className={styles.caption}>{again ? (result.record ? "New best!" : "Run over") : "Paused"}</p>
              <h2>{again ? result.metres + " m" : zones[stats.zone % zones.length]}</h2>
              <p className={styles.summary}><i /> {stats.pearls} pearls <Trophy size={18} /> Best {best} m</p>
              <p>{again ? result.hint : "Follow the pearls. Hold Dive through tunnels."}</p>
            </>}
            {primary}
            <button className={styles.exit} onClick={() => send("menu")}>Main menu</button>
          </div>
        </div>
      )}
    </main>
  );
}
