/**
 * "Editorial" video style (Dec 2026, from the owner's style references):
 * one clean app-window card per beat, headlines that mix a bold sans with an
 * italic-serif accent word, a thin segmented progress bar with a mono label,
 * soft blur-in motion and lots of empty space.
 */
import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  AnimatedBarChart, AnimatedLineChart, BarLabels, ChatThread, CountUp, DonutRing, DoodleStage, FlowDiagram, Icon, KitTheme, RouteMap,
  TerminalTyping, layoutFlow, progress,
} from '../kit';
import {chatTiming, SceneCtx} from './scenes';
import type {SceneKind} from './types';

const W = 952; // safe-zone width
const PAD = 36; // window padding
const INNER = W - PAD * 2;

// ------------------------------------------------------------------ motion
/** Soft entrance: rise + blur-in + slight scale, settles without bounce. */
export const useSoftIn = (start: number, stiffness = 150) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config: {damping: 24, stiffness, mass: 0.9}});
};
export const softStyle = (p: number, rise = 40): React.CSSProperties => ({
  opacity: interpolate(p, [0, 0.6], [0, 1], {extrapolateRight: 'clamp'}),
  transform: `translateY(${(1 - p) * rise}px) scale(${0.97 + 0.03 * p})`,
  filter: `blur(${Math.max(0, (1 - p) * 14).toFixed(2)}px)`,
});

const Soft: React.FC<{start: number; rise?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({start, rise, style, children}) => {
  const p = useSoftIn(start);
  return <div style={{...softStyle(p, rise), ...style}}>{children}</div>;
};

// ------------------------------------------------------------------ type
/**
 * Headline text: plain words in the bold display font, *starred* words in the
 * theme's italic serif and accent colour. Words blur in one after another.
 */
export const EdText: React.FC<{t: KitTheme; text: string; size: number; start?: number; stagger?: number; align?: 'left' | 'center'; color?: string}> = ({
  t, text, size, start = 0, stagger = 2, align = 'left', color,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words: {w: string; accent: boolean; tail?: string}[] = [];
  text.split(/(\*[^*]+\*)/).forEach((part) => {
    const accent = part.startsWith('*') && part.endsWith('*') && part.length > 2;
    (accent ? part.slice(1, -1) : part).split(/\s+/).filter(Boolean).forEach((w) => {
      const prev = words[words.length - 1];
      if (prev && /^[.,!?;:]+/.test(w) && !/^\s/.test(part)) {
        const m = w.match(/^[.,!?;:]+/)![0];
        prev.tail = (prev.tail ?? '') + m;
        if (w.length > m.length) words.push({w: w.slice(m.length), accent});
      } else words.push({w, accent});
    });
  });
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: size * 0.26, rowGap: 0, lineHeight: 1.08}}>
      {words.map((x, i) => {
        const p = spring({frame: frame - start - i * stagger, fps, config: {damping: 22, stiffness: 160}});
        return (
          <span key={i} style={{
            ...softStyle(p, size * 0.35),
            fontFamily: x.accent ? t.serif : t.display,
            fontStyle: x.accent ? 'italic' : 'normal',
            fontWeight: x.accent ? (t.name === 'property' ? 600 : 400) : 700,
            fontSize: x.accent && t.name === 'digital' ? size * 1.12 : size,
            letterSpacing: x.accent ? 0 : t.name === 'digital' ? -size * 0.03 : -size * 0.01,
            color: x.accent ? t.accent : color ?? t.text,
            display: 'inline-block',
          }}>
            {x.w}
            {x.tail ? <span style={{fontFamily: t.display, fontStyle: 'normal', fontWeight: 700, color: color ?? t.text}}>{x.tail}</span> : null}
          </span>
        );
      })}
    </div>
  );
};

/** Small uppercase mono label with a leading rule: "— BEHIND THE SCENES". */
export const MonoLabel: React.FC<{t: KitTheme; text: string; color?: string; size?: number}> = ({t, text, color, size = 24}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: t.mono, fontWeight: 700, fontSize: size, letterSpacing: 3, textTransform: 'uppercase', color: color ?? t.accent}}>
    <div style={{width: 34, height: 2, background: color ?? t.accent}} />
    {text}
  </div>
);

