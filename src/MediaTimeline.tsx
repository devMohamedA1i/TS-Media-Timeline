import React, { useMemo, useState } from "react";
import { clamp, formatTime, snapCandidates, snapTime, timeToX, trimClip, xToTime, type Clip, type Track } from "./timeline.js";

export function MediaTimeline({
  tracks,
  duration,
  pxPerSecond = 80,
  onSeek,
  onTrim,
}: {
  tracks: Track[];
  duration: number;
  pxPerSecond?: number;
  onSeek?: (time: number) => void;
  onTrim?: (clip: Clip) => void;
}) {
  const [playhead, setPlayhead] = useState(0);
  const snaps = useMemo(() => snapCandidates(tracks, playhead), [tracks, playhead]);
  const width = Math.max(320, timeToX(duration, pxPerSecond));

  function seek(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const raw = xToTime(event.clientX - rect.left, pxPerSecond);
    const next = clamp(snapTime(raw, snaps), 0, duration);
    setPlayhead(next);
    onSeek?.(next);
  }

  function trim(track: Track, clip: Clip, edge: "left" | "right") {
    const next = trimClip(clip, edge, edge === "left" ? -0.25 : 0.25);
    onTrim?.(next);
    void track;
  }

  return (
    <div>
      <div>{formatTime(playhead)} / {formatTime(duration)}</div>
      <div onClick={seek} style={{ position: "relative", width, overflowX: "auto" }}>
        <div style={{ position: "absolute", left: timeToX(playhead, pxPerSecond), top: 0, bottom: 0, width: 2, background: "red" }} />
        {tracks.map((track) => (
          <div key={track.id}>
            <div>{track.name}</div>
            <div style={{ position: "relative", height: 36 }}>
              {track.clips.map((clip) => (
                <button
                  key={clip.id}
                  type="button"
                  style={{ position: "absolute", left: timeToX(clip.start, pxPerSecond), width: Math.max(24, timeToX(clip.duration, pxPerSecond)) }}
                  onClick={(event) => event.stopPropagation()}
                >
                  {clip.label ?? clip.id}
                  <span onClick={(event) => { event.stopPropagation(); trim(track, clip, "left"); }}>◀</span>
                  <span onClick={(event) => { event.stopPropagation(); trim(track, clip, "right"); }}>▶</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
