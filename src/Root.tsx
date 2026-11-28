import React from 'react';
import {Composition, Still} from 'remotion';
import './fonts';
import {Slide, SlideProps} from './carousel/Slide';
import {carousels} from './content/carousels';
import {videos} from './content/videos';
import {SLIDE, VIDEO} from './theme';
import {VideoProps, VideoTemplate, calculateVideoMetadata} from './video/VideoTemplate';
import {AudioTest} from './audio/AudioTest';
import {KitShowcase} from './kit/KitShowcase';
import {VideoEngine, calculateEngineMetadata} from './engine/VideoEngine';
import {SLIDE_FRAMES, SlideEngine} from './engine/CarouselEngine';
import {
  DIGITAL_CAROUSEL_TEMPLATES, DIGITAL_VIDEO_TEMPLATES, PROPERTY_CAROUSEL_TEMPLATES, PROPERTY_VIDEO_TEMPLATES,
  SAMPLE_DIGITAL_CAROUSEL, SAMPLE_DIGITAL_VIDEO, SAMPLE_PROPERTY_CAROUSEL, SAMPLE_PROPERTY_VIDEO,
} from '../templates';
import {POSTS} from './content/posts';

const pad = (n: number) => String(n).padStart(2, '0');

const defaultVideo = (theme: VideoProps['theme']): VideoProps => ({
  theme,
  durationInSeconds: 15,
  kicker: theme === 'property' ? 'Klang Valley Homes' : 'AI How-To',
  title: 'Headline goes *here*',
  points: [{label: 'Point one'}, {label: 'Point two'}, {label: 'Point three'}],
});

const defaultSlide = (theme: SlideProps['theme']): SlideProps => ({
  theme,
  index: 1,
  total: 1,
  title: 'Slide title',
  body: 'Body text',
});

export const RemotionRoot: React.FC = () => (
  <>
    {/* Generic templates: render with --props=path/to/props.json */}
    {(['property', 'digital'] as const).map((theme) => (
      <Composition
        key={`video-${theme}`}
        id={theme === 'property' ? 'PropertyVideo' : 'DigitalVideo'}
        component={VideoTemplate}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={VIDEO.fps}
        durationInFrames={450}
        defaultProps={defaultVideo(theme)}
        calculateMetadata={calculateVideoMetadata}
      />
    ))}
    {(['property', 'digital'] as const).map((theme) => (
      <Still
        key={`slide-${theme}`}
        id={theme === 'property' ? 'PropertySlide' : 'DigitalSlide'}
        component={Slide}
        width={SLIDE.width}
        height={SLIDE.height}
        defaultProps={defaultSlide(theme)}
      />
    ))}

    {/* 5-second audio tests, one per theme */}
    <Composition id="AudioTestDigital" component={AudioTest} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps}
      durationInFrames={150} defaultProps={{theme: 'digital' as const, trackId: 'd1-neon-run'}} />
    <Composition id="AudioTestProperty" component={AudioTest} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps}
      durationInFrames={150} defaultProps={{theme: 'property' as const, trackId: 'p1-morning-keys'}} />

    {/* Motion-kit showcase (every kit component) */}
    <Composition id="KitShowcaseDigital" component={KitShowcase} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps}
      durationInFrames={90} defaultProps={{theme: 'digital' as const}} />
    <Composition id="KitShowcaseProperty" component={KitShowcase} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps}
      durationInFrames={90} defaultProps={{theme: 'property' as const}} />

    {/* Template library tests: tpl-<id> (video) and tpl-<id>-slide-NN (carousel), with placeholder content */}
    {[...DIGITAL_VIDEO_TEMPLATES, ...PROPERTY_VIDEO_TEMPLATES].map((tpl, i) => (
      <Composition key={tpl.id} id={`tpl-${tpl.id}`} component={VideoEngine} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps}
        durationInFrames={300} calculateMetadata={calculateEngineMetadata}
        defaultProps={{template: tpl, content: tpl.theme === 'digital' ? SAMPLE_DIGITAL_VIDEO : SAMPLE_PROPERTY_VIDEO,
          trackId: (tpl.theme === 'digital' ? ['d1-neon-run', 'd2-pixel-rush', 'd3-bright-loop', 'd4-click-clack'] : ['p1-morning-keys', 'p2-sunday-window', 'p3-quiet-street', 'p4-soft-commute'])[i % 4]}} />
    ))}
    {[...DIGITAL_CAROUSEL_TEMPLATES, ...PROPERTY_CAROUSEL_TEMPLATES].flatMap((tpl) => {
      const content = tpl.theme === 'digital' ? SAMPLE_DIGITAL_CAROUSEL : SAMPLE_PROPERTY_CAROUSEL;
      return content.slides.map((_, i) => (
        <Composition key={`${tpl.id}-${i}`} id={`tpl-${tpl.id}-slide-${pad(i + 1)}`} component={SlideEngine} width={SLIDE.width} height={SLIDE.height}
          fps={VIDEO.fps} durationInFrames={SLIDE_FRAMES} defaultProps={{template: tpl, content, index: i}} />
      ));
    })}

    {/* Published posts built with the template library (src/content/posts.ts) */}
    {POSTS.flatMap((post) =>
      post.kind === 'video'
        ? [<Composition key={post.id} id={post.id} component={VideoEngine} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps}
            durationInFrames={300} calculateMetadata={calculateEngineMetadata} defaultProps={post.props} />]
        : post.props.content.slides.map((_, i) => (
            <Composition key={`${post.id}-${i}`} id={`${post.id}-slide-${pad(i + 1)}`} component={SlideEngine} width={SLIDE.width} height={SLIDE.height}
              fps={VIDEO.fps} durationInFrames={SLIDE_FRAMES} defaultProps={{...post.props, index: i}} />
          )),
    )}

    {/* Named videos from src/content/videos.ts */}
    {Object.entries(videos).map(([id, props]) => (
      <Composition
        key={id}
        id={id}
        component={VideoTemplate}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={VIDEO.fps}
        durationInFrames={Math.round(props.durationInSeconds * VIDEO.fps)}
        defaultProps={props}
        calculateMetadata={calculateVideoMetadata}
      />
    ))}

    {/* One Still per carousel slide from src/content/carousels.ts */}
    {carousels.flatMap((c) =>
      c.slides.map((s, i) => (
        <Still
          key={`${c.id}-${i}`}
          id={`${c.id}-slide-${pad(i + 1)}`}
          component={Slide}
          width={SLIDE.width}
          height={SLIDE.height}
          defaultProps={{...s, theme: c.theme, index: i + 1, total: c.slides.length}}
        />
      )),
    )}
  </>
);
