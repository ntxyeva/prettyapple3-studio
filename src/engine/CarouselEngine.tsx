import React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {Watermark} from '../components';
import {getTheme, SAFE_ZONE, SLIDE} from '../theme';
import {
  AnimatedBarChart, AccentVariant, Background, BarLabels, DonutRing, FloatingLayer, FlowDiagram, Icon, IconBadge, KineticText, KitTheme, RouteMap, kitTheme, layoutFlow,
} from '../kit';
import type {CarouselContent, CarouselTemplateDef, SlideContent} from './types';

/**
 * Slides are registered as 241-frame compositions (not 1-frame Stills) so that <Freeze frame={240}>
 * is not clamped: `remotion still` renders frame 0, which shows every animation in its final state.
 */
export const SLIDE_FRAMES = 241;

export type SlideEngineProps = {template: CarouselTemplateDef; content: CarouselContent; index: number; accentVariant?: AccentVariant};

const INNER = {w: SLIDE.width - SAFE_ZONE.left - SAFE_ZONE.right, h: SLIDE.height - SAFE_ZONE.top - SAFE_ZONE.bottom}; // 952 x 830
const BODY = 44; // minimum body text size on slides

const Body: React.FC<{t: KitTheme; children: React.ReactNode; style?: React.CSSProperties}> = ({t, children, style}) => (
  <div style={{fontFamily: t.body, fontSize: BODY, lineHeight: 1.28, color: t.secondary, fontWeight: 500, ...style}}>{children}</div>
);

const Title: React.FC<{t: KitTheme; text: string; size?: number; color?: string}> = ({t, text, size = 64, color}) => (
  <KineticText theme={t} text={text} fontSize={size} start={0} stagger={0} color={color} lineHeight={1.05} />
);

const card = (t: KitTheme): React.CSSProperties => ({
  background: t.name === 'digital' ? '#FFFFFF' : '#FFFFFF',
  border: t.card.border,
  boxShadow: t.card.boxShadow,
  borderRadius: t.card.radius,
});

