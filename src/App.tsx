import Navbar from './components/Navbar';
import ThoughtMap from './sections/ThoughtMap';
import TransitionSection from './sections/TransitionSection';
import StudyDashboard from './sections/StudyDashboard';
import QnAHub from './sections/QnAHub';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF8]">
      <Navbar />
      <ThoughtMap />
      <TransitionSection />
      <StudyDashboard />
      <QnAHub />

      {/* Footer */}
      <footer className="py-12 text-center bg-[#F4F0EB] border-t border-[#E5E5E5]">
        <p className="font-serif-cn text-lg text-[#1A1A1A] mb-2">她迹</p>
        <p className="font-sans-cn text-xs text-[#5C5C5C] mb-4">
          以古今女性之智，照亮考研之路
        </p>
        <p className="font-sans-cn text-xs text-[#B0B0B0]">
          法硕非法学 · 考研智识罗盘
        </p>
      </footer>
    </div>
  );
}
