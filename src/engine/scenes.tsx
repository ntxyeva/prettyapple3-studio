import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  AnimatedBarChart, AnimatedLineChart, BarLabels, ChatThread, CountUp, DonutRing, FlowDiagram, IconBadge, KineticText, KitTheme,
  DoodleStage, PhoneMockup, RouteMap, TerminalTyping, chatFrames, enter, kineticWordFrames, layoutFlow, popStyle, progress, terminalTiming,
} from '../kit';
import {SfxCue, popFx, tickCues, typingCues} from '../audio/sfx';
import type {Layout, SceneKind, SceneSpec, VideoContent} from './types';

export type SceneCtx = {
  t: KitTheme;
  c: VideoContent;
  layout: Layout;
  fpb: number; // frames per beat
  dur: number; // scene length in frames (without the transition overlap)
  spec: SceneSpec;
  index: number;
  isLast: boolean;
};

// Usable area inside the safe zone (1080x1920 minus 180/64/340/64 padding).
export const AREA = {w: 952, h: 1400};
const TITLE_SIZE = 70;
const TOP_RESERVE = (t: KitTheme) => (t.name === 'digital' ? 96 : 0); // room for the step counter

// ------------------------------------------------------------------ small parts
export const NoteChip: React.FC<{t: KitTheme; text: string; start?: number}> = ({t, text, start = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = enter(t, frame, fps, start);
  const digital = t.name === 'digital';
  return (
    <div style={{display: 'inline-flex', alignSelf: 'flex-start', ...popStyle(t, p), fontFamily: t.body, fontWeight: 700, fontSize: 28,
      color: digital ? '#09090B' : t.accent, background: digital ? '#FDE047' : 'transparent', border: digital ? '2px solid #09090B' : `1.5px dashed ${t.accent}`,
      borderRadius: 999, padding: '6px 18px', textTransform: 'uppercase', letterSpacing: 1}}>
      {text}
    </div>
  );
};

const Kicker: React.FC<{t: KitTheme; text: string; start?: number}> = ({t, text, start = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = enter(t, frame, fps, start);
  const digital = t.name === 'digital';
  return (
    <div style={{display: 'flex', ...popStyle(t, p)}}>
      <div style={{fontFamily: t.body, fontWeight: 800, fontSize: 30, letterSpacing: digital ? 0.5 : 3, textTransform: 'uppercase',
        color: digital ? '#FFFFFF' : t.accent, background: digital ? t.accent : 'transparent', border: digital ? '2px solid #09090B' : `1.5px solid ${t.accent}`,
        boxShadow: digital ? '4px 4px 0 #09090B' : 'none', borderRadius: digital ? 12 : 999, padding: '10px 22px', transform: digital ? 'rotate(-2deg)' : undefined}}>
        {text}
      </div>
    </div>
  );
};

/** Title + visual arranged by the template's layout. */
const SceneFrame: React.FC<{ctx: SceneCtx; title: string; children: React.ReactNode; note?: string}> = ({ctx, title, children, note}) => {
  const {t, layout, fpb, index} = ctx;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const center = layout === 'center';
  const titleEl = (
    <KineticText theme={t} text={title} fontSize={layout === 'bold' ? 80 : TITLE_SIZE} start={0} stagger={2} align={center ? 'center' : 'left'}
      color={layout === 'band' ? '#FFFFFF' : undefined} highlightColor={layout === 'band' ? (t.name === 'digital' ? t.pop : 'rgba(255,255,255,0.25)') : undefined} />
  );
  const noteEl = note ? <NoteChip t={t} text={note} start={Math.round(fpb * 1.5)} /> : null;
  const visual = (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: center || layout === 'split' ? 'center' : 'flex-start', justifyContent: 'center', gap: 20, width: '100%', flex: 1, paddingBottom: 40}}>
      {children}
    </div>
  );
  const wrap: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: TOP_RESERVE(t), bottom: 0, display: 'flex', flexDirection: 'column', gap: 36};
  switch (layout) {
    case 'split':
      return (
        <div style={{...wrap, justifyContent: 'space-between'}}>
          {visual}
          {/* keep the title clear of the watermark at the bottom of the safe zone */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 56}}>{noteEl}{titleEl}</div>
        </div>
      );
    case 'card': {
      const p = enter(t, frame, fps, 0);
      return (
        <div style={{...wrap}}>
          <div style={{flex: 1, background: t.name === 'digital' ? '#FFFFFF' : '#FFFFFFCC', border: t.card.border, boxShadow: t.card.boxShadow, borderRadius: 32,
            padding: 40, display: 'flex', flexDirection: 'column', gap: 30, ...popStyle(t, p)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{fontFamily: t.display, fontWeight: 800, fontSize: 36, color: '#FFFFFF', background: t.accent, borderRadius: 14, padding: '6px 16px'}}>
                {String(index + 1).padStart(2, '0')}
              </div>
              {noteEl}
            </div>
            {titleEl}
            {visual}
          </div>
        </div>
      );
    }
    case 'bold':
      return (
        <div style={wrap}>
          <div style={{position: 'absolute', right: -10, bottom: 60, fontFamily: t.display, fontWeight: 800, fontSize: 300, lineHeight: 1,
            color: 'transparent', WebkitTextStroke: `4px ${t.accent}`, opacity: 0.25 * progress(frame, 0, 10)}}>
            {String(index + 1).padStart(2, '0')}
          </div>
          {noteEl}
          {titleEl}
          {visual}
        </div>
      );
    case 'band': {
      const p = progress(frame, 0, 10);
      return (
        <div style={wrap}>
          <div style={{background: t.accent, borderRadius: 28, padding: '28px 32px', border: t.name === 'digital' ? '2px solid #09090B' : 'none',
            boxShadow: t.card.boxShadow, transform: `scaleX(${0.6 + 0.4 * p})`, transformOrigin: 'left', opacity: p}}>
            {titleEl}
          </div>
          {noteEl}
          {visual}
        </div>
      );
    }
    default:
      return (
        <div style={{...wrap, alignItems: center ? 'center' : 'stretch'}}>
          {titleEl}
          {noteEl}
          {visual}
        </div>
      );
  }
};