const Tag: React.FC<{t: KitTheme; text: string; dark?: boolean}> = ({t, text, dark}) => (
  <div style={{fontFamily: t.mono, fontWeight: 700, fontSize: 20, letterSpacing: 1.5, textTransform: 'uppercase', padding: '6px 14px', borderRadius: 999,
    color: dark ? '#FFFFFF' : t.accent, background: dark ? t.accent : `${t.accent}14`, border: `1px solid ${t.accent}33`, whiteSpace: 'nowrap'}}>
    {text}
  </div>
);

// ------------------------------------------------------------------ window card
/** App-window card: traffic-light dots, title, tag pill; blurs in and rises. */
export const Window: React.FC<{t: KitTheme; title: string; tag?: string; icon?: string; start?: number; width?: number; children: React.ReactNode; pad?: number}> = ({
  t, title, tag, icon, start = 0, width = W, children, pad = PAD,
}) => {
  const p = useSoftIn(start, 140);
  return (
    <div style={{...softStyle(p, 70), width, background: '#FFFFFF', border: '1px solid #E4E4E7', borderRadius: 28,
      boxShadow: t.name === 'digital' ? '0 30px 80px rgba(15,23,42,0.12), 0 2px 6px rgba(15,23,42,0.05)' : '0 30px 80px rgba(41,37,36,0.10), 0 2px 6px rgba(41,37,36,0.05)', overflow: 'hidden'}}>
      <div style={{height: 72, display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px', borderBottom: '1px solid #F0F0F2', background: t.name === 'digital' ? '#FAFAFB' : '#FBFAF8'}}>
        <div style={{display: 'flex', gap: 9}}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 15, height: 15, borderRadius: 8, background: c}} />)}
        </div>
        {icon ? <Icon name={icon} size={30} color={t.accent} strokeWidth={2.2} style={{marginLeft: 6}} /> : null}
        <div style={{flex: 1, fontFamily: t.body, fontWeight: 600, fontSize: 27, color: '#3F3F46', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', marginLeft: icon ? 0 : 6}}>{title}</div>
        {tag ? <Tag t={t} text={tag} /> : null}
      </div>
      <div style={{padding: pad}}>{children}</div>
    </div>
  );
};

/** Headline + window, stacked from the top of the scene area (below the progress bar). */
const EdFrame: React.FC<{ctx: SceneCtx; title: string; children: React.ReactNode; gap?: number}> = ({ctx, title, children, gap = 44}) => (
  <div style={{position: 'absolute', inset: 0, top: CHROME_H + 20, bottom: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap}}>
    <EdText t={ctx.t} text={title} size={74} start={0} />
    {children}
  </div>
);

export const CHROME_H = 92;

// ------------------------------------------------------------------ row helpers
const B = (ctx: SceneCtx, b: number) => Math.round(ctx.fpb * b);

const Row: React.FC<{t: KitTheme; start: number; children: React.ReactNode; strong?: boolean; style?: React.CSSProperties}> = ({t, start, children, strong, style}) => (
  <Soft start={start} rise={24} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, padding: '22px 26px', borderRadius: 18,
    background: strong ? t.accent : t.name === 'digital' ? '#F8FAFC' : '#F6F5F1', border: `1px solid ${strong ? t.accent : '#ECECEF'}`, ...style}}>
    {children}
  </Soft>
);

const AppTile: React.FC<{t: KitTheme; icon: string; size?: number; hue?: 'accent' | 'pop' | 'plain'}> = ({t, icon, size = 120, hue = 'plain'}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.28, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: hue === 'accent' ? t.accent : hue === 'pop' ? t.pop : '#FFFFFF', border: hue === 'plain' ? '1px solid #E4E4E7' : 'none',
    boxShadow: '0 14px 34px rgba(15,23,42,0.12)'}}>
    <Icon name={icon} size={size * 0.5} color={hue === 'plain' ? t.accent : '#FFFFFF'} strokeWidth={2} />
  </div>
);

// ------------------------------------------------------------------ scenes
const Hook: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const frame = useCurrentFrame();
  const icons = c.hookIcons ?? ['sparkle', 'bolt', 'chat'];
  return (
    <div style={{position: 'absolute', inset: 0, top: CHROME_H, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40}}>
      <Soft start={0}><MonoLabel t={t} text={c.kicker} /></Soft>
      <EdText t={t} text={c.hook} size={120} start={2} stagger={3} />
      <div style={{display: 'flex', gap: 26, marginTop: 10}}>
        {icons.map((ic, i) => (
          <Soft key={ic} start={B(ctx, 0.8 + i * 0.35)} style={{transform: `translateY(${Math.sin((frame + i * 11) / 14) * 8}px)`}}>
            <AppTile t={t} icon={ic} hue={i === 1 ? 'accent' : 'plain'} size={128} />
          </Soft>
        ))}
      </div>
    </div>
  );
};

