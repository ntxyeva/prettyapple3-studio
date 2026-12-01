import {TransitionSeries} from '@remotion/transitions';
import React from 'react';
import {AbsoluteFill, Audio, CalculateMetadataFunction, Freeze, staticFile, useCurrentFrame} from 'remotion';
import {beatFrame, SceneSlot, sceneTimeline, snapFrame} from '../audio/beats';
import {SfxCue, whooshFx} from '../audio/sfx';
import {Soundtrack} from '../audio/Soundtrack';
import {getTrack} from '../audio/tracks';
import {Watermark} from '../components';
import {getTheme, SAFE_ZONE, VIDEO} from '../theme';
import {AccentVariant, Background, CAPTION_RESERVE, Captions, FLOAT_PRESETS, FloatingLayer, kitTheme, makeTransition, ProgressSteps} from '../kit';
import {SCENES, SceneCtx, sceneCues} from './scenes';
import {CHROME_H, EDITORIAL_SCENES, EdChrome, SourceLine} from './editorial';
import type {SceneSpec, VideoContent, VideoTemplateDef, VoiceTrack} from './types';

export type VideoEngineProps = {
  template: VideoTemplateDef;
  content: VideoContent;
  trackId: string;
  accentVariant?: AccentVariant;
  maxSeconds?: number; // optional cap (used for 3-second template tests)
  fit?: [number, number]; // target duration range in seconds, e.g. [12, 15] for the 12 PM slot
  sfx?: 'full' | 'subtle'; // subtle: fewer, quieter effects (no word pops or ticks)
  voice?: VoiceTrack; // voiceover version: scenes timed to the speaker, word-by-word captions
};

/**
 * Fit scene lengths (in beats) into a target duration range in seconds.
 * Scenes never go below ~1.5 s (digital 3 beats, property 2 beats) or above ~2.5 s.
 * If still too long, optional scenes are dropped (never the hook or takeaway).
 */
export const fitScenes = (template: VideoTemplateDef, bpm: number, fit?: [number, number]): SceneSpec[] => {
  let scenes = template.scenes.map((s) => ({...s}));
  if (!fit) return scenes;
  const sec = (b: number) => (b * 60) / bpm;
  const minB = Math.ceil((1.45 * bpm) / 60);
  const maxB = Math.floor((2.5 * bpm) / 60);
  const total = () => sec(scenes.reduce((a, s) => a + s.beats, 0));
  scenes.forEach((s) => (s.beats = Math.max(minB, Math.min(s.kind === 'chat' || s.kind === 'terminal' ? maxB * 2 : maxB, s.beats))));
  while (total() > fit[1]) {
    const shrinkable = scenes.filter((s) => s.beats > minB && s.kind !== 'chat' && s.kind !== 'terminal').sort((a, b) => b.beats - a.beats)[0];
    if (shrinkable) {
      shrinkable.beats -= 1;
      continue;
    }
    const idx = scenes.map((s, i) => ({s, i})).reverse().find((x) => x.s.optional)?.i;
    if (idx === undefined) break;
    scenes = scenes.filter((_, i) => i !== idx);
  }
  while (total() < fit[0]) {
    const grow = scenes.filter((s) => s.beats < maxB).sort((a, b) => a.beats - b.beats)[0];
    if (!grow) break;
    grow.beats += 1;
  }
  return scenes;
};

/** Scene layout on the beat grid. Every scene starts on a beat; transitions start on that beat. */
export const planVideo = (template: VideoTemplateDef, trackId: string, fit?: [number, number], voice?: VoiceTrack) => {
  const g = {bpm: getTrack(trackId).bpm, fps: VIDEO.fps};
  const fpb = (g.fps * 60) / g.bpm;
  const T = Math.max(8, Math.round(fpb / 2)); // transition length: half a beat
  if (voice) {
    // Voice mode: each scene starts on the half-beat nearest to its spoken cue (a few frames early),
    // and the video ends on a beat after the last word plus a short tail.
    const scenes = voice.scenes;
    const starts = scenes.map((s, i) => (i === 0 ? 0 : snapFrame(g, (s.at ?? 0) * g.fps - 3, 'half')));
    const total = snapFrame(g, (voice.duration + (voice.tail ?? 1.2)) * g.fps, 'beat');
    const slots: SceneSlot[] = scenes.map((s, i) => {
      const to = i < scenes.length - 1 ? starts[i + 1] : total;
      return {index: i, startBeat: starts[i] / fpb, beats: (to - starts[i]) / fpb, from: starts[i], durationInFrames: to - starts[i]};
    });
    return {g, fpb, scenes: scenes.map((s, i) => ({...s, beats: slots[i].beats})), slots, T, total};
  }
  const scenes = fitScenes(template, g.bpm, fit);
  const slots = sceneTimeline(g, scenes.map((s) => s.beats));
  const total = beatFrame(g, scenes.reduce((a, s) => a + s.beats, 0));
  return {g, fpb, scenes, slots, T, total};
};

