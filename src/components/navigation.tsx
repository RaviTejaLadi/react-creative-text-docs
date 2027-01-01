import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Code2,
  ExternalLink,
  Github,
  Home,
  LayoutGrid,
  Menu,
} from 'lucide-react';
import {
  Badge,
  Button,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
  Link,
  LinkButton,
  LinkIcon,
  LinkText,
  ListGroupItem,
  ListGroups,
  Stack,
} from 'kalki-ui';
import { cn } from '@/lib/utils';
import { GITHUB_URL, PACKAGE_VERSION, PARENT_SITE_URL } from '@/lib/site';
import Logo from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';

const navItems = [
  { name: 'Overview', href: '/', desc: 'Studio & highlights', icon: Home },
  {
    name: 'Examples',
    href: '/examples',
    desc: 'Real-world UI & presets',
    icon: LayoutGrid,
  },
  {
    name: 'Getting Started',
    href: '/getting-started',
    desc: 'Install & setup guide',
    icon: BookOpen,
  },
  {
    name: 'API',
    href: '/api-reference',
    desc: 'Props, types & helpers',
    icon: Code2,
  },
];

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <Link
        to="#main-content"
        className="visually-hidden focus:fixed focus:left-3 focus:top-3 focus:z-[120] focus:rounded-md focus:bg-primary focus:px-3.5 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </Link>

      <header className="mac-menu-bar fixed top-0 z-50 flex h-12 w-full items-center px-4 sm:px-6">
        <nav
          aria-label="Primary"
          className="mx-auto hidden w-full max-w-[1200px] min-w-0 items-center justify-between gap-4 lg:flex"
        >
          <Stack direction="row" alignItems="center" spacing={16} className="min-w-0">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 hover:no-underline"
              aria-label="React Creative Text Home"
            >
              <Logo compact size="md" />
              <Badge variant="secondary" size="sm" pill className="font-mono text-[10px] px-1.5 py-0.5">
                v{PACKAGE_VERSION}
              </Badge>
            </Link>

            <span className="h-4 w-px bg-[var(--hairline)]" aria-hidden="true" />

            <div className="flex items-center gap-0.5 rounded-[9px] border border-[var(--hairline)] bg-foreground/[0.035] p-0.5 dark:bg-white/[0.04]">
              {navItems.map((item) => {
                const active = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    variant="subtle"
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex h-7 items-center rounded-[7px] px-3 text-[12.5px] font-medium no-underline transition-all hover:no-underline',
                      active
                        ? 'bg-card text-foreground shadow-[var(--mac-shadow-xs)] hover:text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={6} className="shrink-0">
            <LinkButton
              to={PARENT_SITE_URL}
              target="_blank"
              variant="ghost"
              size="xs"
              className="h-7 gap-1 px-2.5 text-[12.5px] text-muted-foreground hover:text-foreground"
            >
              <LinkText>Kalki UI</LinkText>
              <LinkIcon>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </LinkIcon>
            </LinkButton>

            <ThemeToggle />

            <LinkButton
              to={GITHUB_URL}
              target="_blank"
              variant="ghost"
              size="xs"
              aria-label="View source code on GitHub"
              className="h-7 w-7 p-0"
            >
              <LinkIcon>
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </LinkIcon>
            </LinkButton>
          </Stack>
        </nav>

        <div className="flex w-full min-w-0 items-center justify-between gap-2 lg:hidden">
          <Link
            to="/"
            className="flex min-w-0 shrink items-center gap-2 hover:no-underline"
            aria-label="React Creative Text Home"
          >
            <Logo compact size="md" />
          </Link>

          <Stack direction="row" alignItems="center" spacing={4} className="shrink-0">
            <ThemeToggle />
            <LinkButton
              to={GITHUB_URL}
              target="_blank"
              variant="ghost"
              size="xs"
              aria-label="View source code on GitHub"
              className="h-7 w-7 p-0"
            >
              <LinkIcon>
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </LinkIcon>
            </LinkButton>
            <Button
              type="button"
              variant="outline"
              size="xs"
              className="h-7 w-7 p-0"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </Stack>
        </div>
      </header>

      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        position="left"
        width="292px"
        aria-label="Navigation menu"
      >
        <DrawerHeader closeButton>
          <DrawerTitle className="flex items-center gap-2">
            <Logo compact size="md" />
            <Badge variant="secondary" pill size="sm" className="font-mono text-[10px] px-1.5 py-0.5">
              v{PACKAGE_VERSION}
            </Badge>
          </DrawerTitle>
        </DrawerHeader>
        <DrawerBody className="space-y-4">
          <nav aria-label="Mobile" className="space-y-4">
            <ListGroups showArrows size="sm">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.href;
                return (
                  <ListGroupItem
                    key={item.name}
                    icon={<Icon className={cn('h-4 w-4', active && 'text-primary')} aria-hidden="true" />}
                    label={item.name}
                    description={item.desc}
                    className={active ? 'bg-primary-soft/60' : undefined}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate(item.href);
                    }}
                  />
                );
              })}
            </ListGroups>

            <ListGroups showArrows size="sm">
              <ListGroupItem
                icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
                label="Kalki UI Components"
                description="Explore the parent library"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.open(PARENT_SITE_URL, '_blank', 'noopener,noreferrer');
                }}
              />
              <ListGroupItem
                icon={<Github className="h-4 w-4" aria-hidden="true" />}
                label="GitHub Repository"
                description="Source code & issues"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
                }}
              />
            </ListGroups>
          </nav>
        </DrawerBody>
      </Drawer>
    </>
  );
}
