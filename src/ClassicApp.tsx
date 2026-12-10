import { AppProviders } from '@/providers/AppProviders';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { NoiseOverlay } from '@/components/effects/NoiseOverlay';
import { ScrollProgress } from '@/components/effects/ScrollProgress';
import { GridBackground } from '@/components/effects/GridBackground';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Home } from '@/pages/Home';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';

// Fonts only the classic site uses — loaded with it, not on every visit to the story site.
const fonts = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700;900&family=Manrope:wght@400;500;600;700&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap' });
document.head.append(fonts);

export default function ClassicApp() {
  return (
    <AppProviders>
      <CustomCursor />
      <NoiseOverlay />
      <ScrollProgress />
      <GridBackground />
      <PageWrapper>
        <Home />
      </PageWrapper>
      <Toaster 
        position="bottom-right"
        toastOptions={{
          className: '!bg-white !text-black !border-4 !border-black !rounded-none !shadow-neo-sm !font-display !font-bold',
          style: {
            background: '#FFFDF5',
            color: '#000000',
            border: '4px solid #000000',
            borderRadius: '0px',
          }
        }}
      />
    </AppProviders>
  );
}


