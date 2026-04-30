import { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Landmark,
  Scale,
  Scroll,
  Star,
  BookmarkPlus,
  CheckCircle2,
  Circle,
  Quote,
  RefreshCw,
} from 'lucide-react';
import { subjectsData, quotes } from '../data/studyData';
import type { SubjectData, StudyMaterial } from '../data/studyData';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-5 h-5" />,
  Landmark: <Landmark className="w-5 h-5" />,
  Scale: <Scale className="w-5 h-5" />,
  Scroll: <Scroll className="w-5 h-5" />,
};

function CircularProgress({
  progress,
  size = 140,
}: {
  progress: number;
  size?: number;
}) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E5E5E5"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6A0DAD" />
            <stop offset="100%" stopColor="#FF4500" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-semibold text-[#1A1A1A]">
          {progress}%
        </span>
        <span className="font-sans-cn text-xs text-[#5C5C5C] mt-1">总进度</span>
      </div>
    </div>
  );
}

function PhaseTable({ subject }: { subject: SubjectData }) {
  return (
    <div className="space-y-6">
      {subject.phases.map((phase, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl p-6 border border-[#E5E5E5] hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: subject.color }}
              >
                {idx + 1}
              </div>
              <div>
                <h4 className="font-serif-cn text-lg font-semibold text-[#1A1A1A]">
                  {phase.phase}
                </h4>
                <p className="font-sans-cn text-xs text-[#5C5C5C]">{phase.timeframe}</p>
              </div>
            </div>
            <span
              className="px-3 py-1 rounded-full text-xs font-sans-cn"
              style={{
                backgroundColor: `${subject.color}15`,
                color: subject.color,
              }}
            >
              {phase.focus}
            </span>
          </div>
          <ul className="space-y-2">
            {phase.tasks.map((task, tIdx) => (
              <li key={tIdx} className="flex items-start gap-2">
                <Circle className="w-4 h-4 text-[#D0D0D0] mt-0.5 flex-shrink-0" />
                <span className="font-sans-cn text-sm text-[#5C5C5C]">{task}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function MaterialCard({
  material,
  subjectColor,
  onBookmark,
  bookmarked,
}: {
  material: StudyMaterial;
  subjectColor: string;
  onBookmark: () => void;
  bookmarked: boolean;
}) {
  return (
    <div className="min-w-[260px] bg-white rounded-xl p-5 border border-[#E5E5E5] hover:shadow-lg transition-all hover:-translate-y-1">
      <div className="flex items-start justify-between mb-3">
        <span
          className="px-2 py-0.5 rounded text-[10px] font-sans-cn"
          style={{ backgroundColor: `${subjectColor}15`, color: subjectColor }}
        >
          {material.category}
        </span>
        <button
          onClick={onBookmark}
          className="text-[#D0D0D0] hover:text-[#FFD700] transition-colors"
        >
          <BookmarkPlus
            className={`w-4 h-4 ${bookmarked ? 'fill-[#FFD700] text-[#FFD700]' : ''}`}
          />
        </button>
      </div>
      <h4 className="font-serif-cn text-sm font-semibold text-[#1A1A1A] mb-1 leading-snug">
        {material.title}
      </h4>
      <p className="font-sans-cn text-xs text-[#5C5C5C] mb-3">{material.author}</p>
      <p className="font-sans-cn text-xs text-[#5C5C5C] leading-relaxed mb-3">
        {material.description}
      </p>
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3 h-3 ${
              i < Math.floor(material.rating)
                ? 'fill-[#FFD700] text-[#FFD700]'
                : 'text-[#E5E5E5]'
            }`}
          />
        ))}
        <span className="font-sans-cn text-xs text-[#5C5C5C] ml-1">{material.rating}</span>
      </div>
    </div>
  );
}

export default function StudyDashboard() {
  const [activeSubject, setActiveSubject] = useState(0);
  const [bookmarkedMaterials, setBookmarkedMaterials] = useState<Set<string>>(new Set());
  const [currentQuote, setCurrentQuote] = useState(0);
  const [quoteVisible, setQuoteVisible] = useState(true);
  const [progress, setProgress] = useState(35);
  const sectionRef = useRef<HTMLDivElement>(null);

  const subject = subjectsData[activeSubject];

  useEffect(() => {
    const saved = localStorage.getItem('bookmarkedMaterials');
    if (saved) setBookmarkedMaterials(new Set(JSON.parse(saved)));

    const savedProgress = localStorage.getItem('overallProgress');
    if (savedProgress) setProgress(Number(savedProgress));
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'bookmarkedMaterials',
      JSON.stringify([...bookmarkedMaterials])
    );
  }, [bookmarkedMaterials]);

  useEffect(() => {
    localStorage.setItem('overallProgress', String(progress));
  }, [progress]);

  const toggleBookmark = (id: string) => {
    setBookmarkedMaterials((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const refreshQuote = () => {
    setQuoteVisible(false);
    setTimeout(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
      setQuoteVisible(true);
    }, 300);
  };

  return (
    <section
      id="study-dashboard"
      ref={sectionRef}
      className="py-20 px-6 bg-[#F4F0EB]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="font-display text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4"
          >
            学习空间
          </h2>
          <p className="font-serif-cn text-base text-[#5C5C5C] tracking-wider">
            你的考研智识罗盘
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar */}
          <div className="lg:w-1/3 space-y-6">
            {/* Progress Ring */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E5E5] flex flex-col items-center">
              <CircularProgress progress={progress} />
              <div className="mt-4 w-full">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer accent-[#6A0DAD]"
                />
                <p className="font-sans-cn text-xs text-[#5C5C5C] text-center mt-2">
                  拖动调整总进度
                </p>
              </div>
            </div>

            {/* Subject Tabs */}
            <div className="bg-white rounded-2xl p-4 border border-[#E5E5E5]">
              <h3 className="font-serif-cn text-sm font-semibold text-[#1A1A1A] mb-3 px-2">
                科目导航
              </h3>
              <div className="space-y-2">
                {subjectsData.map((sub, idx) => (
                  <button
                    key={sub.id}
                    onClick={() => setActiveSubject(idx)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                      idx === activeSubject
                        ? 'bg-[#F4F0EB] shadow-sm'
                        : 'hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: sub.color }}
                    >
                      {iconMap[sub.icon]}
                    </div>
                    <div>
                      <p
                        className={`font-sans-cn text-sm font-medium ${
                          idx === activeSubject ? 'text-[#1A1A1A]' : 'text-[#5C5C5C]'
                        }`}
                      >
                        {sub.name}
                      </p>
                    </div>
                    {idx === activeSubject && (
                      <CheckCircle2 className="w-4 h-4 text-[#6A0DAD] ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quote Pond */}
            <div className="bg-white rounded-2xl p-5 border border-[#E5E5E5]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Quote className="w-4 h-4 text-[#6A0DAD]" />
                  <h3 className="font-serif-cn text-sm font-semibold text-[#1A1A1A]">
                    智识池塘
                  </h3>
                </div>
                <button
                  onClick={refreshQuote}
                  className="text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
              <div
                className={`transition-all duration-300 ${
                  quoteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
              >
                <p className="font-serif-cn text-sm text-[#5C5C5C] leading-relaxed italic">
                  "{quotes[currentQuote]}"
                </p>
              </div>
            </div>
          </div>

          {/* Right Main Content */}
          <div className="lg:w-2/3 space-y-8">
            {/* Phase Planning */}
            <div>
              <h3 className="font-serif-cn text-xl font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <div
                  className="w-1 h-6 rounded-full"
                  style={{ backgroundColor: subject.color }}
                />
                {subject.name} · 阶段规划
              </h3>
              <PhaseTable subject={subject} />
            </div>

            {/* Materials */}
            <div>
              <h3 className="font-serif-cn text-xl font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <div
                  className="w-1 h-6 rounded-full"
                  style={{ backgroundColor: subject.color }}
                />
                资料推荐
              </h3>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {subject.materials.map((material) => (
                  <MaterialCard
                    key={material.id}
                    material={material}
                    subjectColor={subject.color}
                    onBookmark={() => toggleBookmark(material.id)}
                    bookmarked={bookmarkedMaterials.has(material.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
