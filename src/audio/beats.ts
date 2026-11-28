/**
 * Beat-grid helpers: map scene timings to the beat grid of the chosen track so
 * cuts and big animations land on beats or bars (4/4 time).
 */
export type Grid = {bpm: number; fps: number};

export const framesPerBeat = ({bpm, fps}: Grid) => (fps * 60) / bpm;
export const framesPerBar = (g: Grid) => framesPerBeat(g) * 4;

/** Frame of a (possibly fractional) beat number, beat 0 = first downbeat. */
export const beatFrame = (g: Grid, beat: number) => Math.round(beat * framesPerBeat(g));
export const barFrame = (g: Grid, bar: number) => beatFrame(g, bar * 4);

/** Snap any frame to the nearest beat, half-beat or bar. */
export const snapFrame = (g: Grid, frame: number, unit: 'half' | 'beat' | 'bar' = 'beat') => {
  const step = unit === 'bar' ? framesPerBar(g) : unit === 'half' ? framesPerBeat(g) / 2 : framesPerBeat(g);
  return Math.round(Math.round(frame / step) * step);
};

/** Whole beats that fit closest to a duration in seconds (optionally rounded to whole bars). */
export const beatsForSeconds = (g: Grid, seconds: number, unit: 'beat' | 'bar' = 'beat') => {
  const beats = (seconds * g.bpm) / 60;
  return unit === 'bar' ? Math.round(beats / 4) * 4 : Math.round(beats);
};

export type SceneSlot = {index: number; startBeat: number; beats: number; from: number; durationInFrames: number};

/**
 * Lay scenes end to end on the beat grid. sceneBeats[i] is how many beats scene i lasts.
 * Every scene starts exactly on a beat; durations absorb the frame rounding so nothing drifts.
 */
export const sceneTimeline = (g: Grid, sceneBeats: number[], startBeat = 0): SceneSlot[] => {
  let beat = startBeat;
  return sceneBeats.map((beats, index) => {
    const from = beatFrame(g, beat);
    const to = beatFrame(g, beat + beats);
    const slot = {index, startBeat: beat, beats, from, durationInFrames: to - from};
    beat += beats;
    return slot;
  });
};

/** Total frames for a list of scene lengths in beats. */
export const totalFrames = (g: Grid, sceneBeats: number[], startBeat = 0) =>
  beatFrame(g, startBeat + sceneBeats.reduce((a, b) => a + b, 0));