/** One layout per slide type. Every slide in a carousel should use a different one. */
const SlideBody: React.FC<{t: KitTheme; s: SlideContent; titleColor?: string; hideTitle?: boolean; w?: number; compact?: boolean}> = ({t, s, titleColor, hideTitle, w = 900, compact}) => {
  const title = hideTitle ? null : <Title t={t} text={s.title} color={titleColor} />;
  switch (s.layout) {
    case 'hook':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 30, justifyContent: 'center', height: '100%'}}>
          <div style={{display: 'flex'}}>
            <div style={{fontFamily: t.body, fontWeight: 800, fontSize: 30, letterSpacing: t.name === 'digital' ? 0.5 : 3, textTransform: 'uppercase',
              color: t.name === 'digital' ? '#FFFFFF' : t.accent, background: t.name === 'digital' ? t.accent : 'transparent',
              border: t.name === 'digital' ? '2px solid #09090B' : `1.5px solid ${t.accent}`, borderRadius: 999, padding: '10px 24px'}}>{s.kicker}</div>
          </div>
          <KineticText theme={t} text={s.title} fontSize={92} start={0} stagger={0} color={titleColor} lineHeight={1.02} />
          {s.sub ? <Body t={t}>{s.sub}</Body> : null}
        </div>
      );
    case 'big-number':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {title}
          <div style={{fontFamily: t.display, fontWeight: 800, fontSize: 210, lineHeight: 1, color: t.accent, letterSpacing: -4}}>{s.value}</div>
          <Body t={t}>{s.caption}</Body>
        </div>
      );
    case 'comparison':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 30}}>
          {title}
          <div style={{display: 'flex', alignItems: 'stretch', gap: 22}}>
            {[s.left, s.right].map((side, i) => (
              <div key={i} style={{...card(t), flex: 1, padding: 28, display: 'flex', flexDirection: 'column', gap: 10, background: i ? t.accent : card(t).background}}>
                <div style={{fontFamily: t.body, fontWeight: 700, fontSize: 36, color: i ? '#FFFFFFCC' : t.secondary}}>{side.label}</div>
                <div style={{fontFamily: t.display, fontWeight: 800, fontSize: 76, color: i ? '#FFFFFF' : t.text, lineHeight: 1}}>{side.value}</div>
              </div>
            ))}
          </div>
          {s.caption ? <Body t={t}>{s.caption}</Body> : null}
        </div>
      );
    case 'step-list':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
          {title}
          {s.steps.map((st, i) => (
            <div key={i} style={{display: 'flex', gap: 22, alignItems: 'flex-start'}}>
              <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: t.name === 'digital' ? 14 : 32, background: i % 2 ? t.pop : t.accent,
                color: t.name === 'digital' && i % 2 ? '#09090B' : '#FFFFFF', fontFamily: t.display, fontWeight: 800, fontSize: 36,
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: t.name === 'digital' ? '2px solid #09090B' : 'none'}}>{i + 1}</div>
              <Body t={t} style={{color: t.text}}>{st}</Body>
            </div>
          ))}
        </div>
      );
    case 'chart':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {title}
          <AnimatedBarChart theme={t} data={s.data} start={0} width={w} height={compact ? 290 : 400} labelSize={40} />
          <BarLabels theme={t} labels={s.data.map((d) => d.label)} width={w} size={BODY} />
          {s.caption ? <Body t={t} style={{fontSize: 44}}>{s.caption}</Body> : null}
        </div>
      );
    case 'flow': {
      const h = 140 + (s.nodes.length - 1) * 150;
      const {nodes, edges} = layoutFlow(s.nodes, w, h, 'zigzag');
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {title}
          <FlowDiagram theme={t} nodes={nodes} edges={edges} start={0} stagger={0} width={w} height={h} nodeWidth={Math.round(w * 0.53)} fontSize={BODY} />
        </div>
      );
    }
    case 'quote':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
          {title}
          <div style={{...card(t), padding: '40px 40px 36px', position: 'relative', marginTop: 40}}>
            <div style={{position: 'absolute', top: -46, left: 26, fontFamily: t.display, fontSize: 160, lineHeight: 1, color: t.accent}}>“</div>
            <div style={{fontFamily: t.body, fontWeight: 700, fontSize: 52, lineHeight: 1.25, color: t.text}}>{s.quote}</div>
          </div>
          {s.caption ? <Body t={t}>{s.caption}</Body> : null}
        </div>
      );
    case 'checklist':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
          {title}
          {s.items.map((it, i) => (
            <div key={i} style={{display: 'flex', gap: 20, alignItems: 'center'}}>
              <div style={{width: 58, height: 58, flexShrink: 0, borderRadius: 14, background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: t.name === 'digital' ? '2px solid #09090B' : 'none'}}>
                <Icon name="check" size={38} color="#FFFFFF" strokeWidth={3} />
              </div>
              <Body t={t} style={{color: t.text}}>{it}</Body>
            </div>
          ))}
        </div>
      );
    case 'donut': {
      const palette = [t.accent, t.pop, t.name === 'digital' ? '#09090B' : '#A8A29E', '#60A5FA'];
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
          {title}
          <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
            <DonutRing theme={t} segments={s.segments} start={0} duration={1} size={400} thickness={70}>
              <div style={{fontFamily: t.display, fontWeight: 800, fontSize: Math.min(60, 220 / (s.center.length * 0.62)), color: t.text}}>{s.center}</div>
            </DonutRing>
            <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
              {s.segments.map((sg, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <div style={{width: 30, height: 30, borderRadius: 8, background: palette[i % palette.length], flexShrink: 0}} />
                  <Body t={t} style={{color: t.text}}>{sg.label}</Body>
                </div>
              ))}
            </div>
          </div>
          {s.caption ? <Body t={t}>{s.caption}</Body> : null}
        </div>
      );
    }
    case 'route':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          {title}
          <RouteMap theme={t} stations={s.stations} lineName={s.lineName} start={0} duration={1} width={w} height={470} />
          {s.caption ? <Body t={t}>{s.caption}</Body> : null}
        </div>
      );
  }
};

