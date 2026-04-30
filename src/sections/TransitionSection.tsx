import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function TransitionSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative py-32 text-center bg-gradient-to-b from-[#FDFBF8] to-[#F4F0EB]"
    >
      <div
        className={`transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="flex justify-center mb-6">
          <ChevronDown className="w-8 h-8 text-[#6A0DAD] animate-bounce" />
        </div>
        <p className="font-serif-cn text-xl md:text-2xl text-[#1A1A1A] tracking-wider">
          星光已汇成灯塔，现在，点亮你的书桌
        </p>
        <div className="mt-8 flex justify-center">
          <div className="w-px h-16 bg-gradient-to-b from-[#6A0DAD] to-transparent" />
        </div>
      </div>
    </div>
  );
}