/**
 * Subtle mix: drop per-word pops and counter ticks, keep every 3rd key click,
 * keep effects at least 6 frames apart, and play the rest at 55% volume.
 */
const subtleCues = (cues: SfxCue[]): SfxCue[] => {
  let keyN = 0;
  const kept: SfxCue[] = [];
  for (const c of [...cues].sort((a, b) => a.frame - b.frame)) {
    const v = c.volume ?? 1;
    if (c.sfx === 'tick') continue;
    if (c.sfx.startsWith('pop') && v < 0.65) continue; // kinetic word pops
    if (c.sfx.startsWith('key') && keyN++ % 3 !== 0) continue;
    const important = c.sfx.startsWith('whoosh') || c.sfx === 'success' || c.sfx === 'ding';
    const last = kept[kept.length - 1];
    if (!important && last && c.frame - last.frame < 6) continue;
    kept.push({...c, volume: v * (c.sfx === 'success' ? 0.8 : 0.55)});
  }
  return kept;
};

export const calculateEngineMetadata: CalculateMetadataFunction<VideoEngineProps> = ({props}) => {
  const {total} = planVideo(props.template, props.trackId, props.fit, props.voice);
  const cap = props.maxSeconds ? Math.round(props.maxSeconds * VIDEO.fps) : Infinity;
  return {durationInFrames: Math.min(total, cap), fps: VIDEO.fps, width: VIDEO.width, height: VIDEO.height};
};

/** Background + floating layer that keep moving continuously across scene cuts. */
const Backdrop: React.FC<{ctx: SceneCtx; offset: number; template: VideoTemplateDef}> = ({ctx, offset, template}) => {
  const editorial = template.layout === 'editorial';
  return (
    <Shift offset={offset}>
      <Background theme={ctx.t} variant={template.background} seed={template.floatSeed} />
      <FloatingLayer theme={ctx.t} seed={template.floatSeed} count={editorial ? 8 : 14} sizeScale={editorial ? 0.75 : 1} opacityScale={editorial ? 0.7 : 1}
        items={template.floatPreset ? FLOAT_PRESETS[template.floatPreset] : undefined} />
    </Shift>
  );
};

// Re-maps the local frame so moving backgrounds don't restart at each scene.
const Shift: React.FC<{offset: number; children: React.ReactNode}> = ({offset, children}) => {
  const frame = useCurrentFrame();
  return <FrameOffset frame={frame + offset}>{children}</FrameOffset>;
};
const FrameOffset: React.FC<{frame: number; children: React.ReactNode}> = ({frame, children}) => (
  <Freeze frame={frame} active>
    {children}
  </Freeze>
);