/** A carousel slide (1080x1350 still). Everything is frozen at its final animation state. */
export const SlideEngine: React.FC<SlideEngineProps> = ({template, content, index, accentVariant}) => {
  const t = kitTheme(template.theme, accentVariant ?? template.accentVariant);
  const s = content.slides[index];
  const total = content.slides.length;
  const isLast = index === total - 1;
  const counter = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const style = template.style;
  const digital = t.name === 'digital';

  const header = (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <IconBadge name={digital ? 'bolt' : 'house'} size={46} bg={t.accent} fg="#FFFFFF" border={digital ? '2px solid #09090B' : 'none'} shadow="none" />
      </div>
      <div style={{fontFamily: t.body, fontWeight: 700, fontSize: 26, color: t.secondary}}>{counter}</div>
    </div>
  );

  let inner: React.ReactNode;
  if (style === 'band' && s.layout !== 'hook') {
    inner = (
      <div style={{display: 'flex', flexDirection: 'column', gap: 26, height: '100%'}}>
        {header}
        <div style={{background: t.accent, borderRadius: 24, padding: '22px 28px', border: digital ? '2px solid #09090B' : 'none', boxShadow: t.card.boxShadow}}>
          <Title t={t} text={s.title} size={58} color="#FFFFFF" />
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: 60}}><SlideBody t={t} s={s} compact={isLast && !!content.footnote} hideTitle /></div>
      </div>
    );
  } else if (style === 'numbered' && s.layout !== 'hook') {
    inner = (
      <div style={{display: 'flex', gap: 26, height: '100%'}}>
        <div style={{fontFamily: t.display, fontWeight: 800, fontSize: 120, lineHeight: 0.9, color: t.accent, width: 150, flexShrink: 0}}>
          {String(index + 1).padStart(2, '0')}
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
          <div style={{fontFamily: t.body, fontWeight: 700, fontSize: 26, color: t.secondary, marginBottom: 14}}>{counter}</div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: isLast && content.footnote ? 170 : 60}}>
            <SlideBody t={t} s={s} compact={isLast && !!content.footnote} w={INNER.w - 176} />
          </div>
        </div>
      </div>
    );
  } else if (style === 'card') {
    inner = (
      <div style={{...card(t), background: digital ? '#FFFFFF' : '#FFFFFFE6', padding: 34, height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column'}}>
        {header}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}><SlideBody t={t} s={s} compact={isLast && !!content.footnote} /></div>
      </div>
    );
  } else {
    inner = (
      <div style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
        {header}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: isLast && content.footnote ? 110 : 60}}><SlideBody t={t} s={s} compact={isLast && !!content.footnote} /></div>
      </div>
    );
  }

  return (
    <Freeze frame={240}>
      <AbsoluteFill>
        <Background theme={t} variant={template.background} seed={`${template.floatSeed}-${index}`} />
        <FloatingLayer theme={t} seed={`${template.floatSeed}-${index}`} count={6} bounds="safe" intensity={0.5} opacityScale={0.5} sizeScale={0.7} />
        <AbsoluteFill style={{padding: `${SAFE_ZONE.top}px ${SAFE_ZONE.right}px ${SAFE_ZONE.bottom}px ${SAFE_ZONE.left}px`}}>
          <div style={{width: INNER.w, height: INNER.h, position: 'relative'}}>
            {inner}
            {isLast && content.footnote ? (
              <div style={{position: 'absolute', left: 0, bottom: 44, maxWidth: 650, fontFamily: t.body, fontSize: 22, lineHeight: 1.3, color: t.secondary}}>{content.footnote}</div>
            ) : null}
          </div>
        </AbsoluteFill>
        <Watermark theme={getTheme(template.theme)} />
      </AbsoluteFill>
    </Freeze>
  );
};