// ------------------------------------------------------------------ scenes
const HookScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb, layout} = ctx;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const icons = c.hookIcons ?? (t.name === 'digital' ? ['robot', 'bolt', 'chat'] : ['house', 'coin', 'train']);
  const center = layout === 'center' || layout === 'split';
  return (
    <div style={{position: 'absolute', inset: 0, top: TOP_RESERVE(t), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 44, alignItems: center ? 'center' : 'flex-start'}}>
      <Kicker t={t} text={c.kicker} />
      <KineticText theme={t} text={c.hook} fontSize={layout === 'bold' ? 120 : 108} start={2} stagger={3} align={center ? 'center' : 'left'} />
      <div style={{display: 'flex', gap: 28}}>
        {icons.map((ic, i) => {
          const p = enter(t, frame, fps, Math.round(fpb * (1 + i * 0.5)));
          const bob = Math.sin((frame + i * 9) / 9) * 8;
          return (
            <div key={ic} style={{...popStyle(t, p), transform: `${popStyle(t, p).transform} translateY(${bob}px) rotate(${(i - 1) * 6}deg)`}}>
              <IconBadge name={ic} size={150} bg={i === 1 ? t.pop : t.name === 'digital' ? '#FFFFFF' : '#FFFFFF'} fg={i === 1 && t.name === 'property' ? '#FFFFFF' : t.accent}
                border={t.name === 'digital' ? '2px solid #09090B' : 'none'} shadow={t.name === 'digital' ? '6px 6px 0 #09090B' : '0 12px 30px rgba(0,0,0,0.08)'} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Chat bubble timing (in beats): longer chat scenes space the bubbles out so each can be read. */
export const chatTiming = (ctx: SceneCtx) => {
  const long = ctx.spec.beats >= 7;
  return {start: Math.round(ctx.fpb * 0.5), gap: Math.round(ctx.fpb * (long ? 1.4 : 0.75)), typing: Math.round(ctx.fpb * (long ? 0.6 : 0.4))};
};

const ChatScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const chat = c.chat!;
  return (
    <SceneFrame ctx={ctx} title={chat.title}>
      <PhoneMockup theme={t} width={560} height={940} appTitle={chat.app ?? 'AI Chat'}>
        <ChatThread theme={t} messages={chat.messages} {...chatTiming(ctx)} fontSize={30} />
      </PhoneMockup>
    </SceneFrame>
  );
};

const TerminalScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  return (
    <SceneFrame ctx={ctx} title={c.terminal!.title}>
      <TerminalTyping theme={t} lines={c.terminal!.lines} start={Math.round(fpb * 0.5)} framesPerChar={0.7} pause={4} width={940} height={720} fontSize={32} title="agent" />
    </SceneFrame>
  );
};

const AppScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const app = c.app!;
  return (
    <SceneFrame ctx={ctx} title={app.title} note={app.note}>
      <PhoneMockup theme={t} width={560} height={900} appTitle={app.screen}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {app.rows.map((r, i) => {
            const p = enter(t, frame, fps, Math.round(fpb * (0.4 + i * 0.4)));
            return (
              <div key={i} style={{...popStyle(t, p), padding: '18px 20px', borderRadius: 18, background: r.strong ? t.accent : t.name === 'digital' ? '#FFFFFF' : '#F1F0EC',
                border: t.name === 'digital' ? '2px solid #09090B' : '1px solid #E4E4E7', display: 'flex', flexDirection: 'column', gap: 4}}>
                <div style={{fontFamily: t.body, fontSize: 24, color: r.strong ? '#FFFFFFCC' : '#52525B', fontWeight: 600}}>{r.label}</div>
                <div style={{fontFamily: t.display, fontSize: 40, fontWeight: 800, color: r.strong ? '#FFFFFF' : '#09090B'}}>{r.value}</div>
              </div>
            );
          })}
        </div>
      </PhoneMockup>
    </SceneFrame>
  );
};

const StepScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb, spec} = ctx;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const step = c.steps![spec.step ?? 0];
  const p = enter(t, frame, fps, Math.round(fpb * 0.5));
  const p2 = enter(t, frame, fps, fpb);
  return (
    <SceneFrame ctx={ctx} title={step.title}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36, ...popStyle(t, p), marginTop: 30}}>
        <div style={{fontFamily: t.display, fontWeight: 800, fontSize: 220, lineHeight: 1, color: t.accent}}>{(spec.step ?? 0) + 1}</div>
        <IconBadge name={step.icon ?? 'sparkle'} size={200} bg={t.pop} fg="#09090B" border={t.name === 'digital' ? '3px solid #09090B' : 'none'}
          shadow={t.name === 'digital' ? '8px 8px 0 #09090B' : '0 16px 36px rgba(0,0,0,0.1)'} style={{transform: `rotate(${Math.sin(frame / 10) * 5}deg)`}} />
      </div>
      {step.detail ? (
        <div style={{...popStyle(t, p2), fontFamily: t.body, fontSize: 46, lineHeight: 1.3, color: t.secondary, maxWidth: 900, fontWeight: 500}}>{step.detail}</div>
      ) : null}
    </SceneFrame>
  );
};

const FlowScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb, layout} = ctx;
  const shape = layout === 'card' || layout === 'center' ? 'column' : 'zigzag';
  const h = Math.min(980, 150 + c.flow.nodes.length * 190);
  const {nodes, edges} = layoutFlow(c.flow.nodes, 900, h, shape);
  return (
    <SceneFrame ctx={ctx} title={c.flow.title}>
      <FlowDiagram theme={t} nodes={nodes} edges={edges} start={Math.round(fpb * 0.4)} stagger={Math.round(fpb * 0.45)} width={900} height={h} nodeWidth={shape === 'column' ? 600 : 470} fontSize={36} />
    </SceneFrame>
  );
};

const BarsScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const b = c.bars;
  return (
    <SceneFrame ctx={ctx} title={b.title} note={b.note}>
      {b.horizontal ? (
        <AnimatedBarChart theme={t} data={b.data} orientation="horizontal" start={Math.round(fpb * 0.6)} stagger={Math.round(fpb * 0.3)} grow={Math.round(fpb * 1.1)} width={900} height={700} labelSize={38} />
      ) : (
        <div>
          <AnimatedBarChart theme={t} data={b.data} start={Math.round(fpb * 0.6)} stagger={Math.round(fpb * 0.3)} grow={Math.round(fpb * 1.1)} width={900} height={720} labelSize={38} />
          <BarLabels theme={t} labels={b.data.map((d) => d.label)} width={900} size={34} />
        </div>
      )}
    </SceneFrame>
  );
};

const LineScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const l = c.line!;
  return (
    <SceneFrame ctx={ctx} title={l.title} note={l.note}>
      <AnimatedLineChart theme={t} points={l.points} labels={l.labels} valuePrefix={l.prefix} valueSuffix={l.suffix} start={Math.round(fpb * 0.6)} duration={Math.round(fpb * 1.7)} width={900} height={680} />
    </SceneFrame>
  );
};

const DonutScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const d = c.donut!;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const palette = [t.accent, t.pop, t.name === 'digital' ? '#09090B' : '#A8A29E', '#60A5FA'];
  return (
    <SceneFrame ctx={ctx} title={d.title} note={d.note}>
      <DonutRing theme={t} segments={d.segments} start={Math.round(fpb * 0.5)} duration={Math.round(fpb * 1.6)} size={560} thickness={86}>
        <CountUp {...d.center} start={Math.round(fpb * 0.5)} duration={Math.round(fpb * 1.6)} style={{fontFamily: t.display, fontWeight: 800, fontSize: 92, color: t.text}} />
        <div style={{fontFamily: t.body, fontSize: 28, color: t.secondary, fontWeight: 600, maxWidth: 300}}>{d.centerLabel}</div>
      </DonutRing>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 20, maxWidth: 900}}>
        {d.segments.map((s, i) => {
          const p = enter(t, frame, fps, Math.round(fpb * (1.0 + i * 0.3)));
          return (
            <div key={i} style={{...popStyle(t, p), display: 'flex', alignItems: 'center', gap: 12, fontFamily: t.body, fontSize: 34, fontWeight: 600, color: t.text}}>
              <div style={{width: 26, height: 26, borderRadius: 8, background: palette[i % palette.length]}} />
              {s.label}
            </div>
          );
        })}
      </div>
      {d.caption ? (
        <div style={{fontFamily: t.body, fontSize: 40, lineHeight: 1.3, color: t.secondary, maxWidth: 900, fontWeight: 500, textAlign: ctx.layout === 'center' ? 'center' : 'left'}}>{d.caption}</div>
      ) : null}
    </SceneFrame>
  );
};

const CompareScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const cmp = c.compare!;
  const frame = useCurrentFrame();
  const max = Math.max(cmp.before.value, cmp.after.value);
  const rows = [
    {...cmp.before, color: t.name === 'digital' ? '#F87171' : '#A8A29E', start: Math.round(fpb * 0.5)},
    {...cmp.after, color: t.accent, start: Math.round(fpb * 1.2)},
  ];
  return (
    <SceneFrame ctx={ctx} title={cmp.title} note={cmp.note}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 48, width: 900}}>
        {rows.map((r, i) => {
          const p = progress(frame, r.start, Math.round(fpb * 0.9));
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', gap: 12, opacity: Math.min(1, p * 3)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <span style={{fontFamily: t.body, fontSize: 38, fontWeight: 700, color: t.secondary}}>{r.label}</span>
                <span style={{fontFamily: t.display, fontSize: 64, fontWeight: 800, color: i === 1 ? t.accent : t.text}}>{r.text}</span>
              </div>
              <div style={{height: 70, borderRadius: 16, background: t.name === 'digital' ? '#F1F5F9' : '#E7E5DF', overflow: 'hidden', border: t.name === 'digital' ? '2px solid #09090B' : 'none'}}>
                <div style={{height: '100%', width: `${(r.value / max) * 100 * p}%`, background: r.color}} />
              </div>
            </div>
          );
        })}
      </div>
    </SceneFrame>
  );
};

const CountersScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const k = c.counters!;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <SceneFrame ctx={ctx} title={k.title} note={k.note}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 26, width: 900}}>
        {k.items.map((it, i) => {
          const s = Math.round(fpb * (0.5 + i * 0.4));
          const p = enter(t, frame, fps, s);
          return (
            <div key={i} style={{...popStyle(t, p), background: t.name === 'digital' ? '#FFFFFF' : '#FFFFFFCC', border: t.card.border, boxShadow: t.card.boxShadow,
              borderRadius: t.card.radius, padding: '26px 34px', display: 'flex', flexDirection: 'column', gap: 6}}>
              <div style={{fontFamily: t.body, fontSize: 34, fontWeight: 600, color: t.secondary}}>{it.label}</div>
              <CountUp to={it.to} prefix={it.prefix} suffix={it.suffix} decimals={it.decimals} start={s} duration={Math.round(fpb * 1.2)}
                style={{fontFamily: t.display, fontWeight: 800, fontSize: 84, color: i % 2 ? t.text : t.accent, lineHeight: 1.05}} />
            </div>
          );
        })}
      </div>
    </SceneFrame>
  );
};

const RouteScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const r = c.route!;
  return (
    <SceneFrame ctx={ctx} title={r.title} note={r.note}>
      <RouteMap theme={t} stations={r.stations} lineName={r.lineName} lineColor={r.lineColor} start={Math.round(fpb * 0.4)} duration={Math.round(fpb * 1.8)} width={900} height={860} />
    </SceneFrame>
  );
};

const ChecklistScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const k = c.checklist!;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <SceneFrame ctx={ctx} title={k.title}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 22, width: 900}}>
        {k.items.map((it, i) => {
          const s = Math.round(fpb * (0.5 + i * 0.4));
          const p = enter(t, frame, fps, s);
          const tick = progress(frame, s + 4, 8);
          const no = it.startsWith('✗ ');
          const box = no ? '#71717A' : t.accent;
          return (
            <div key={i} style={{...popStyle(t, p), display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 64, height: 64, borderRadius: 16, flexShrink: 0, background: tick > 0 ? box : 'transparent', border: `3px solid ${box}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width={40} height={40} viewBox="0 0 24 24"><path d={no ? 'M6 6l12 12M18 6L6 18' : 'M4 12l5 5L20 6'} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tick} /></svg>
              </div>
              <div style={{fontFamily: t.body, fontSize: 44, fontWeight: 600, color: no ? t.secondary : t.text, lineHeight: 1.2}}>{no ? it.slice(2) : it}</div>
            </div>
          );
        })}
      </div>
    </SceneFrame>
  );
};

const TakeawayScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb, layout} = ctx;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = enter(t, frame, fps, fpb);
  const center = layout === 'center' || layout === 'split';
  return (
    <div style={{position: 'absolute', inset: 0, top: TOP_RESERVE(t), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40, alignItems: center ? 'center' : 'flex-start'}}>
      <div style={{...popStyle(t, p)}}>
        <IconBadge name="check" size={130} bg={t.accent} fg="#FFFFFF" border={t.name === 'digital' ? '3px solid #09090B' : 'none'} shadow={t.card.boxShadow} />
      </div>
      <KineticText theme={t} text={c.takeaway.text} fontSize={88} start={2} stagger={3} align={center ? 'center' : 'left'} />
      <div style={{...popStyle(t, enter(t, frame, fps, Math.round(fpb * 1.5))), fontFamily: t.body, fontWeight: 800, fontSize: 42, color: t.name === 'digital' ? '#09090B' : '#FFFFFF',
        background: t.name === 'digital' ? t.pop : t.text, border: t.name === 'digital' ? '2px solid #09090B' : 'none', boxShadow: t.card.boxShadow, borderRadius: 999, padding: '20px 38px'}}>
        {c.takeaway.cta}
      </div>
      {c.footnote ? (
        <div style={{position: 'absolute', bottom: 50, left: 0, maxWidth: 640, fontFamily: t.body, fontSize: 24, color: t.secondary, lineHeight: 1.3,
          opacity: progress(frame, fpb, 8)}}>
          {c.footnote}
        </div>
      ) : null}
    </div>
  );
};

const StatementScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb, spec} = ctx;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const st = c.statements![spec.stmt ?? 0];
  const pBig = enter(t, frame, fps, Math.round(fpb * 0.4));
  const pBody = enter(t, frame, fps, Math.round(fpb * 1));
  return (
    <SceneFrame ctx={ctx} title={st.title}>
      {st.big ? (
        <div style={{...popStyle(t, pBig), fontFamily: t.display, fontWeight: 800, fontSize: Math.min(300, 880 / (st.big.length * 0.62)), lineHeight: 0.9, color: t.accent, letterSpacing: -6,
          textShadow: t.name === 'digital' ? '8px 8px 0 #09090B' : 'none'}}>{st.big}</div>
      ) : null}
      {st.icon ? (
        <div style={popStyle(t, pBig)}>
          <IconBadge name={st.icon} size={170} bg={t.pop} fg="#09090B" border={t.name === 'digital' ? '3px solid #09090B' : 'none'} shadow={t.card.boxShadow} />
        </div>
      ) : null}
      {st.image ? (
        <div style={{...popStyle(t, pBig), background: '#FFFFFF', border: t.card.border, boxShadow: t.card.boxShadow, borderRadius: t.card.radius, padding: 14, maxWidth: 900}}>
          <Img src={staticFile(st.image)} style={{width: '100%', borderRadius: Math.max(6, t.card.radius - 8), display: 'block'}} />
        </div>
      ) : null}
      {st.body ? (
        <div style={{...popStyle(t, pBody), background: '#FFFFFF', border: t.card.border, boxShadow: t.card.boxShadow, borderRadius: t.card.radius,
          padding: '28px 34px', maxWidth: 900, fontFamily: t.body, fontSize: 44, lineHeight: 1.3, fontWeight: 600, color: t.text, textAlign: ctx.layout === 'center' ? 'center' : 'left'}}>
          {st.body}
        </div>
      ) : null}
    </SceneFrame>
  );
};

/** Real stills (e.g. frames from past posts) fanned out as cards that pop in one by one. */
const GalleryScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, fpb} = ctx;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const g = c.gallery!;
  const n = g.images.length;
  return (
    <SceneFrame ctx={ctx} title={g.title}>
      <div style={{position: 'relative', width: 900, height: 880}}>
        {g.images.map((im, i) => {
          const p = enter(t, frame, fps, Math.round(fpb * (0.4 + i * 0.5)));
          const angle = (i - (n - 1) / 2) * 7;
          const x = 450 - 170 + (i - (n - 1) / 2) * 230;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: 40 + Math.abs(i - (n - 1) / 2) * 30, width: 340, ...popStyle(t, p),
              transform: `${popStyle(t, p).transform ?? ''} rotate(${angle}deg)`}}>
              <div style={{background: '#FFFFFF', border: t.card.border, boxShadow: t.name === 'digital' ? '6px 6px 0 #09090B' : '0 16px 40px rgba(0,0,0,0.12)', borderRadius: 22, padding: 10}}>
                <Img src={staticFile(im.src)} style={{width: '100%', borderRadius: 14, display: 'block'}} />
                {im.label ? <div style={{fontFamily: t.body, fontWeight: 700, fontSize: 26, color: t.text, padding: '10px 6px 4px'}}>{im.label}</div> : null}
              </div>
            </div>
          );
        })}
      </div>
    </SceneFrame>
  );
};

/** Line-art cartoon scene (classic layouts). */
const DoodleScene: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const d = ctx.c.doodles![ctx.spec.doodle ?? 0];
  return (
    <SceneFrame ctx={ctx} title={d.title}>
      <DoodleStage t={ctx.t} spec={d} fpb={ctx.fpb} width={900} height={775} />
    </SceneFrame>
  );
};

export const SCENES: Record<SceneKind, React.FC<{ctx: SceneCtx}>> = {
  doodle: DoodleScene,
  gallery: GalleryScene,
  statement: StatementScene,
  hook: HookScene, chat: ChatScene, terminal: TerminalScene, app: AppScene, step: StepScene, flow: FlowScene, bars: BarsScene,
  line: LineScene, donut: DonutScene, compare: CompareScene, counters: CountersScene, route: RouteScene, checklist: ChecklistScene, takeaway: TakeawayScene,
};

const sceneTitle = (ctx: SceneCtx): string | null => {
  const {c, spec} = ctx;
  switch (spec.kind) {
    case 'chat': return c.chat!.title;
    case 'terminal': return c.terminal!.title;
    case 'app': return c.app!.title;
    case 'step': return c.steps![spec.step ?? 0].title;
    case 'statement': return c.statements![spec.stmt ?? 0].title;
    case 'gallery': return c.gallery!.title;
    case 'doodle': return c.doodles![spec.doodle ?? 0].title;
    case 'flow': return c.flow.title;
    case 'bars': return c.bars.title;
    case 'line': return c.line!.title;
    case 'donut': return c.donut!.title;
    case 'compare': return c.compare!.title;
    case 'counters': return c.counters!.title;
    case 'route': return c.route!.title;
    case 'checklist': return c.checklist!.title;
    default: return null;
  }
};

/** Sound-effect cues for a scene, in frames relative to the scene start. */
export const sceneCues = (ctx: SceneCtx): SfxCue[] => {
  const {c, fpb, spec} = ctx;
  const B = (b: number) => Math.round(fpb * b);
  const cues: SfxCue[] = [];
  const title = sceneTitle(ctx);
  if (title) kineticWordFrames(title, 0, 2).forEach((f, i) => cues.push({sfx: popFx(i), frame: f, volume: 0.45}));
  switch (spec.kind) {
    case 'hook':
      kineticWordFrames(c.hook, 2, 3).forEach((f, i) => cues.push({sfx: popFx(i), frame: f, volume: 0.6}));
      [0, 1, 2].forEach((i) => cues.push({sfx: popFx(i + 1), frame: B(1 + i * 0.5)}));
      break;
    case 'chat':
      (({start, gap, typing}) => chatFrames(c.chat!.messages, start, gap, typing))(chatTiming(ctx)).forEach((f) => cues.push({sfx: 'ding', frame: f, volume: 0.7}));
      break;
    case 'terminal':
      terminalTiming(c.terminal!.lines, B(0.5), 0.7, 4).forEach((tm, i) => {
        const l = c.terminal!.lines[i];
        if (l.type === 'cmd' || !l.type) cues.push(...typingCues(l.text, tm.from, 0.7, 0.5).filter((_, k) => k % 2 === 0));
        else cues.push({sfx: 'pop-2', frame: tm.from, volume: 0.5});
      });
      break;
    case 'app':
      c.app!.rows.forEach((_, i) => cues.push({sfx: popFx(i), frame: B(0.4 + i * 0.4)}));
      break;
    case 'step':
      cues.push({sfx: 'pop-2', frame: B(0.5)}, {sfx: 'pop-1', frame: B(1), volume: 0.6});
      break;
    case 'flow':
      c.flow.nodes.forEach((_, i) => cues.push({sfx: popFx(i), frame: B(0.4) + i * B(0.45)}));
      break;
    case 'bars':
      cues.push({sfx: 'rise', frame: B(0.6), volume: 0.7}, ...tickCues(B(0.6), B(0.6) + B(1.1) + (c.bars.data.length - 1) * B(0.3), 3, 0.4));
      break;
    case 'line':
      cues.push({sfx: 'rise', frame: B(0.6), volume: 0.7});
      break;
    case 'donut':
      cues.push({sfx: 'rise', frame: B(0.5), volume: 0.7}, ...tickCues(B(0.5), B(2.1), 3, 0.4));
      break;
    case 'compare':
      cues.push({sfx: 'rise-short', frame: B(0.5), volume: 0.7}, {sfx: 'rise-short', frame: B(1.2), volume: 0.7});
      break;
    case 'counters':
      c.counters!.items.forEach((_, i) => cues.push(...tickCues(B(0.5 + i * 0.4), B(0.5 + i * 0.4) + B(1.2), 3, 0.45)));
      break;
    case 'route':
      cues.push({sfx: 'rise', frame: B(0.4), volume: 0.6});
      c.route!.stations.forEach((_, i) => cues.push({sfx: popFx(i), frame: B(0.4) + Math.round((B(1.8) * i) / Math.max(1, c.route!.stations.length - 1)), volume: 0.6}));
      break;
    case 'checklist':
      c.checklist!.items.forEach((_, i) => cues.push({sfx: popFx(i), frame: B(0.5 + i * 0.4)}));
      break;
    case 'gallery':
      c.gallery!.images.forEach((_, i) => cues.push({sfx: popFx(i), frame: B(0.4 + i * 0.5)}));
      break;
    case 'statement':
      cues.push({sfx: 'pop-2', frame: B(0.4)}, {sfx: 'rise-short', frame: B(0.4), volume: 0.5}, {sfx: 'pop-1', frame: B(1), volume: 0.6});
      break;
    case 'doodle':
      c.doodles![spec.doodle ?? 0].items.forEach((it, i) => {
        const f = B(it.at ?? 0.25 + i * 0.3);
        if (it.type === 'stamp') cues.push({sfx: 'pop-2', frame: f, volume: 0.9});
        else if (it.type === 'bubble') cues.push({sfx: 'ding', frame: f, volume: 0.6});
        else if (it.type === 'figure' || it.type === 'prop') cues.push({sfx: popFx(i), frame: f, volume: 0.7});
      });
      break;
    case 'takeaway':
      kineticWordFrames(c.takeaway.text, 2, 3).forEach((f, i) => cues.push({sfx: popFx(i), frame: f, volume: 0.5}));
      cues.push({sfx: 'success', frame: B(1)});
      break;
  }
  return cues;
};
