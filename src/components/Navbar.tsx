import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-serif-cn text-xl font-semibold text-[#1A1A1A] tracking-wider hover:text-[#6A0DAD] transition-colors"
        >
          她迹
        </button>
        <div className="flex gap-8">
          <button
            onClick={() => scrollToSection('thought-map')}
            className="font-sans-cn text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors tracking-wide"
          >
            思绪地图
          </button>
          <button
            onClick={() => scrollToSection('study-dashboard')}
            className="font-sans-cn text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors tracking-wide"
          >
            学习空间
          </button>
          <button
            onClick={() => scrollToSection('qa-hub')}
            className="font-sans-cn text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors tracking-wide"
          >
            答疑馆
          </button>
        </div>
      </div>
    </nav>
  );
}
