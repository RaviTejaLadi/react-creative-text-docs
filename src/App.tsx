import { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { ScrollToTop } from 'kalki-ui';
import { Toaster } from 'kalki-ui-toast';
import { ThemeProvider, useTheme } from '@/components/theme-provider';
import { Navigation } from '@/components/navigation';
import { HomePage } from '@/pages/home';
import { GettingStartedPage } from '@/pages/getting-started';
import { APIReferencePage } from '@/pages/api-reference';
import { ExamplesPage } from '@/pages/examples';
import Footer from './components/Footer';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'React Creative Text — Kalki UI Typography Docs',
  '/examples': 'Real-World Examples | React Creative Text',
  '/getting-started': 'Getting Started | React Creative Text',
  '/api-reference': 'API Reference | React Creative Text',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    document.title =
      ROUTE_TITLES[pathname] ?? 'React Creative Text — Kalki UI Typography Docs';
  }, [pathname]);
  return null;
}

function AppContent() {
  const { resolvedTheme } = useTheme();

  return (
    <div className="relative flex min-h-[100dvh] min-w-0 flex-col overflow-x-clip bg-background">
      <RouteEffects />
      <Navigation />
      <main id="main-content" className="min-w-0 flex-1 overflow-x-clip pt-12">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/getting-started" element={<GettingStartedPage />} />
          <Route path="/api-reference" element={<APIReferencePage />} />
          <Route path="/examples" element={<ExamplesPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop
        threshold={360}
        position="right"
        variant="outline"
        size="md"
      />
      <Toaster position="top-center" theme={resolvedTheme} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="react-creative-text-theme">
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
