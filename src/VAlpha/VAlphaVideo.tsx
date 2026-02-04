import React, { useMemo } from 'react';
import { AbsoluteFill, Series, interpolate, useCurrentFrame, useVideoConfig, spring, random, Easing, Audio, staticFile } from 'remotion';
import { z } from 'zod';
import '../index.css';
import { translations, TranslationSet } from '../i18n/translations';

// --- Schema ---
export const vAlphaSchema = z.object({
  locale: z.enum(['zh', 'en']).default('zh'),
});

type Props = z.infer<typeof vAlphaSchema>;

// --- 1. Premium FinTech Palette ---
const theme = {
  bg: '#050505',
  primary: '#2563EB',
  primaryGlow: '#3B82F6',
  accent: '#F59E0B',
  success: '#10B981',
  danger: '#EF4444',
  text: '#FFFFFF',
  textDim: 'rgba(255, 255, 255, 0.5)',
  grid: 'rgba(37, 99, 235, 0.15)',
  agent1: '#8B5CF6',
  agent2: '#10B981',
  agent3: '#F43F5E',
  agent4: '#F59E0B',
};

// --- 2. Visual Components ---

// 2.0 Dynamic Transition Wrapper
const DynamicTransition: React.FC<{ 
    children: React.ReactNode; 
    duration: number;
}> = ({ children, duration }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const enterProgress = spring({
        frame,
        fps,
        config: { damping: 14, stiffness: 120, mass: 0.8 }
    });
    const enterScale = interpolate(enterProgress, [0, 1], [1.5, 1]);
    const enterOpacity = interpolate(frame, [0, 5], [0, 1], { extrapolateRight: 'clamp' });

    const exitLength = 15;
    const exitStart = duration - exitLength;
    const exitProgress = interpolate(frame, [exitStart, duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.exp) });
    
    const exitScale = interpolate(exitProgress, [0, 1], [1, 3]);
    const exitOpacity = interpolate(exitProgress, [0, 0.5, 1], [1, 0.5, 0]);

    const floatScale = 1 + Math.sin(frame / 60) * 0.01;

    const scale = enterScale * floatScale * exitScale;
    const opacity = enterOpacity * exitOpacity;

    return (
        <AbsoluteFill style={{
            transform: `scale(${scale})`,
            opacity,
            transformOrigin: 'center center',
            willChange: 'transform, opacity'
        }}>
            {children}
        </AbsoluteFill>
    );
};

// 2.1 Quantum Data Field Background
const QuantumBackground: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();
    
    const particles = useMemo(() => {
        return new Array(20).fill(0).map((_, i) => ({
            x: random(i) * width,
            y: random(i + 100) * height,
            size: random(i + 200) * 3 + 1,
            speed: random(i + 300) * 1 + 0.5,
            opacity: random(i + 400) * 0.5 + 0.1
        }));
    }, [width, height]);

    const gridOffset = Math.floor((frame * 1.5) % 100);

    return (
        <AbsoluteFill style={{ background: theme.bg, overflow: 'hidden' }}>
            <AbsoluteFill style={{
                background: `radial-gradient(circle at 50% 50%, #111827 0%, #000000 100%)`
            }} />

            <AbsoluteFill style={{
                perspective: '1000px',
                transformStyle: 'preserve-3d',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    bottom: -300,
                    left: '-50%',
                    width: '200%',
                    height: '100%',
                    transform: 'rotateX(75deg)',
                    background: `
                        linear-gradient(transparent 0%, ${theme.primary}20 40%, transparent 100%),
                        linear-gradient(90deg, ${theme.grid} 1px, transparent 1px),
                        linear-gradient(${theme.grid} 1px, transparent 1px)
                    `,
                    backgroundSize: '100px 100px',
                    backgroundPosition: `0px ${gridOffset}px`,
                    maskImage: 'linear-gradient(to top, black 40%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to top, black 40%, transparent 100%)'
                }} />
            </AbsoluteFill>

            {particles.map((p, i) => {
                const y = (p.y - frame * p.speed) % height;
                const activeY = y < 0 ? y + height : y;
                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            left: p.x,
                            top: activeY,
                            width: p.size,
                            height: p.size,
                            borderRadius: '50%',
                            background: i % 3 === 0 ? theme.accent : theme.primary,
                            opacity: p.opacity * intensity,
                            boxShadow: `0 0 ${p.size * 2}px ${i % 3 === 0 ? theme.accent : theme.primary}`,
                        }}
                    />
                );
            })}

            <div style={{
                position: 'absolute',
                top: -100,
                left: '20%',
                width: '60%',
                height: 200,
                background: theme.primary,
                filter: 'blur(150px)',
                opacity: 0.2
            }} />
        </AbsoluteFill>
    );
};

// 2.2 Cyber Decode Text
const DecodeText: React.FC<{ 
    text: string; 
    className?: string; 
    style?: React.CSSProperties; 
    delay?: number;
}> = ({ text, className, style, delay = 0 }) => {
    const frame = useCurrentFrame();
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%";
    
    const progress = spring({
        frame: frame - delay,
        fps: 30,
        config: { damping: 100, stiffness: 200 }
    });

    const revealedText = text.split('').map((char, i) => {
        const charProgress = Math.max(0, Math.min(1, progress * text.length - i));
        
        if (charProgress === 1) return char;
        if (charProgress > 0) return chars[Math.floor(random(frame + i) * chars.length)];
        return '';
    }).join('');

    return <span className={className} style={style}>{revealedText}</span>;
};

