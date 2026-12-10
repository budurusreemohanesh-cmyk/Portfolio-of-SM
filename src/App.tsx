import { lazy, Suspense, useEffect, useState } from 'react';
import StoryApp from '@/story/StoryApp';

const ClassicApp = lazy(() => import('./ClassicApp'));
const isClassic = () => window.location.hash === '#classic';

export default function App() {
  const [classic, setClassic] = useState(isClassic);

  useEffect(() => {
    const sync = () => { setClassic(isClassic()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  if (!classic) return <StoryApp onClassic={() => { window.location.hash = 'classic'; }} />;
  return (
    <Suspense fallback={null}>
      <ClassicApp />
      <button
        onClick={() => { history.pushState('', '', window.location.pathname); window.dispatchEvent(new HashChangeEvent('hashchange')); }}
        className="fixed bottom-4 left-4 z-[200] border-4 border-black bg-[#FF6B6B] px-4 py-2 font-black uppercase text-black shadow-neo-sm"
      >
        ▶ Story mode
      </button>
    </Suspense>
  );
}
