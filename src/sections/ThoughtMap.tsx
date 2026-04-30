import { useState, useEffect, useRef } from 'react';
import { womenNodes, thresholds, svgPathD } from '../data/womenData';
import MessageCard from '../components/MessageCard';

export default function ThoughtMap() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [dashMain, setDashMain] = useState(0);
  const [offsetMain, setOffsetMain] = useState(0);
  const [dashGlow, setDashGlow] = useState(0);
  const [offsetGlow, setOffsetGlow] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const innerHeight = window.innerHeight;
      const maxScroll = scrollHeight - innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = scrollY / maxScroll;
      setScrollProgress(Math.min(1, Math.max(0, progress)));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!pathRef.current) return;
    const len = pathRef.current.getTotalLength();
    const newDashMain = len;
    const newOffsetMain = len * (1 - scrollProgress);
    const newDashGlow = len;
    const newOffsetGlow = len * (1 - scrollProgress);
    setDashMain(newDashMain);
    setOffsetMain(newOffsetMain);
    setDashGlow(newDashGlow);
    setOffsetGlow(newOffsetGlow);
  }, [scrollProgress]);

  const trailBg = '#E0E0E0';
  const trailGrad = 'url(#trailGradient)';
  const glowGrad = 'url(#glowGradient)';

  return (
    <section id="thought-map" className="relative min-h-screen bg-[#FDFBF8]">
      {/* Hero Title */}
      <div className="pt-32 pb-12 text-center px-6">
        <h1
          className="font-display text-5xl md:text-7xl font-semibold text-[#1A1A1A] mb-4 tracking-tight"
          style={{ animation: 'fadeInUp 0.8s ease forwards' }}
        >
          她迹
        </h1>
        <p
          className="font-serif-cn text-lg md:text-xl text-[#5C5C5C] tracking-widest"
          style={{ animation: 'fadeInUp 0.8s ease 0.2s forwards', opacity: 0 }}
        >
          穿越古今的女性力量 · 照亮考研之路
        </p>
        <p
          className="font-sans-cn text-sm text-[#5C5C5C] mt-6 opacity-60"
          style={{ animation: 'fadeInUp 0.8s ease 0.4s forwards', opacity: 0 }}
        >
          向下滚动探索 · 点击节点展开智识
        </p>
      </div>

      {/* SVG Map */}
      <div className="relative w-full overflow-visible" style={{ height: '2200px' }}>
        <svg
          viewBox="0 0 800 2100"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl"
          style={{ height: '2100px' }}
          preserveAspectRatio="xMidYMin slice"
        >
          <defs>
            <filter
              id="glowFilter"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id="trailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6A0DAD" />
              <stop offset="50%" stopColor="#FF4500" />
              <stop offset="100%" stopColor="#FFD700" />
            </linearGradient>

            <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#BF40BF" />
              <stop offset="50%" stopColor="#FF4500" />
              <stop offset="100%" stopColor="#FFD700" />
            </linearGradient>

            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#BF40BF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#BF40BF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Glow trail */}
          <path
            id="trail-glow"
            d={svgPathD}
            fill="none"
            strokeWidth={12}
            stroke={glowGrad}
            strokeDasharray={dashGlow}
            strokeDashoffset={offsetGlow}
            filter="url(#glowFilter)"
          />

          {/* Main trail */}
          <path
            id="trail-main"
            ref={pathRef}
            d={svgPathD}
            fill="none"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={trailBg}
          />
          <path
            d={svgPathD}
            fill="none"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={trailGrad}
            strokeDasharray={dashMain}
            strokeDashoffset={offsetMain}
          />

          {/* Nodes */}
          {womenNodes.map((node, index) => {
            const isActive = scrollProgress > thresholds[index];
            const isClicked = activeNode === node.id;

            return (
              <g key={node.id}>
                {/* Glow effect for active node */}
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={35}
                    fill="url(#nodeGlow)"
                    style={{
                      animation: 'fadeInUp 0.6s ease forwards',
                    }}
                  />
                )}

                {/* Node circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={28}
                  fill={isActive ? '#FDFBF8' : '#F0EEEB'}
                  stroke={isActive ? '#6A0DAD' : '#D0D0D0'}
                  strokeWidth={2}
                  style={{
                    transition: 'all 0.5s ease',
                    cursor: 'pointer',
                  }}
                  onClick={() => setActiveNode(isClicked ? null : node.id)}
                />

                {/* Avatar text placeholder - use initials */}
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fill={isActive ? '#6A0DAD' : '#B0B0B0'}
                  fontSize="13"
                  fontFamily="'Noto Serif SC', serif"
                  fontWeight="500"
                  style={{ pointerEvents: 'none', transition: 'all 0.5s ease' }}
                >
                  {node.name.slice(0, 2)}
                </text>

                {/* Node label - name and era */}
                {isActive && (
                  <g style={{ animation: 'fadeInUp 0.6s ease forwards' }}>
                    <text
                      x={node.x + (index % 2 === 0 ? 45 : -45)}
                      y={node.y - 8}
                      textAnchor={index % 2 === 0 ? 'start' : 'end'}
                      fill="#1A1A1A"
                      fontSize="15"
                      fontFamily="'Noto Serif SC', serif"
                      fontWeight="600"
                    >
                      {node.name}
                    </text>
                    <text
                      x={node.x + (index % 2 === 0 ? 45 : -45)}
                      y={node.y + 10}
                      textAnchor={index % 2 === 0 ? 'start' : 'end'}
                      fill="#5C5C5C"
                      fontSize="11"
                      fontFamily="'Noto Sans SC', sans-serif"
                    >
                      {node.era}
                    </text>
                    <text
                      x={node.x + (index % 2 === 0 ? 45 : -45)}
                      y={node.y + 26}
                      textAnchor={index % 2 === 0 ? 'start' : 'end'}
                      fill="#6A0DAD"
                      fontSize="10"
                      fontFamily="'Noto Sans SC', sans-serif"
                      opacity={0.7}
                    >
                      {node.subject}
                    </text>
                  </g>
                )}

                {/* ForeignObject for MessageCard */}
                {isClicked && isActive && (
                  <foreignObject
                    x={node.x + (index % 2 === 0 ? 40 : -300)}
                    y={node.y - 80}
                    width="260"
                    height="160"
                    style={{ zIndex: 20 }}
                  >
                    <MessageCard
                      isOpen={true}
                      text={`"${node.quote}"\n\n——${node.name}\n\n${node.insight}`}
                    />
                  </foreignObject>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