// 2.2.1 Cyber Rolling Text
const RollingText: React.FC<{ 
    prefix: string;
    words: readonly string[];
    className?: string; 
    style?: React.CSSProperties; 
    delay?: number;
}> = ({ prefix, words, className, style, delay = 0 }) => {
    const frame = useCurrentFrame();
    
    const startFrame = delay;
    const interval = 10; 
    
    const activeFrame = Math.max(0, frame - startFrame);
    
    const loops = 2; 
    const totalSteps = words.length * loops;
    
    let wordIndex = Math.floor(activeFrame / interval);
    let isStopped = false;

    if (wordIndex >= totalSteps) {
        wordIndex = words.length - 1;
        isStopped = true;
    } else {
        wordIndex = wordIndex % words.length;
        isStopped = false;
    }

    const currentWord = words[wordIndex];
    
    const opacity = interpolate(frame - delay, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <span className={className} style={{ ...style, opacity, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span>{prefix}</span>
            <span style={{ 
                color: currentWord === "Alpha" ? theme.accent : theme.text, 
                fontWeight: isStopped ? '900' : 'normal',
                background: !isStopped ? 'rgba(255,255,255,0.1)' : 'transparent', 
                padding: '0 4px',
                borderRadius: 2,
                minWidth: '120px', 
                textAlign: 'center',
                textShadow: isStopped ? `0 0 20px ${theme.accent}80` : 'none',
                transform: isStopped ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.3s ease-out'
            }}>
                {currentWord}
            </span>
        </span>
    );
};

// 2.3 Holographic HUD Container
const HolographicHUD: React.FC<{ 
    children: React.ReactNode; 
    title?: string;
    width?: number;
    height?: number;
    active?: boolean;
}> = ({ children, title = "SYSTEM", width = 800, height = 500, active = true }) => {
    const frame = useCurrentFrame();
    
    return (
        <div style={{
            position: 'relative',
            width, height,
            background: 'rgba(5, 10, 20, 0.85)',
            border: `1px solid ${theme.primary}40`,
            backdropFilter: 'blur(10px)',
            boxShadow: `0 0 40px rgba(37, 99, 235, 0.1)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <div style={{ position: 'absolute', top: -1, left: -1, width: 20, height: 20, borderTop: `3px solid ${theme.primary}`, borderLeft: `3px solid ${theme.primary}` }} />
            <div style={{ position: 'absolute', top: -1, right: -1, width: 20, height: 20, borderTop: `3px solid ${theme.primary}`, borderRight: `3px solid ${theme.primary}` }} />
            <div style={{ position: 'absolute', bottom: -1, left: -1, width: 20, height: 20, borderBottom: `3px solid ${theme.primary}`, borderLeft: `3px solid ${theme.primary}` }} />
            <div style={{ position: 'absolute', bottom: -1, right: -1, width: 20, height: 20, borderBottom: `3px solid ${theme.primary}`, borderRight: `3px solid ${theme.primary}` }} />

            <div style={{
                position: 'absolute', top: -24, left: 0,
                display: 'flex', gap: 10, alignItems: 'center'
            }}>
                <div style={{ background: theme.primary, padding: '2px 8px', fontSize: 12, fontWeight: 'bold', color: 'black' }}>
                    {title}
                </div>
                <div style={{ fontSize: 10, color: theme.primary, fontFamily: 'monospace' }}>
                    REC [{Math.floor(frame / 30).toString().padStart(2, '0')}:{((frame % 30) * 3.33).toFixed(0).padStart(2, '0')}]
                </div>
            </div>

            {active && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    background: `linear-gradient(to bottom, transparent 40%, ${theme.primary}20 50%, transparent 60%)`,
                    backgroundSize: '100% 8px',
                    pointerEvents: 'none',
                    opacity: 0.1
                }} />
            )}
            
            {active && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: 4,
                    background: theme.primary,
                    boxShadow: `0 0 15px ${theme.primary}`,
                    opacity: 0.5,
                    transform: `translateY(${(frame * 8) % height}px)`
                }} />
            )}

            {children}
        </div>
    );
};

// 2.4 Agent Avatar Component
const AgentAvatar: React.FC<{ name: string; color: string; rank: number }> = ({ name, color, rank }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ 
            width: 36, height: 36, borderRadius: 8, 
            background: color, color: 'white', fontWeight: 'bold',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, boxShadow: `0 0 10px ${color}80`
        }}>
            {name.substring(0, 2).toUpperCase()}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 14, fontWeight: 'bold', color: 'white' }}>{name}</span>
            <span style={{ fontSize: 10, color: theme.textDim }}>RANK #{rank}</span>
        </div>
    </div>
);

// 2.5 Robot Agent SVG
const RobotAgentSVG: React.FC<{ color: string }> = ({ color }) => {
    const frame = useCurrentFrame();
    
    const blink = Math.abs(Math.sin(frame / 60)) > 0.95 ? 0.1 : 1;
    const antennaGlow = (Math.sin(frame / 10) + 1) / 2;
    
    return (
        <svg width="300" height="300" viewBox="0 0 300 300" style={{ overflow: 'visible' }}>
            <defs>
                <filter id="robotGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            <g stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.6">
                <line x1="80" y1="130" x2="40" y2="100" />
                <circle cx="40" cy="100" r="6" fill={color} filter="url(#robotGlow)" />
                <line x1="80" y1="150" x2="30" y2="150" />
                <circle cx="30" cy="150" r="6" fill={color} filter="url(#robotGlow)" />
                <line x1="80" y1="170" x2="40" y2="200" />
                <circle cx="40" cy="200" r="6" fill={color} filter="url(#robotGlow)" />

                <line x1="220" y1="130" x2="260" y2="100" />
                <circle cx="260" cy="100" r="6" fill={color} filter="url(#robotGlow)" />
                <line x1="220" y1="150" x2="270" y2="150" />
                <circle cx="270" cy="150" r="6" fill={color} filter="url(#robotGlow)" />
                <line x1="220" y1="170" x2="260" y2="200" />
                <circle cx="260" cy="200" r="6" fill={color} filter="url(#robotGlow)" />
            </g>

            <g fill="rgba(0,0,0,0.5)" stroke={color} strokeWidth="4">
                <path d="M90 220 L90 260 Q150 270 210 260 L210 220 Z" />
                <rect x="135" y="190" width="30" height="30" rx="5" strokeWidth="0" fill={color} opacity="0.8" />
                <rect x="80" y="80" width="140" height="120" rx="30" ry="30" fill="rgba(5,10,30,0.9)" filter="url(#robotGlow)" />
                <path d="M80 120 L70 120 Q65 140 70 160 L80 160" fill={color} stroke="none" opacity="0.8" />
                <path d="M220 120 L230 120 Q235 140 230 160 L220 160" fill={color} stroke="none" opacity="0.8" />
            </g>

            <g fill={color}>
                <circle cx="120" cy="130" r="12" fill={theme.accent} filter="url(#robotGlow)" transform={`scale(1 ${blink})`} transform-origin="120 130" />
                <circle cx="180" cy="130" r="12" fill={theme.accent} filter="url(#robotGlow)" transform={`scale(1 ${blink})`} transform-origin="180 130" />
                <path d="M120 160 Q150 180 180 160" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>

            <g>
                <line x1="150" y1="80" x2="150" y2="50" stroke={color} strokeWidth="4" />
                <circle cx="150" cy="40" r="10" fill={color} opacity={0.5 + antennaGlow * 0.5} filter="url(#robotGlow)" />
                <circle cx="150" cy="40" r="20" stroke={color} strokeWidth="1" fill="none" opacity={1 - antennaGlow} />
            </g>
        </svg>
    );
};

// 2.6 Agent Icon for Team Display
const AgentIcon: React.FC<{ type: 'chart' | 'shield' | 'flash' | 'brain'; color: string; delay: number }> = ({ type, color, delay }) => {
    const frame = useCurrentFrame();
    
    const float = Math.sin((frame + delay) / 20) * 5;
    const opacity = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateRight: 'clamp' });
    const scale = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateRight: 'clamp', easing: Easing.back(1.5) });

    const paths = {
        chart: "M6 20v-4 h4 v4 h-4zm6 0v-8 h4 v8 h-4zm6 0v-12 h4 v12 h-4z",
        shield: "M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z",
        flash: "M7 2v11h3v9l7-12h-4l4-8z",
        brain: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"
    };

    return (
        <div style={{
            width: 50, height: 50,
            transform: `translateY(${float}px) scale(${scale})`,
            opacity,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative'
        }}>
            <svg width="50" height="50" viewBox="0 0 50 50" style={{ position: 'absolute' }}>
                <path 
                    d="M25 2 L45 12 L45 37 L25 48 L5 37 L5 12 Z" 
                    fill={`${color}20`} 
                    stroke={color} 
                    strokeWidth="1.5"
                />
            </svg>
            
            <svg width="24" height="24" viewBox="0 0 24 24" style={{ zIndex: 1 }}>
                <path d={paths[type]} fill="white" />
            </svg>

            <div style={{
                position: 'absolute', top: '50%', left: '50%', width: 100, height: 1,
                background: `linear-gradient(90deg, ${color}, transparent)`,
                transform: 'rotate(180deg)',
                transformOrigin: 'left center',
                zIndex: -1,
                opacity: 0.5
            }} />
        </div>
    );
};

// --- 3. Scenes ---

// S1: Inspiration
const SceneInspiration: React.FC<{ t: TranslationSet }> = ({ t }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const floatY = Math.sin(frame / 40) * 15;
    const titleEnter = spring({ frame: frame - 10, fps, config: { damping: 12 } });
    const subEnter = spring({ frame: frame - 30, fps, config: { damping: 15 } });
    const rotation = frame * 0.15;
    const sweepPos = interpolate(frame, [40, 70], [-100, 200], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', perspective: '1200px', overflow: 'hidden' }}>
            <QuantumBackground intensity={2} />
            
            <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `translateZ(-200px)` }}>
                <div style={{
                    width: 1000, height: 1000,
                    border: `1px solid ${theme.primary}30`,
                    borderRadius: '50%',
                    position: 'absolute',
                    transform: `rotateX(60deg) rotateZ(${rotation}deg)`,
                    boxShadow: `0 0 100px ${theme.primary}20`
                }} />
                <div style={{
                    width: 700, height: 700,
                    border: `2px dashed ${theme.primary}50`,
                    borderRadius: '50%',
                    position: 'absolute',
                    transform: `rotateX(60deg) rotateZ(-${rotation * 2}deg)`,
                }} />
                <div style={{
                    width: 200, height: 200,
                    background: `radial-gradient(circle, ${theme.primary} 0%, transparent 70%)`,
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    opacity: 0.8 + Math.sin(frame/10) * 0.2
                }} />
            </AbsoluteFill>

            <div style={{ 
                zIndex: 20, 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                transform: `translateY(${floatY}px) rotateX(${5 - titleEnter * 5}deg)`,
                transformStyle: 'preserve-3d'
            }}>
                <div style={{ 
                    display: 'flex', alignItems: 'center', gap: 20, marginBottom: 60,
                    opacity: subEnter, transform: `scaleX(${subEnter})`
                }}>
                    <div style={{ width: 80, height: 1, background: `linear-gradient(90deg, transparent, ${theme.accent})` }} />
                    <div style={{ 
                        fontFamily: '"Orbitron", monospace', 
                        fontSize: 12,
                        color: theme.accent, 
                        letterSpacing: 8,
                        fontWeight: 'bold',
                        textShadow: `0 0 10px ${theme.accent}`
                    }}>
                        V-ALPHA INTELLIGENCE
                    </div>
                    <div style={{ width: 80, height: 1, background: `linear-gradient(-90deg, transparent, ${theme.accent})` }} />
                </div>

                <div style={{ position: 'relative' }}>
                    <div style={{ 
                        marginBottom: 20, 
                        display: 'flex', 
                        justifyContent: 'center',
                        transform: `translateY(${(1-titleEnter) * -50}%)`,
                        opacity: titleEnter
                    }}>
                        <span style={{
                            fontFamily: '"Orbitron", sans-serif',
                            fontSize: 80,
                            fontWeight: 900,
                            background: `linear-gradient(135deg, ${theme.accent} 0%, #FFD700 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            filter: `drop-shadow(0 0 20px ${theme.accent}60)`,
                            letterSpacing: -2,
                            transform: `skewX(-10deg)`
                        }}>
                            VibeAlphaAi
                        </span>
                    </div>

                    <div style={{ 
                        overflow: 'visible',
                        height: 110,
                        position: 'relative',
                        zIndex: 10
                    }}>
                        <h1 style={{ 
                            fontSize: 100, 
                            fontWeight: 900, 
                            color: 'white',
                            margin: 0, 
                            lineHeight: 1,
                            fontFamily: t.fontFamily.title,
                            transform: `translateY(${(1-titleEnter) * 50}px)`,
                            opacity: titleEnter,
                            textShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            letterSpacing: -2
                        }}>
                            {t.scene1.line1}
                        </h1>
                    </div>

                    <div style={{ position: 'relative', marginTop: -10, zIndex: 10 }}>
                        <h1 style={{ 
                            fontSize: 150, 
                            fontWeight: 900, 
                            margin: 0, 
                            lineHeight: 1,
                            fontFamily: t.fontFamily.title,
                            color: 'transparent',
                            WebkitTextStroke: `2px ${theme.primary}`,
                            opacity: 0.3,
                            position: 'absolute',
                            left: 4, top: 4,
                            filter: 'blur(2px)',
                            letterSpacing: -5
                        }}>
                            {t.scene1.line2}
                        </h1>
                        
                        <h1 style={{ 
                            fontSize: 150, 
                            fontWeight: 900, 
                            margin: 0, 
                            lineHeight: 1,
                            fontFamily: t.fontFamily.title,
                            color: 'transparent',
                            WebkitBackgroundClip: 'text',
                            backgroundImage: `linear-gradient(180deg, #FFFFFF 0%, #93C5FD 100%)`,
                            filter: `drop-shadow(0 0 30px ${theme.primaryGlow})`,
                            transform: `scale(${titleEnter})`,
                            letterSpacing: -5
                        }}>
                            {t.scene1.line2}
                        </h1>

                        <div style={{
                            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                            backgroundImage: `linear-gradient(120deg, transparent 40%, rgba(255,255,255,0.9) 50%, transparent 60%)`,
                            mixBlendMode: 'overlay',
                            backgroundSize: '200% 100%',
                            backgroundPosition: `${sweepPos}% 0`,
                            WebkitBackgroundClip: 'text',
                            color: 'transparent',
                            pointerEvents: 'none'
                        }}>
                            <h1 style={{ fontSize: 150, fontWeight: 900, margin: 0, lineHeight: 1, fontFamily: t.fontFamily.title, letterSpacing: -5 }}>
                                {t.scene1.line2}
                            </h1>
                        </div>
                    </div>
                </div>
                
                <div style={{ 
                    marginTop: 80,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                    opacity: subEnter
                }}>
                    <div style={{ width: 40, height: 2, background: theme.primary }} />
                    <h2 style={{
                        fontSize: 28,
                        fontWeight: 400,
                        color: 'rgba(255,255,255,0.8)', 
                        margin: 0, 
                        letterSpacing: 4,
                        fontFamily: t.fontFamily.title
                    }}>
                        <RollingText 
                            prefix={t.scene1.taglinePrefix}
                            words={t.scene1.rollingWords}
                            delay={40} 
                        />
                    </h2>
                    <div style={{ width: 40, height: 2, background: theme.primary }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// S2: Insights
const SceneInsights: React.FC<{ t: TranslationSet }> = ({ t }) => {
    const frame = useCurrentFrame();
    
    const newsItems = [
        "BTC Hashrate hits all-time high amidst market volatility",
        "ETH Layer 2 adoption grows by 40% in Q1",
        "Federal Reserve signals potential rate pause",
        "DeFi TVL surges past $50B benchmark"
    ];

    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <QuantumBackground intensity={0.5} />
            
            <div style={{ transform: `perspective(1000px) rotateY(-15deg) rotateX(5deg)` }}>
                <HolographicHUD title="INTELLIGENCE_FEED" width={900} height={500}>
                    <div style={{ width: '100%', height: '100%', padding: 40, display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div style={{ fontSize: 24, color: theme.primary, fontWeight: 'bold', marginBottom: 20, display: 'flex', justifyContent: 'space-between' }}>
                            <span>GLOBAL CRYPTO FEED</span>
                            <span>LIVE ●</span>
                        </div>
                        
                        {newsItems.map((item, i) => {
                            const offset = interpolate(frame, [0, 60], [20, 0], { extrapolateRight: 'clamp' });
                            const opacity = interpolate(frame - i * 10, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
                            
                            return (
                                <div key={i} style={{ 
                                    padding: 20, background: 'rgba(255,255,255,0.05)', 
                                    borderLeft: `4px solid ${i===0 ? theme.accent : theme.primary}`,
                                    opacity, transform: `translateX(${offset}px)`
                                }}>
                                    <div style={{ fontSize: 14, color: theme.textDim, marginBottom: 5 }}>10:4{i} AM · SOURCE_X</div>
                                    <div style={{ fontSize: 20, color: 'white' }}>{item}</div>
                                </div>
                            );
                        })}
                    </div>
                </HolographicHUD>
            </div>
            
            <div style={{ position: 'absolute', bottom: 100, width: '100%', textAlign: 'center' }}>
                 <div style={{ fontSize: 40, fontWeight: 'bold', color: 'white', textShadow: '0 0 20px black' }}>
                    {t.scene2.title}
                 </div>
            </div>
        </AbsoluteFill>
    );
};

// S3: AI Strategy
const SceneStrategy: React.FC<{ t: TranslationSet }> = ({ t }) => {
    const frame = useCurrentFrame();
    
    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <QuantumBackground intensity={0.5} />
            
            <div style={{ display: 'flex', gap: 40 }}>
                <div style={{ transform: `translateX(${interpolate(frame, [0, 20], [-100, 0], { extrapolateRight: 'clamp' })}px)`, opacity: interpolate(frame, [0, 20], [0, 1]) }}>
                    <HolographicHUD title="USER_PROMPT" width={400} height={300} active={false}>
                        <div style={{ padding: 30, fontSize: 24, lineHeight: 1.5, color: theme.text }}>
                            {t.scene3.promptLine1}<br/>
                            <span style={{ color: theme.accent }}>{t.scene3.promptHighlight}</span><br/>
                            {t.scene3.promptLine2}
                        </div>
                    </HolographicHUD>
                </div>

                <div style={{ transform: `translateX(${interpolate(frame, [20, 40], [100, 0], { extrapolateRight: 'clamp' })}px)`, opacity: interpolate(frame, [20, 40], [0, 1]) }}>
                    <HolographicHUD title="V-ALPHA_CORE" width={500} height={400}>
                        <div style={{ padding: 30, width: '100%', fontFamily: 'monospace' }}>
                             <div style={{ color: theme.textDim, marginBottom: 10 }}>// Generating Strategy Logic...</div>
                             <div style={{ color: theme.success }}>
                                 <DecodeText text="def strategy_logic(data):" delay={40} /><br/>
                                 <DecodeText text="  signal = sma(20) > sma(60)" delay={50} style={{ paddingLeft: 20 }} /><br/>
                                 <DecodeText text="  risk_check = vol < threshold" delay={60} style={{ paddingLeft: 20 }} /><br/>
                                 <DecodeText text="  if signal and risk_check:" delay={70} style={{ paddingLeft: 20 }} /><br/>
                                 <DecodeText text="    return EXECUTE_BUY" delay={80} style={{ paddingLeft: 40 }} />
                             </div>
                             
                             <div style={{ marginTop: 40, padding: 15, background: `${theme.primary}20`, border: `1px solid ${theme.primary}`, color: theme.primary, textAlign: 'center' }}>
                                 STRATEGY COMPILED
                             </div>
                        </div>
                    </HolographicHUD>
                </div>
            </div>

            <div style={{ position: 'absolute', top: 100, width: '100%', textAlign: 'center' }}>
                 <div style={{ fontSize: 50, fontWeight: 'bold', color: 'white', textShadow: '0 0 20px black' }}>
                    {t.scene3.title}
                 </div>
            </div>
        </AbsoluteFill>
    );
};

// S4: Backtest Validation
const SceneBacktest: React.FC<{ t: TranslationSet }> = ({ t }) => {
    const frame = useCurrentFrame();
    
    const points = useMemo(() => {
        let val = 10000;
        return new Array(50).fill(0).map(() => {
            val = val * (1 + (Math.random() - 0.35) * 0.05);
            return val;
        });
    }, []);

    const pathD = `M 0 ${500 - (points[0]/20000)*500} ` + points.map((p, i) => `L ${i * (800/50)} ${500 - (p/20000)*500}`).join(' ');
    
    const growthDuration = 150;
    const sharpe = interpolate(frame, [0, growthDuration], [0, 2.85], { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
    const drawdown = interpolate(frame, [0, growthDuration], [0, 4.2], { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
    const annualReturn = interpolate(frame, [0, growthDuration], [0, 68], { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });

    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <QuantumBackground intensity={0.3} />
            
            <HolographicHUD title="BACKTEST_ENGINE" width={900} height={600}>
                <div style={{ width: '100%', height: '100%', position: 'relative', padding: 40 }}>
                    <div style={{ width: 800, height: 350, borderLeft: '2px solid white', borderBottom: '2px solid white', position: 'relative', overflow: 'hidden' }}>
                        <svg width="800" height="500" style={{ overflow: 'visible' }}>
                            <path d={`${pathD} L 800 500 L 0 500 Z`} fill="url(#gradient)" opacity="0.3" />
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor={theme.success} />
                                    <stop offset="100%" stopColor="transparent" />
                                </linearGradient>
                            </defs>
                            <path d={pathD} stroke={theme.success} strokeWidth="4" fill="none" strokeDasharray="2000" strokeDashoffset={2000 - (frame * 30)} />
                        </svg>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 40 }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 16, color: theme.textDim }}>SHARPE RATIO</div>
                            <div style={{ fontSize: 48, fontWeight: 'bold', color: 'white' }}>{sharpe.toFixed(2)}</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 16, color: theme.textDim }}>MAX DRAWDOWN</div>
                            <div style={{ fontSize: 48, fontWeight: 'bold', color: theme.accent }}>{drawdown.toFixed(2)}%</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 16, color: theme.textDim }}>ANNUAL RETURN</div>
                            <div style={{ fontSize: 48, fontWeight: 'bold', color: theme.success }}>+{annualReturn.toFixed(0)}%</div>
                        </div>
                    </div>
                </div>
            </HolographicHUD>
            
            <div style={{ position: 'absolute', bottom: 60, opacity: 1, fontSize: 28, color: theme.textDim }}>
                {t.scene4.disclaimer}
            </div>

            <div style={{ position: 'absolute', top: 100, width: '100%', textAlign: 'center' }}>
                 <div style={{ fontSize: 50, fontWeight: 'bold', color: 'white', textShadow: '0 0 20px black' }}>
                    {t.scene4.title}
                 </div>
            </div>
        </AbsoluteFill>
    );
};

// S5: Multi-Agent Trading Arena
const SceneArena: React.FC<{ t: TranslationSet }> = ({ t }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const agents = [
        { name: 'Kimi', color: theme.agent1, rank: 1, roi: '+0.01%', sharpe: '1.28' },
        { name: 'Mimo-v2-flash', color: theme.agent2, rank: 2, roi: '+0.00%', sharpe: '0.00' },
        { name: 'Mimo-Plus', color: theme.agent3, rank: 3, roi: '-0.07%', sharpe: '0.03' },
        { name: 'LSHedgeAgent', color: theme.agent4, rank: 4, roi: '-0.08%', sharpe: '0.17' },
    ];

    const lines = useMemo(() => {
        return agents.map((_, index) => {
            let val = 300 + (index - 1.5) * 10; 
            
            let trend = 0;
            switch(index) {
                case 0: trend = -5; break;
                case 1: trend = -1.5; break;
                case 2: trend = 0.8; break;
                case 3: trend = 1.2; break;
            }

            const points = new Array(40).fill(0).map((_, i) => {
                const volatility = (Math.random() - 0.5) * (15 + index * 4);
                const timeWeight = (i / 40) + 0.5;
                val = val + volatility + (trend * timeWeight);
                val = Math.max(50, Math.min(550, val));
                return { x: i * (740/39), y: val };
            });
            
            return {
                color: agents[index].color,
                path: `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
            };
        });
    }, []);

    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <QuantumBackground intensity={0.4} />
            
            <div style={{ display: 'flex', gap: 30, width: 1200, height: 600 }}>
                <div style={{ width: 350 }}>
                    <HolographicHUD title="LEADERBOARD" width={350} height={600}>
                        <div style={{ padding: 20, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 15 }}>
                            {agents.map((agent, i) => {
                                const opacity = interpolate(frame - i*5, [0, 15], [0, 1]);
                                const x = interpolate(frame - i*5, [0, 20], [-20, 0], { extrapolateRight: 'clamp' });
                                
                                return (
                                    <div key={i} style={{ 
                                        padding: 15, background: 'rgba(255,255,255,0.05)', 
                                        borderRadius: 12, borderLeft: `4px solid ${agent.color}`,
                                        opacity, 
                                        transform: `translateX(${x}px)`,
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                    }}>
                                        <AgentAvatar name={agent.name} color={agent.color} rank={agent.rank} />
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ color: agent.roi.includes('+') ? theme.success : theme.danger, fontWeight: 'bold' }}>
                                                {agent.roi}
                                            </div>
                                            <div style={{ fontSize: 10, color: theme.textDim }}>Sharpe: {agent.sharpe}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </HolographicHUD>
                </div>

                <div style={{ flex: 1 }}>
                    <HolographicHUD title="PERFORMANCE_RACE" width={820} height={600}>
                        <div style={{ position: 'relative', width: '100%', height: '100%', padding: 40 }}>
                            <div style={{ 
                                position: 'absolute', left: 40, right: 40, top: 40, bottom: 40, 
                                borderLeft: `1px solid ${theme.textDim}`, borderBottom: `1px solid ${theme.textDim}` 
                            }}>
                                {new Array(5).fill(0).map((_, i) => (
                                    <div key={i} style={{ 
                                        position: 'absolute', left: 0, right: 0, top: `${i * 25}%`, 
                                        borderTop: `1px dashed ${theme.textDim}40` 
                                    }} />
                                ))}
                            </div>

                            <svg width="740" height="520" style={{ position: 'absolute', left: 40, top: 40, overflow: 'visible' }}>
                                {lines.map((line, i) => {
                                    const progress = spring({ frame: frame - i * 5, fps, config: { damping: 200 } });
                                    const dash = 2000;
                                    
                                    return (
                                        <g key={i}>
                                            <path 
                                                d={line.path} 
                                                stroke={line.color} 
                                                strokeWidth="3" 
                                                fill="none" 
                                                strokeDasharray={dash} 
                                                strokeDashoffset={dash * (1 - progress)} 
                                            />
                                            {progress > 0 && progress < 1 && (
                                                <circle 
                                                    cx="0" cy="0" r="6" fill={line.color}
                                                    style={{ offsetPath: `path('${line.path}')`, offsetDistance: `${progress * 100}%` }}
                                                >
                                                    <animate attributeName="r" values="6;8;6" dur="0.5s" repeatCount="indefinite" />
                                                </circle>
                                            )}
                                        </g>
                                    );
                                })}
                            </svg>
                            
                            <div style={{ 
                                position: 'absolute', right: 20, top: 60, width: 220, 
                                display: 'flex', flexDirection: 'column', gap: 10 
                            }}>
                                <div style={{ 
                                    background: `${theme.primary}20`, padding: 10, borderRadius: 8, 
                                    border: `1px solid ${theme.primary}40`, fontSize: 10, color: theme.textDim 
                                }}>
                                    <span style={{ color: theme.agent1, fontWeight: 'bold' }}>Deepseek:</span> {t.scene5.agentChat1}
                                </div>
                                <div style={{ 
                                    background: `${theme.primary}20`, padding: 10, borderRadius: 8, 
                                    border: `1px solid ${theme.primary}40`, fontSize: 10, color: theme.textDim 
                                }}>
                                    <span style={{ color: theme.agent4, fontWeight: 'bold' }}>LSHedge:</span> {t.scene5.agentChat2}
                                </div>
                            </div>

                        </div>
                    </HolographicHUD>
                </div>
            </div>

            <div style={{ position: 'absolute', bottom: 40, width: '100%', textAlign: 'center' }}>
                 <div style={{ fontSize: 40, fontWeight: 'bold', color: 'white', textShadow: '0 0 20px black' }}>
                    {t.scene5.title}
                 </div>
            </div>
        </AbsoluteFill>
    );
};

// S6: Digital Avatar
const SceneAvatar: React.FC<{ t: TranslationSet }> = ({ t }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({ frame, fps, config: { damping: 15 } });
    
    const xNStart = 20;
    const xNProgress = spring({ 
        frame: frame - xNStart, 
        fps, 
        config: { damping: 12, stiffness: 150, mass: 0.8 } 
    });
    const xNScale = interpolate(xNProgress, [0, 1], [5, 1]);
    const xNOpacity = interpolate(xNProgress, [0, 1], [0, 1]);

    const floatMain = Math.sin(frame / 40) * 10;
    const glowIntensity = interpolate(Math.sin(frame / 10), [-1, 1], [0.5, 0.8]);
    
    const featureColors = [theme.primary, theme.accent, theme.success];

    const teamIcons = [
        { type: 'chart' as const, angle: -150, color: theme.success, delay: 10 },
        { type: 'shield' as const, angle: -120, color: theme.primary, delay: 20 },
        { type: 'flash' as const, angle: 120, color: theme.accent, delay: 30 },
        { type: 'brain' as const, angle: 150, color: theme.agent1, delay: 40 },
    ];

    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <QuantumBackground intensity={0.8} />
            <AbsoluteFill style={{ opacity: 0.3, mixBlendMode: 'overlay' }}>
                {new Array(10).fill(0).map((_, i) => (
                    <div key={i} style={{
                        position: 'absolute',
                        left: `${i * 10}%`, top: 0, width: 1, height: '100%',
                        background: `linear-gradient(to bottom, transparent, ${theme.primary}, transparent)`,
                        transform: `translateY(${(frame * (i + 5)) % 1000}px)`,
                        opacity: 0.5
                    }} />
                ))}
            </AbsoluteFill>

            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                width: '100%',
                gap: 40,
                transform: `scale(${0.8 + entrance * 0.2})`,
                opacity: entrance
            }}>
                
                <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 0, alignItems: 'flex-start', zIndex: 20 }}>
                    <div style={{
                        fontFamily: '"Orbitron", sans-serif',
                        fontSize: 32,
                        fontWeight: 700,
                        letterSpacing: 4,
                        color: theme.text,
                        opacity: 0.9,
                        transform: `translateX(${interpolate(entrance, [0, 1], [-50, 0])}px)`
                    }}>
                        Second You
                    </div>
                    
                    <div style={{ position: 'relative', height: 140, width: '100%', display: 'flex', alignItems: 'center' }}>
                        <div style={{
                            fontFamily: '"Orbitron", sans-serif',
                            fontSize: 120,
                            fontWeight: 900,
                            color: theme.accent,
                            transform: `scale(${xNScale}) rotate(${interpolate(xNProgress, [0, 1], [-45, 0])}deg)`,
                            opacity: xNOpacity,
                            textShadow: `0 0 ${20 + xNProgress * 30}px ${theme.accent}`,
                            marginRight: 20
                        }}>
                            ×
                        </div>
                        <div style={{
                            fontFamily: '"Orbitron", sans-serif',
                            fontSize: 120,
                            fontWeight: 900,
                            color: 'white',
                            transform: `scale(${xNScale})`,
                            opacity: xNOpacity,
                            textShadow: `0 0 20px rgba(255,255,255,0.5)`
                        }}>
                            N
                        </div>
                    </div>
                    
                    <div style={{
                        marginTop: 10,
                        fontSize: 16,
                        color: theme.textDim,
                        opacity: interpolate(frame, [30, 50], [0, 1]),
                        transform: `translateY(${interpolate(frame, [30, 50], [20, 0])}px)`,
                        display: 'flex', gap: 10, alignItems: 'center'
                    }}>
                        <div style={{ width: 20, height: 2, background: theme.accent }} />
                        Infinite Scalability
                    </div>
                </div>

                <div style={{ 
                    position: 'relative', 
                    width: 500, height: 500, 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    perspective: '1000px'
                }}>
                    {teamIcons.map((icon, i) => {
                        const radius = 180;
                        const x = Math.cos(icon.angle * Math.PI / 180) * radius;
                        const y = Math.sin(icon.angle * Math.PI / 180) * radius;
                        
                        return (
                            <div key={i} style={{
                                position: 'absolute',
                                left: '50%', top: '50%',
                                transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                                zIndex: 15
                            }}>
                                <AgentIcon type={icon.type} color={icon.color} delay={icon.delay} />
                                <svg style={{
                                    position: 'absolute', top: '50%', left: '50%',
                                    width: radius, height: 2,
                                    transform: `rotate(${icon.angle + 180}deg)`,
                                    transformOrigin: 'left center',
                                    overflow: 'visible',
                                    zIndex: -1
                                }}>
                                    <line x1="25" y1="0" x2={radius - 60} y2="0" stroke={icon.color} strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
                                    <circle cx={radius/2} cy="0" r="2" fill={icon.color} opacity="0.6">
                                        <animate attributeName="cx" values={`25; ${radius-60}`} dur="2s" repeatCount="indefinite" />
                                    </circle>
                                </svg>
                            </div>
                        );
                    })}

                    <div style={{
                        position: 'relative',
                        zIndex: 10,
                        transform: `translateY(${floatMain}px) scale(1.3)`,
                        filter: `drop-shadow(0 0 ${glowIntensity * 30}px ${theme.primary}60)`
                    }}>
                        <svg width="400" height="400" viewBox="0 0 400 400" style={{ position: 'absolute', top: -50, left: -50, zIndex: -1 }}>
                            <circle cx="200" cy="200" r="160" fill="none" stroke={theme.primary} strokeWidth="1" strokeOpacity="0.3" strokeDasharray="10 5">
                                <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="20s" repeatCount="indefinite" />
                            </circle>
                            <circle cx="200" cy="200" r="140" fill="none" stroke={theme.accent} strokeWidth="2" strokeOpacity="0.2" strokeDasharray="40 80">
                                <animateTransform attributeName="transform" type="rotate" from="360 200 200" to="0 200 200" dur="15s" repeatCount="indefinite" />
                            </circle>
                        </svg>

                        <RobotAgentSVG color={theme.primary} />
                    </div>

                    <div style={{
                        position: 'absolute', top: 40,
                        background: theme.accent, color: 'black',
                        padding: '2px 8px', fontSize: 10, fontWeight: 'bold', borderRadius: 2
                    }}>
                        TEAM CORE
                    </div>

                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: 340, alignItems: 'flex-start', zIndex: 20 }}>
                    {t.scene6.features.map((item, i) => {
                        const delay = 40 + i * 10;
                        const cardShow = spring({ frame: frame - delay, fps, config: { damping: 12 } });
                        const color = featureColors[i];
                        
                        return (
                            <div key={i} style={{
                                width: '100%',
                                padding: '12px 20px',
                                background: `linear-gradient(90deg, ${color}15 0%, rgba(0,0,0,0) 100%)`,
                                borderLeft: `3px solid ${color}`,
                                display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                                transform: `translateX(${(1 - cardShow) * 30}px)`,
                                opacity: cardShow
                            }}>
                                <div style={{ 
                                    fontFamily: '"Orbitron", sans-serif', 
                                    fontSize: 10, 
                                    color: color, 
                                    opacity: 0.8,
                                    marginBottom: 2
                                }}>
                                    {item.en}
                                </div>
                                <div style={{ 
                                    fontSize: 18, 
                                    color: 'white', 
                                    fontWeight: 'bold', 
                                    textShadow: `0 0 10px ${color}30`
                                }}>
                                    {item.label}
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>

            <div style={{ position: 'absolute', bottom: 50, width: '100%', textAlign: 'center', zIndex: 5 }}>
                 <div style={{ 
                     fontSize: 40, 
                     color: 'white', 
                     fontWeight: 'bold',
                     textShadow: '0 0 20px black',
                     opacity: 0.9,
                     fontFamily: t.fontFamily.title
                 }}>
                    {t.scene6.title}
                 </div>
            </div>
            
            <AbsoluteFill style={{
                background: 'black',
                opacity: interpolate(frame, [150, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                zIndex: 100
            }} />
        </AbsoluteFill>
    );
};

// S7: Outro
const SceneOutro: React.FC<{ t: TranslationSet }> = ({ t }) => {
    const frame = useCurrentFrame();
    const scale = spring({ frame, fps: 30, from: 0.9, to: 1, config: { damping: 100 } });

    const breathe = Math.sin(frame / 15) * 0.03;
    
    const sheenProgress = (frame % 90) / 45;
    const sheenX = interpolate(sheenProgress, [0, 1], [-100, 200], { extrapolateRight: 'clamp' });
    const sheenOpacity = interpolate(sheenProgress, [0, 0.5, 1], [0, 0.8, 0], { extrapolateRight: 'clamp' });

    const glowIntensity = (Math.sin(frame / 15) + 1) / 2;
    const buttonShadow = interpolate(glowIntensity, [0, 1], [20, 50]);
    const buttonAlpha = interpolate(glowIntensity, [0, 1], [0.4, 0.8]);

    const textScanPos = interpolate(frame % 120, [0, 60], [-100, 200], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <QuantumBackground />
            
            <div style={{ textAlign: 'center', zIndex: 10, transform: `scale(${scale})` }}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                    <h1 style={{ 
                        fontSize: 120, 
                        fontWeight: 900, 
                        margin: 0, 
                        letterSpacing: -5, 
                        fontFamily: '"Montserrat"',
                        background: `linear-gradient(135deg, ${theme.accent} 0%, #FFD700 100%)`, 
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        filter: `drop-shadow(0 0 30px ${theme.accent}40)`,
                    }}>
                        VAlpha
                    </h1>
                    
                    <div style={{
                        position: 'absolute',
                        top: 0, left: 0, width: '100%', height: '100%',
                        backgroundImage: `linear-gradient(120deg, transparent 40%, rgba(255,255,255,0.8) 50%, transparent 60%)`,
                        mixBlendMode: 'overlay',
                        backgroundSize: '200% 100%',
                        backgroundPosition: `${textScanPos}% 0`,
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        pointerEvents: 'none'
                    }}>
                        <h1 style={{ 
                            fontSize: 120, 
                            fontWeight: 900, 
                            margin: 0, 
                            letterSpacing: -5, 
                            fontFamily: '"Montserrat"' 
                        }}>
                            VAlpha
                        </h1>
                    </div>
                </div>

                <div style={{ fontSize: 32, color: theme.primary, letterSpacing: 10, marginBottom: 60, fontFamily: '"Orbitron"' }}>
                    INTELLIGENCE
                </div>
                
                <div style={{
                    position: 'relative',
                    padding: '24px 80px',
                    background: `linear-gradient(90deg, ${theme.primary}, #60A5FA)`,
                    color: 'white',
                    fontSize: 32,
                    fontWeight: 'bold',
                    borderRadius: 4,
                    boxShadow: `
                        0 0 ${buttonShadow}px ${theme.primary}${Math.floor(buttonAlpha * 255).toString(16).padStart(2, '0')},
                        inset 0 1px 0 rgba(255,255,255,0.4),
                        inset 0 -4px 0 rgba(0,0,0,0.2)
                    `,
                    clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)',
                    transform: `scale(${1 + breathe})`,
                    cursor: 'pointer',
                    overflow: 'hidden'
                }}>
                    <span style={{ position: 'relative', zIndex: 2, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                        {t.scene7.cta}
                    </span>
                    
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '50%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)',
                        transform: `skewX(-20deg) translateX(${sheenX}%)`,
                        opacity: sheenOpacity,
                        pointerEvents: 'none',
                        mixBlendMode: 'overlay',
                        zIndex: 1
                    }} />
                </div>
            </div>
            
            <div style={{ position: 'absolute', bottom: 40, opacity: 1, fontSize: 28, color: theme.textDim }}>
               {t.scene7.disclaimer}
            </div>
        </AbsoluteFill>
    );
};

// --- 4. Main Composition ---
export const VAlphaVideo: React.FC<Props> = ({ locale }) => {
  const t = translations[locale];
  
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      <Audio src={staticFile("audio/tech-beat-new.mp3")} volume={0.6} loop />
      <Series>
        <Series.Sequence durationInFrames={120}>
            <DynamicTransition duration={120}>
                <SceneInspiration t={t} />
            </DynamicTransition>
        </Series.Sequence>
        <Series.Sequence durationInFrames={150}>
            <DynamicTransition duration={150}>
                <SceneInsights t={t} />
            </DynamicTransition>
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
            <DynamicTransition duration={180}>
                <SceneStrategy t={t} />
            </DynamicTransition>
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
            <DynamicTransition duration={180}>
                <SceneBacktest t={t} />
            </DynamicTransition>
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
            <DynamicTransition duration={180}>
                <SceneArena t={t} />
            </DynamicTransition>
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
            <DynamicTransition duration={180}>
                <SceneAvatar t={t} />
            </DynamicTransition>
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
            <div style={{ width: '100%', height: '100%' }}>
                <SceneOutro t={t} />
            </div>
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