const Statement: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, spec} = ctx;
  const st = c.statements![spec.stmt ?? 0];
  if (!st.big && !st.body && !st.image) {
    // a question or one-liner: big type, one icon tile
    return (
      <div style={{position: 'absolute', inset: 0, top: CHROME_H, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 44}}>
        {st.icon ? <Soft start={B(ctx, 0.3)}><AppTile t={t} icon={st.icon} hue="accent" size={136} /></Soft> : null}
        <EdText t={t} text={st.title} size={104} start={2} stagger={3} />
      </div>
    );
  }
  return (
    <EdFrame ctx={ctx} title={st.title}>
      <Window t={t} title={c.kicker} tag={st.icon ? undefined : 'NOTE'} icon={st.icon} start={B(ctx, 0.3)}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
          {st.big ? (
            <Soft start={B(ctx, 0.5)}>
              <div style={{fontFamily: t.display, fontWeight: 800, fontSize: Math.min(240, 1080 / Math.max(3, st.big.length)), lineHeight: 0.95, color: t.accent, letterSpacing: -4}}>{st.big}</div>
            </Soft>
          ) : null}
          {st.image ? <Img src={staticFile(st.image)} style={{width: '100%', borderRadius: 16}} /> : null}
          {st.body ? (
            <Soft start={B(ctx, 0.9)}>
              <div style={{fontFamily: t.body, fontSize: 44, lineHeight: 1.3, color: t.secondary, fontWeight: 500}}>{st.body}</div>
            </Soft>
          ) : null}
        </div>
      </Window>
    </EdFrame>
  );
};

const Counters: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const k = c.counters!;
  return (
    <EdFrame ctx={ctx} title={k.title}>
      <Window t={t} title="Dashboard" tag={k.note ?? 'Data'} icon="chart" start={B(ctx, 0.2)}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {k.items.map((it, i) => {
            const s = B(ctx, 0.5 + i * 0.4);
            return (
              <Row key={i} t={t} start={s} style={{padding: '26px 30px'}}>
                <div style={{fontFamily: t.body, fontSize: 36, fontWeight: 600, color: t.secondary}}>{it.label}</div>
                <CountUp to={it.to} prefix={it.prefix} suffix={it.suffix} decimals={it.decimals} start={s} duration={B(ctx, 1.2)}
                  style={{fontFamily: t.display, fontWeight: 800, fontSize: k.items.length === 1 ? 96 : 76, color: t.accent, lineHeight: 1}} />
              </Row>
            );
          })}
        </div>
      </Window>
    </EdFrame>
  );
};

const Compare: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const frame = useCurrentFrame();
  const cmp = c.compare!;
  const max = Math.max(cmp.before.value, cmp.after.value);
  const rows = [{...cmp.before, color: '#A1A1AA', start: B(ctx, 0.5)}, {...cmp.after, color: t.accent, start: B(ctx, 1.2)}];
  return (
    <EdFrame ctx={ctx} title={cmp.title}>
      <Window t={t} title="Comparison" tag={cmp.note ?? 'Data'} icon="chart" start={B(ctx, 0.2)}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 40, padding: '10px 0'}}>
          {rows.map((r, i) => {
            const p = progress(frame, r.start, B(ctx, 0.9));
            return (
              <div key={i} style={{display: 'flex', flexDirection: 'column', gap: 14, opacity: Math.min(1, p * 3)}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                  <span style={{fontFamily: t.body, fontSize: 36, fontWeight: 600, color: t.secondary}}>{r.label}</span>
                  <span style={{fontFamily: t.display, fontSize: 68, fontWeight: 800, color: i === 1 ? t.accent : t.text}}>{r.text}</span>
                </div>
                <div style={{height: 34, borderRadius: 17, background: t.name === 'digital' ? '#F1F5F9' : '#EFEDE7', overflow: 'hidden'}}>
                  <div style={{height: '100%', width: `${(r.value / max) * 100 * p}%`, background: r.color, borderRadius: 17}} />
                </div>
              </div>
            );
          })}
        </div>
      </Window>
    </EdFrame>
  );
};

