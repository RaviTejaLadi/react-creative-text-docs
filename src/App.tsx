import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from 'react-router-dom';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { CommandDialog } from '@/components/ui/command';
import { Navigation } from '@/components/navigation';
import { SearchProvider } from '@/components/search-provider';
import { HomePage } from '@/pages/home';
import { GettingStartedPage } from '@/pages/getting-started';
import { APIReferencePage } from '@/pages/api-reference';
import { ExamplesPage } from '@/pages/examples';
import { useSearch } from './context/useSearch';
import { Input } from './components/ui/input';
import { Search } from 'lucide-react';
import MITLicensePage from './pages/MITLicensePage';
import Faqs from './pages/Faqs';

function AppContent() {
  const { isOpen, setIsOpen, searchResults, searchQuery, setSearchQuery } =
    useSearch();
  const navigate = useNavigate();
  return (
    <div className="relative w-full min-h-screen">
      <div className="grain" aria-hidden="true" />
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/getting-started" element={<GettingStartedPage />} />
          <Route path="/api-reference" element={<APIReferencePage />} />
          <Route path="/examples" element={<ExamplesPage />} />
          <Route path="/license" element={<MITLicensePage />} />
          <Route path="/faqs" element={<Faqs />} />
        </Routes>
      </main>

      <CommandDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        showCloseButton={false}
      >
        <div className="p-4 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              autoFocus
              type="search"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          {/* Results */}
          <div className="max-h-72 overflow-y-auto space-y-2">
            {searchResults.length > 0 ? (
              searchResults.map((result, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-muted hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => {
                    setIsOpen(false);
                    navigate(result.path);
                  }}
                >
                  <div className="font-medium text-foreground">
                    {result.title}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {result.description}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-sm text-muted-foreground py-6">
                No results found.
              </div>
            )}
          </div>
        </div>
      </CommandDialog>

      <Toaster />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="react-creative-text-theme">
      <SearchProvider>
        <Router>
          <AppContent />
        </Router>
      </SearchProvider>
    </ThemeProvider>
  );
}

export default App;
