import { describe, expect, it } from "vitest";
import { clipsAtTime, formatTime, rulerTicks, snapTime, timeToX, trimClip, xToTime } from "../src/timeline";

const tracks = [
  { id: "v", name: "Video", clips: [{ id: "a", trackId: "v", start: 1, duration: 2, label: "Intro" }] },
  { id: "a", name: "Audio", clips: [{ id: "b", trackId: "a", start: 2, duration: 2 }] },
];

describe("timeline math", () => {
  it("converts time and pixels", () => {
    expect(timeToX(2, 80)).toBe(160);
    expect(xToTime(160, 80)).toBe(2);
    expect(formatTime(65.2)).toBe("1:05.2");
  });

  it("snaps within threshold", () => {
    expect(snapTime(1.05, [0, 1, 3], 0.15)).toBe(1);
    expect(snapTime(1.3, [0, 1, 3], 0.15)).toBeCloseTo(1.3);
  });

  it("trims edges with minimum duration", () => {
    const clip = tracks[0]!.clips[0]!;
    expect(trimClip(clip, "right", -10).duration).toBe(0.1);
    expect(trimClip(clip, "left", 0.5)).toMatchObject({ start: 1.5, duration: 1.5 });
  });

  it("finds clips and ruler ticks", () => {
    expect(clipsAtTime(tracks, 2).map((c) => c.id)).toEqual(["a", "b"]);
    expect(rulerTicks(3, 1)).toEqual([0, 1, 2, 3]);
  });
});
