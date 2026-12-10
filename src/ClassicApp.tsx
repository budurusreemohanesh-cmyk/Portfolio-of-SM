import { AppProviders } from '@/providers/AppProviders';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { NoiseOverlay } from '@/components/effects/NoiseOverlay';
import { ScrollProgress } from '@/components/effects/ScrollProgress';
import { GridBackground } from '@/components/effects/GridBackground';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Home } from '@/pages/Home';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';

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


