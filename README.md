# ts-media-timeline

Interactive multi-track audio/video timeline core with zoom conversion, playhead snapping, clip lookup, ruler ticks, and trim handles.

Built in TypeScript for React and local-first web applications—lightweight, strictly typed, and verified with Vitest.

## Problem

Media editors need precise time math before drag interactions feel right. This package centralises pixel/time conversion, snapping, and trimming, then renders tracks and clips in React.

## Quickstart

1. Install:

```bash
npm install
```

2. Render a timeline:

```tsx
import { MediaTimeline } from 'ts-media-timeline';

<MediaTimeline tracks={tracks} duration={30} pxPerSecond={80} onSeek={(t) => setTime(t)} />
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Pure helpers convert between seconds and pixels, snap to clip edges/playhead, trim clips with minimum durations, and generate ruler ticks. The component renders absolutely positioned clips, click-to-seek with snapping, and step trim controls.

## Usage

```ts
import { clipsAtTime, formatTime, trimClip } from 'ts-media-timeline';

const active = clipsAtTime(tracks, 2);
const trimmed = trimClip(active[0], 'right', -0.25);
```

Exports are `MediaTimeline`, `formatTime`, `timeToX`, `xToTime`, `snapTime`, `snapCandidates`, `trimClip`, `rulerTicks`, and `clipsAtTime`.

## License

Apache-2.0. See [LICENSE](LICENSE).
