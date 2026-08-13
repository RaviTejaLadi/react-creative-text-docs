import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'kalki-ui-toast';
import { ThemeProvider, useTheme } from '@/components/theme-provider';
import { Navigation } from '@/components/navigation';
import { HomePage } from '@/pages/home';
import { GettingStartedPage } from '@/pages/getting-started';
import { APIReferencePage } from '@/pages/api-reference';
import { ExamplesPage } from '@/pages/examples';
import Footer from './components/Footer';

function AppContent() {
  const { resolvedTheme } = useTheme();

  return (
    <div className="relative flex min-h-screen min-w-0 flex-col overflow-x-clip bg-background">
      <Navigation />
      <main className="min-w-0 flex-1 overflow-x-clip pt-14">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/getting-started" element={<GettingStartedPage />} />
          <Route path="/api-reference" element={<APIReferencePage />} />
          <Route path="/examples" element={<ExamplesPage />} />
        </Routes>
      </main>
      <Footer />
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
