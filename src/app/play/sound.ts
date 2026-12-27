import type { EventName } from "./ocean";

// Short, non-musical effects. The audio context opens only on user input.
const effects: Record<EventName, [number, number, number]> = {
  jump: [215, 630, .16], dive: [424, 105, .21], splash: [165, 72, .08],
  slide: [310, 145, .1], bump: [166, 38, .41], pearl: [895, 1370, .09],
  shield: [445, 1650, .36], break: [635, 60, .32], zone: [308, 716, .25],
};

export class Sound {
  private context?: AudioContext;
  enabled = true;

  unlock() {
    if (!this.enabled || !window.AudioContext) return;
    try {
      this.context ??= new AudioContext();
      if (this.context.state !== "running") void this.context.resume().catch(() => {});
    } catch { this.enabled = false; }
  }

  play(event: EventName) {
    const ctx = this.context;
    if (!this.enabled || !ctx) return;
    const [from, to, duration] = effects[event];
    const t = ctx.currentTime;
    const tone = ctx.createOscillator();
    const volume = ctx.createGain();
    tone.type = event === "bump" || event === "slide" ? "triangle" : "sine";
    tone.frequency.setValueAtTime(from, t);
    tone.frequency.exponentialRampToValueAtTime(to, t + duration);
    volume.gain.setValueAtTime(.001, t);
    volume.gain.linearRampToValueAtTime(event === "pearl" ? .045 : .078, t + .01);
    volume.gain.exponentialRampToValueAtTime(.0001, t + duration);
    tone.connect(volume).connect(ctx.destination);
    tone.start(t);
    tone.stop(t + duration);
  }

  dispose() { void this.context?.close(); }
}
