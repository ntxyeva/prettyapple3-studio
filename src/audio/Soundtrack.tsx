import React from 'react';
import {Audio, Sequence, interpolate, staticFile, useVideoConfig} from 'remotion';
import {SFX, SfxCue} from './sfx';
import {getTrack} from './tracks';

/**
 * Music bed + sound-effect cues. Music fades in over 0.5 s and out over the last 1 s,
 * and loops if the video is longer than the track. Levels are set by the generated
 * files (music -16 LUFS, effects peaking at -8 dBFS); src/audio/finalize.py then
 * normalises the whole mix to -14 LUFS.
 */
export const Soundtrack: React.FC<{trackId: string; cues?: SfxCue[]; musicVolume?: number}> = ({
  trackId,
  cues = [],
  musicVolume = 1,
}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const track = getTrack(trackId);
  const fadeIn = Math.round(0.5 * fps);
  const fadeOut = Math.round(1 * fps);
  return (
    <>
      <Audio
        src={staticFile(track.file)}
        loop={durationInFrames / fps > track.durationSec}
        volume={(f) =>
          musicVolume *
          interpolate(f, [0, fadeIn, durationInFrames - fadeOut, durationInFrames - 1], [0, 1, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />
      {cues
        .filter((c) => c.frame >= 0 && c.frame < durationInFrames)
        .map((c, i) => (
          <Sequence key={`${c.sfx}-${c.frame}-${i}`} from={c.frame} durationInFrames={Math.ceil(SFX[c.sfx].durationSec * fps) + 1} layout="none">
            <Audio src={staticFile(SFX[c.sfx].file)} volume={c.volume ?? 1} />
          </Sequence>
        ))}
    </>
  );
};