const Flow: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const n = c.flow.nodes.length;
  const h = Math.min(760, 90 + n * 160);
  const {nodes, edges} = layoutFlow(c.flow.nodes, INNER, h, 'column');
  return (
    <EdFrame ctx={ctx} title={c.flow.title}>
      <Window t={t} title="How it works" tag={`${n} steps`} icon="branch" start={B(ctx, 0.1)}>
        <FlowDiagram theme={t} nodes={nodes} edges={edges} start={B(ctx, 0.4)} stagger={B(ctx, 0.45)} width={INNER} height={h} nodeWidth={600} fontSize={34} />
      </Window>
    </EdFrame>
  );
};

const Route: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const r = c.route!;
  return (
    <EdFrame ctx={ctx} title={r.title}>
      <Window t={t} title={r.lineName} tag={r.note ?? 'Map'} icon="train" start={B(ctx, 0.1)} pad={20}>
        <RouteMap theme={t} stations={r.stations} lineName={r.lineName} lineColor={r.lineColor} start={B(ctx, 0.4)} duration={B(ctx, 1.8)} width={INNER + 32} height={700} />
      </Window>
    </EdFrame>
  );
};

const App: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const app = c.app!;
  return (
    <EdFrame ctx={ctx} title={app.title}>
      <Window t={t} title={app.screen} tag={app.note} icon="calc" start={B(ctx, 0.1)}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {app.rows.map((r, i) => (
            <Row key={i} t={t} start={B(ctx, 0.4 + i * 0.4)} strong={r.strong}>
              <div style={{fontFamily: t.body, fontSize: 32, fontWeight: 600, color: r.strong ? '#FFFFFFD9' : t.secondary}}>{r.label}</div>
              <div style={{fontFamily: t.display, fontSize: 46, fontWeight: 800, color: r.strong ? '#FFFFFF' : t.text}}>{r.value}</div>
            </Row>
          ))}
        </div>
      </Window>
    </EdFrame>
  );
};

const Bars: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const b = c.bars;
  return (
    <EdFrame ctx={ctx} title={b.title}>
      <Window t={t} title="Chart" tag={b.note ?? 'Data'} icon="chart" start={B(ctx, 0.1)}>
        <AnimatedBarChart theme={t} data={b.data} start={B(ctx, 0.6)} stagger={B(ctx, 0.3)} grow={B(ctx, 1.1)} width={INNER} height={560} labelSize={38} />
        <BarLabels theme={t} labels={b.data.map((d) => d.label)} width={INNER} size={30} />
      </Window>
    </EdFrame>
  );
};

const Line: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const l = c.line!;
  return (
    <EdFrame ctx={ctx} title={l.title}>
      <Window t={t} title="Trend" tag={l.note ?? 'Data'} icon="line" start={B(ctx, 0.1)}>
        <AnimatedLineChart theme={t} points={l.points} labels={l.labels} valuePrefix={l.prefix} valueSuffix={l.suffix} start={B(ctx, 0.6)} duration={B(ctx, 1.7)} width={INNER} height={560} />
      </Window>
    </EdFrame>
  );
};

const Donut: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const d = c.donut!;
  return (
    <EdFrame ctx={ctx} title={d.title}>
      <Window t={t} title="Breakdown" tag={d.note ?? 'Data'} icon="chart" start={B(ctx, 0.1)}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <DonutRing theme={t} segments={d.segments} start={B(ctx, 0.5)} duration={B(ctx, 1.6)} size={480} thickness={70}>
            <CountUp {...d.center} start={B(ctx, 0.5)} duration={B(ctx, 1.6)} style={{fontFamily: t.display, fontWeight: 800, fontSize: 80, color: t.text}} />
            <div style={{fontFamily: t.body, fontSize: 26, color: t.secondary, fontWeight: 600, maxWidth: 280}}>{d.centerLabel}</div>
          </DonutRing>
        </div>
      </Window>
    </EdFrame>
  );
};

