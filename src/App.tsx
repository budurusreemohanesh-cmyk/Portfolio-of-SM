import { lazy, Suspense, useEffect, useState } from 'react';
import StoryApp from '@/story/StoryApp';

const ClassicApp = lazy(() => import('./ClassicApp'));
const Admin = lazy(() => import('@/story/admin/Admin'));
const route = () => window.location.hash.slice(1);

export default function App() {
  const [page, setPage] = useState(route);

  useEffect(() => {
    const sync = () => { setPage(route()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  if (page === 'admin') return <Suspense fallback={null}><Admin /></Suspense>;
  if (page !== 'classic') return <StoryApp />;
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
