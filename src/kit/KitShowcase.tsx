import {TransitionSeries} from '@remotion/transitions';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Watermark} from '../components';
import {getTheme} from '../theme';
import {
  AnimatedBarChart, AnimatedLineChart, Background, ChatThread, CountUp, DonutRing, FloatingLayer, FlowDiagram, IconBadge, KineticText,
  PhoneMockup, ProgressSteps, RouteMap, TerminalTyping, kitTheme, layoutFlow, makeTransition,
} from '.';
import type {ThemeName} from '../theme';

const Box: React.FC<{x: number; y: number; scale?: number; children: React.ReactNode}> = ({x, y, scale = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${scale})`, transformOrigin: 'top left'}}>{children}</div>
);

/** Test composition showing every motion-kit component at once (3 seconds). */
export const KitShowcase: React.FC<{theme: ThemeName}> = ({theme: name}) => {
  const t = kitTheme(name, 0);
  const flow = layoutFlow([{label: 'Ask', icon: 'chat'}, {label: 'AI works', icon: 'robot'}, {label: 'Done', icon: 'check'}], 420, 380, 'zigzag');
  return (
    <AbsoluteFill>
      <Background theme={t} variant={name === 'digital' ? 'dots' : 'blobs'} />
      <FloatingLayer theme={t} count={12} />
      <Box x={64} y={150}>
        <KineticText theme={t} text="Every *kit* part, _moving_" fontSize={78} start={0} />
      </Box>
      <Box x={64} y={260}>
        <ProgressSteps theme={t} total={4} current={2} start={6} width={560} />
      </Box>
      <Box x={700} y={240}>
        <CountUp to={12500} prefix="RM" start={4} duration={40} style={{fontFamily: t.display, fontWeight: 800, fontSize: 56, color: t.accent}} />
      </Box>
      <Box x={64} y={340} scale={0.5}>
        <AnimatedBarChart theme={t} data={[{label: 'A', value: 3}, {label: 'B', value: 7}, {label: 'C', value: 5}]} start={8} width={900} height={560} />
      </Box>
      <Box x={560} y={340} scale={0.5}>
        <AnimatedLineChart theme={t} points={[3, 4, 3.5, 5, 6.2, 5.8, 7]} start={8} duration={40} width={900} height={520} />
      </Box>
      <Box x={64} y={660} scale={0.55}>
        <DonutRing theme={t} segments={[{value: 60}, {value: 25}, {value: 15}]} start={10} size={460} thickness={70}>
          <CountUp to={60} suffix="%" start={10} duration={36} style={{fontFamily: t.display, fontWeight: 800, fontSize: 90, color: t.text}} />
        </DonutRing>
      </Box>
      <Box x={340} y={650} scale={0.75}>
        <FlowDiagram theme={t} nodes={flow.nodes} edges={flow.edges} start={8} stagger={10} width={420} height={380} nodeWidth={260} fontSize={28} />
      </Box>
      <Box x={680} y={640} scale={0.55}>
        <IconBadge name="house" size={110} />
        <div style={{height: 16}} />
        <IconBadge label="AI" size={110} bg={t.pop} />
      </Box>
      <Box x={64} y={980} scale={0.5}>
        <PhoneMockup theme={t} width={520} height={900} appTitle="Chat">
          <ChatThread theme={t} start={4} gap={16} typing={8} messages={[{from: 'user', text: 'Summarise this PDF'}, {from: 'bot', text: '5 key points ready ✓'}]} />
        </PhoneMockup>
      </Box>
      <Box x={360} y={980} scale={0.68}>
        <TerminalTyping theme={t} start={2} lines={[{text: 'agent run plan.md', type: 'cmd'}, {text: '✓ 3 tasks done', type: 'ok'}]} width={940} height={300} />
      </Box>
      <Box x={360} y={1200} scale={0.42}>
        <RouteMap theme={t} start={6} duration={40} width={900} height={560} lineName="MRT" stations={[{name: 'Station A'}, {name: 'Station B', highlight: true}, {name: 'Station C'}]} />
      </Box>
      <Box x={760} y={1200}>
        <div style={{width: 250, height: 300, borderRadius: 18, overflow: 'hidden', position: 'relative', border: t.card.border}}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={45}>
              <AbsoluteFill style={{background: t.accent, color: '#fff', fontFamily: t.body, fontSize: 34, fontWeight: 800, alignItems: 'center', justifyContent: 'center'}}>Scene 1</AbsoluteFill>
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition {...makeTransition('glitch', 16, {width: 250, height: 300})} />
            <TransitionSeries.Sequence durationInFrames={60}>
              <AbsoluteFill style={{background: t.pop, color: '#09090B', fontFamily: t.body, fontSize: 34, fontWeight: 800, alignItems: 'center', justifyContent: 'center'}}>Scene 2</AbsoluteFill>
            </TransitionSeries.Sequence>
          </TransitionSeries>
        </div>
      </Box>
      <Watermark theme={getTheme(name)} />
    </AbsoluteFill>
  );
};