export const VideoEngine: React.FC<VideoEngineProps> = ({template, content, trackId, accentVariant, fit, sfx = 'full', voice}) => {
  const editorial = template.layout === 'editorial';
  const t = kitTheme(template.theme, accentVariant ?? template.accentVariant, editorial);
  const SceneSet = editorial ? EDITORIAL_SCENES : SCENES;
  const {fpb, slots, T, scenes} = planVideo(template, trackId, fit, voice);
  const transitions = voice?.transitions ?? template.transitions;
  const frame = useCurrentFrame();
  const n = scenes.length;

  const ctxFor = (i: number): SceneCtx => ({
    t,
    c: scenes[i].override ? {...content, ...scenes[i].override} : content,
    layout: template.layout,
    fpb,
    dur: slots[i].durationInFrames,
    spec: scenes[i],
    index: i,
    isLast: i === n - 1,
  });

  // sound: whoosh on every transition, scene-specific cues offset to the scene start
  const cues: SfxCue[] = [];
  slots.forEach((s, i) => {
    if (i > 0) cues.push({sfx: whooshFx(i), frame: s.from, volume: 0.8});
    sceneCues(ctxFor(i)).forEach((c) => cues.push({...c, frame: c.frame + s.from}));
  });

  // voice mode: the subtle mix, a little quieter again so effects never cover the speech
  const finalCues = voice
    ? subtleCues(cues).map((c) => ({...c, volume: (c.volume ?? 1) * 0.7}))
    : sfx === 'subtle' ? subtleCues(cues) : cues;
  const bottomPad = SAFE_ZONE.bottom + (voice ? CAPTION_RESERVE : 0);

  // step counter (digital): "Step x of N", advancing when each step scene starts
  const stepScenes = scenes.map((s, i) => ({s, i})).filter((x) => x.s.kind === 'step');
  const reached = stepScenes.filter((x) => frame >= slots[x.i].from);
  const currentStep = Math.max(1, reached.length);
  const lastStepStart = reached.length ? slots[reached[reached.length - 1].i].from : 0;

  // editorial chrome: chapters carry over from the last scene that named one
  const sceneChapters: string[] = [];
  scenes.forEach((s, i) => sceneChapters.push(s.chapter ?? sceneChapters[i - 1] ?? content.kicker));
  const chapters = sceneChapters.filter((ch, i) => i === 0 || ch !== sceneChapters[i - 1]);
  const curScene = Math.max(0, slots.findIndex((s, i) => frame >= s.from && (i === n - 1 || frame < slots[i + 1].from)));
  const chapterIdx = sceneChapters.slice(0, curScene + 1).filter((ch, i, a) => i === 0 || ch !== a[i - 1]).length - 1;
  const chapterStart = (() => {
    let k = curScene;
    while (k > 0 && sceneChapters[k - 1] === sceneChapters[curScene]) k--;
    return slots[k].from;
  })();
  const innerW = VIDEO.width - SAFE_ZONE.left - SAFE_ZONE.right;

  return (
    <AbsoluteFill style={{backgroundColor: t.bg}}>
      <TransitionSeries>
        {slots.flatMap((s, i) => {
          const Scene = SceneSet[scenes[i].kind];
          const ctx = ctxFor(i);
          const seq = (
            <TransitionSeries.Sequence key={`s${i}`} durationInFrames={s.durationInFrames + (i < n - 1 ? T : 0)}>
              <AbsoluteFill>
                <Backdrop ctx={ctx} offset={s.from} template={template} />
                <AbsoluteFill style={{padding: `${SAFE_ZONE.top}px ${SAFE_ZONE.right}px ${bottomPad}px ${SAFE_ZONE.left}px`}}>
                  <div style={{position: 'relative', width: '100%', height: '100%'}}>
                    <Scene ctx={ctx} />
                  </div>
                </AbsoluteFill>
              </AbsoluteFill>
            </TransitionSeries.Sequence>
          );
          if (i === n - 1) return [seq];
          const name = transitions[i % transitions.length];
          return [seq, <TransitionSeries.Transition key={`t${i}`} {...makeTransition(name, T, {width: VIDEO.width, height: VIDEO.height})} />];
        })}
      </TransitionSeries>
      {editorial ? (
        <>
          <div style={{position: 'absolute', left: SAFE_ZONE.left, top: SAFE_ZONE.top, width: innerW, height: CHROME_H}}>
            <EdChrome t={t} chapters={chapters} current={chapterIdx} changedAt={chapterStart} width={innerW} />
          </div>
          {scenes[curScene]?.source ? (
            <div style={{position: 'absolute', left: SAFE_ZONE.left, bottom: SAFE_ZONE.bottom}}>
              <SourceLine key={curScene} t={t} text={scenes[curScene].source!} start={slots[curScene].from} />
            </div>
          ) : null}
        </>
      ) : t.name === 'digital' && stepScenes.length && frame >= slots[stepScenes[0].i].from - T ? (
        <div style={{position: 'absolute', left: SAFE_ZONE.left, top: SAFE_ZONE.top, width: VIDEO.width - SAFE_ZONE.left - SAFE_ZONE.right}}>
          <ProgressSteps theme={t} total={stepScenes.length} current={currentStep} start={lastStepStart} label={`${content.stepLabel ?? 'Step'} ${currentStep} of ${stepScenes.length}`} width={VIDEO.width - SAFE_ZONE.left - SAFE_ZONE.right} />
        </div>
      ) : null}
      {voice ? (
        <Captions theme={t} words={voice.words} left={SAFE_ZONE.left} width={innerW} bottom={SAFE_ZONE.bottom + 44} variant={editorial ? 'editorial' : 'pill'} />
      ) : null}
      <Watermark theme={getTheme(template.theme)} />
      <Soundtrack trackId={trackId} cues={finalCues} musicVolume={voice ? voice.musicVolume ?? 0.3 : 1} />
      {voice ? <Audio src={staticFile(voice.file)} /> : null}
    </AbsoluteFill>
  );
};
