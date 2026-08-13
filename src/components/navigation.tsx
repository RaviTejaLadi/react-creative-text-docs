import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Menu } from 'lucide-react';
import { Button } from 'kalki-ui';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { GITHUB_URL, PARENT_SITE_URL } from '@/lib/site';
import Logo from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Getting Started', href: '/getting-started' },
  { name: 'API', href: '/api-reference' },
  { name: 'Examples', href: '/examples' },
];

export function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const linkClass = (href: string, compact = false) =>
    cn(
      'inline-flex items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground',
      compact ? 'h-9' : 'h-8',
      location.pathname === href
        ? 'bg-muted text-foreground'
        : 'text-muted-foreground'
    );

  return (
    <>
      <header className="fixed top-0 z-50 flex h-14 w-full items-center border-b border-border/70 bg-background/80 px-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 sm:px-6 lg:px-10">
      <nav className="hidden w-full min-w-0 items-center justify-between gap-4 lg:flex">
        <div className="flex min-w-0 items-center gap-6">
          <Link to="/" className="w-auto shrink-0" aria-label="React Creative Text">
            <Logo />
          </Link>
          <div className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <Link key={item.name} to={item.href} className={linkClass(item.href)}>
                {item.name}
              </Link>
            ))}
            <a
              href={PARENT_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Components
            </a>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <ThemeToggle />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="xs" aria-label="View source code">
              <Github className="h-4 w-4" />
            </Button>
          </a>
        </div>
      </nav>

      <div className="flex w-full min-w-0 items-center justify-between gap-2 lg:hidden">
        <Link to="/" className="min-w-0 shrink" aria-label="React Creative Text">
          <Logo />
        </Link>
        <div className="flex shrink-0 items-center gap-1.5">
          <ThemeToggle />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="xs" aria-label="View source code">
              <Github className="h-4 w-4" />
            </Button>
          </a>
          <Button
            type="button"
            variant="outline"
            size="xs"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="z-[100] w-[min(16rem,100vw)] p-0">
          <SheetHeader className="border-b border-border/70 px-4 py-4 pr-12 text-left">
            <SheetTitle>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={linkClass(item.href, true)}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a
              href={PARENT_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Kalki UI Components
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
