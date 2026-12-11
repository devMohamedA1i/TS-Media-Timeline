export interface Clip {
  id: string;
  trackId: string;
  start: number;
  duration: number;
  label?: string;
}

export interface Track {
  id: string;
  name: string;
  clips: Clip[];
}

export interface TimelineState {
  duration: number;
  playhead: number;
  pxPerSecond: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = fairSeconds(safe % 60);
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
}

function fairSeconds(value: number): number {
  return Math.round(value * 10) / 10;
}

export function timeToX(seconds: number, pxPerSecond: number): number {
  return Math.max(0, seconds) * pxPerSecond;
}

export function xToTime(x: number, pxPerSecond: number): number {
  if (pxPerSecond <= 0) throw new Error("pxPerSecond must be positive");
  return Math.max(0, x) / pxPerSecond;
}

export function snapTime(value: number, candidates: number[], thresholdSeconds = 0.15): number {
  let best = value;
  let bestDistance = thresholdSeconds;
  for (const candidate of candidates) {
    const distance = Math.abs(candidate - value);
    if (distance <= bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
}

export function snapCandidates(tracks: Track[], playhead?: number): number[] {
  const values = new Set<number>();
  for (const track of tracks) {
    for (const clip of track.clips) {
      values.add(clip.start);
      values.add(clip.start + clip.duration);
    }
  }
  if (playhead !== undefined) values.add(playhead);
  return [...values].sort((a, b) => a - b);
}

export function trimClip(clip: Clip, edge: "left" | "right", deltaSeconds: number, minDuration = 0.1): Clip {
  if (edge === "left") {
    const nextStart = Math.max(0, clip.start + deltaSeconds);
    const maxStart = clip.start + clip.duration - minDuration;
    const start = Math.min(nextStart, maxStart);
    return { ...clip, start, duration: clip.start + clip.duration - start };
  }
  return { ...clip, duration: Math.max(minDuration, clip.duration + deltaSeconds) };
}

export function rulerTicks(duration: number, stepSeconds = 1): number[] {
  const ticks: number[] = [];
  for (let t = 0; t <= duration; t += stepSeconds) ticks.push(Math.round(t * 1000) / 1000);
  return ticks;
}

export function clipsAtTime(tracks: Track[], time: number): Clip[] {
  return tracks.flatMap((track) =>
    track.clips.filter((clip) => time >= clip.start && time < clip.start + clip.duration),
  );
}