const Check: React.FC<{t: KitTheme; no: boolean; p: number}> = ({t, no, p}) => (
  <div style={{width: 56, height: 56, borderRadius: 28, flexShrink: 0, background: no ? '#E4E4E7' : t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * p})`}}>
    <svg width={30} height={30} viewBox="0 0 24 24"><path d={no ? 'M6 6l12 12M18 6L6 18' : 'M4 12l5 5L20 6'} fill="none" stroke={no ? '#71717A' : '#FFFFFF'} strokeWidth={3.2} strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /></svg>
  </div>
);

const Checklist: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const frame = useCurrentFrame();
  const k = c.checklist!;
  return (
    <EdFrame ctx={ctx} title={k.title}>
      <Window t={t} title="Checklist" tag={`${k.items.length} items`} icon="list" start={B(ctx, 0.1)}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 30, padding: '6px 0'}}>
          {k.items.map((it, i) => {
            const s = B(ctx, 0.5 + i * 0.4);
            const no = it.startsWith('✗ ');
            return (
              <Soft key={i} start={s} rise={20} style={{display: 'flex', alignItems: 'center', gap: 24}}>
                <Check t={t} no={no} p={progress(frame, s + 3, 9)} />
                <div style={{fontFamily: t.body, fontSize: 44, fontWeight: 600, lineHeight: 1.2, color: no ? '#71717A' : t.text, }}>{no ? it.slice(2) : it}</div>
              </Soft>
            );
          })}
        </div>
      </Window>
    </EdFrame>
  );
};

const Step: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, spec} = ctx;
  const i = spec.step ?? 0;
  const step = c.steps![i];
  const n = c.steps!.length;
  return (
    <div style={{position: 'absolute', inset: 0, top: CHROME_H, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40}}>
      <Soft start={0}><MonoLabel t={t} text={`${c.stepLabel ?? 'Step'} ${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`} /></Soft>
      <EdText t={t} text={step.title.includes('*') ? step.title : step.title.replace(/(\S+)$/, '*$1*')} size={96} start={2} stagger={3} />
      {step.doodle ? (
        <DoodleStage t={t} spec={step.doodle} fpb={ctx.fpb} width={W} height={Math.round((W * 640) / 952)} viewH={640} />
      ) : (
      <Window t={t} title={c.kicker} tag={`Step ${i + 1}`} icon={step.icon} start={B(ctx, 0.5)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
          <AppTile t={t} icon={step.icon ?? 'sparkle'} hue="accent" size={110} />
          <div style={{flex: 1, fontFamily: t.body, fontSize: 40, lineHeight: 1.3, color: t.secondary, fontWeight: 500}}>{step.detail}</div>
        </div>
      </Window>
      )}
    </div>
  );
};

const Chat: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const chat = c.chat!;
  const frame = useCurrentFrame();
  const caret = Math.floor(frame / 8) % 2 === 0;
  return (
    <EdFrame ctx={ctx} title={chat.title}>
      <Window t={t} title={chat.app ?? 'Chat'} tag="Chat" icon="chat" start={B(ctx, 0.1)}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, minHeight: 520}}>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
            <ChatThread theme={t} messages={chat.messages} {...chatTiming(ctx)} fontSize={32} botName={chat.app ?? 'AI'} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, border: '1px solid #E4E4E7', borderRadius: 22, padding: '18px 22px', background: '#FAFAFA'}}>
            <div style={{flex: 1, fontFamily: t.body, fontSize: 28, color: '#A1A1AA'}}>Reply…{caret ? '|' : ''}</div>
            <div style={{width: 52, height: 52, borderRadius: 26, background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width={26} height={26} viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="#FFFFFF" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </div>
      </Window>
    </EdFrame>
  );
};

const Terminal: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  return (
    <EdFrame ctx={ctx} title={c.terminal!.title}>
      <Soft start={B(ctx, 0.1)}>
        <TerminalTyping theme={t} lines={c.terminal!.lines} start={B(ctx, 0.5)} framesPerChar={0.7} pause={4} width={W} height={560} fontSize={31} title="cloud session" />
      </Soft>
    </EdFrame>
  );
};

const Gallery: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const g = c.gallery!;
  const n = g.images.length;
  const w = (INNER - (n - 1) * 18) / n;
  return (
    <EdFrame ctx={ctx} title={g.title}>
      <Window t={t} title="Posts" tag={`${n} files`} icon="folder" start={B(ctx, 0.1)}>
        <div style={{display: 'flex', gap: 18}}>
          {g.images.map((im, i) => (
            <Soft key={i} start={B(ctx, 0.4 + i * 0.4)} style={{width: w}}>
              <div style={{borderRadius: 16, overflow: 'hidden', border: '1px solid #E4E4E7', background: '#F4F4F5', height: w * 1.6}}>
                <Img src={staticFile(im.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} />
              </div>
              {im.label ? <div style={{fontFamily: t.mono, fontSize: 20, color: t.secondary, marginTop: 10, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{im.label.toLowerCase().replace(/\s+/g, '-')}.mp4</div> : null}
            </Soft>
          ))}
        </div>
      </Window>
    </EdFrame>
  );
};

const Takeaway: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c} = ctx;
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 12) * 6;
  return (
    <div style={{position: 'absolute', inset: 0, top: CHROME_H, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 48}}>
      <EdText t={t} text={c.takeaway.text} size={96} start={2} stagger={3} align="center" />
      {c.takeaway.doodle ? <DoodleStage t={t} spec={c.takeaway.doodle} fpb={ctx.fpb} width={W} height={Math.round((W * 360) / 952)} viewH={360} /> : null}
      {/* speech-bubble CTA */}
      <Soft start={B(ctx, 1)} style={{transform: `translateY(${bob}px)`}}>
        <div style={{position: 'relative', background: t.accent, borderRadius: 30, padding: '30px 56px', boxShadow: '0 24px 60px rgba(15,23,42,0.18)'}}>
          <div style={{fontFamily: t.display, fontWeight: 800, fontSize: 64, color: '#FFFFFF', letterSpacing: 1}}>{c.takeaway.cta}</div>
          <div style={{position: 'absolute', left: 70, bottom: -26, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `28px solid ${t.accent}`}} />
        </div>
      </Soft>
      {c.footnote ? (
        <div style={{marginTop: 10, maxWidth: 900, fontFamily: t.mono, fontSize: 21, color: t.secondary, lineHeight: 1.45, textAlign: 'center',
          opacity: progress(frame, B(ctx, 1), 10)}}>
          {c.footnote}
        </div>
      ) : null}
    </div>
  );
};

/** Line-art cartoon scene: stick figures, props, stamps and arrows act out the line being said. */
const Doodle: React.FC<{ctx: SceneCtx}> = ({ctx}) => {
  const {t, c, spec, fpb} = ctx;
  const d = c.doodles![spec.doodle ?? 0];
  return (
    <div style={{position: 'absolute', inset: 0, top: CHROME_H + 10, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10}}>
      <div style={{alignSelf: 'stretch'}}><EdText t={t} text={d.title} size={d.big ? 104 : 74} start={0} stagger={d.big ? 3 : 2} /></div>
      <DoodleStage t={t} spec={d} fpb={fpb} width={W} height={Math.round((W * 820) / 952)} />
    </div>
  );
};

export const EDITORIAL_SCENES: Record<SceneKind, React.FC<{ctx: SceneCtx}>> = {
  doodle: Doodle,
  hook: Hook, statement: Statement, counters: Counters, compare: Compare, flow: Flow, route: Route, app: App, bars: Bars, line: Line,
  donut: Donut, checklist: Checklist, step: Step, chat: Chat, terminal: Terminal, gallery: Gallery, takeaway: Takeaway,
};

// ------------------------------------------------------------------ chrome
/** Thin segmented progress bar + mono chapter label across the top of the safe zone. */
export const EdChrome: React.FC<{t: KitTheme; chapters: string[]; current: number; changedAt: number; width: number}> = ({t, chapters, current, changedAt, width}) => {
  const frame = useCurrentFrame();
  const fill = progress(frame, changedAt, 14);
  const n = chapters.length;
  return (
    <div style={{width, display: 'flex', flexDirection: 'column', gap: 16}}>
      <div style={{display: 'flex', gap: 8}}>
        {chapters.map((_, i) => (
          <div key={i} style={{flex: 1, height: 5, borderRadius: 3, background: t.name === 'digital' ? '#E2E8F0' : '#E4E1D8', overflow: 'hidden'}}>
            <div style={{height: '100%', borderRadius: 3, background: t.accent, width: `${i < current ? 100 : i === current ? fill * 100 : 0}%`}} />
          </div>
        ))}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: t.mono, fontWeight: 700, fontSize: 22, letterSpacing: 2.5, textTransform: 'uppercase'}}>
        <span style={{color: '#FFFFFF', background: t.accent, borderRadius: 8, padding: '4px 10px'}}>{String(current + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <span style={{color: t.secondary, opacity: interpolate(fill, [0, 1], [0.3, 1])}}>{chapters[current]}</span>
      </div>
    </div>
  );
};

/** Small mono source line at the bottom-left of the safe zone ("bnm.gov.my · 5 Nov 2026"). */
export const SourceLine: React.FC<{t: KitTheme; text: string; start: number}> = ({t, text, start}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{fontFamily: t.mono, fontSize: 21, color: t.secondary, opacity: 0.85 * progress(frame, start + 6, 10), letterSpacing: 0.5, maxWidth: 640,
      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
      {text}
    </div>
  );
};
