import { Link } from 'react-router-dom';
import Logo from '@/components/Logo';
import { AUTHOR_URL, GITHUB_URL, PARENT_SITE_URL } from '@/lib/site';

const Footer = () => {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="container flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10">
        <Link to="/" className="inline-flex items-center" aria-label="React Creative Text">
          <Logo />
        </Link>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
        >
          <Link to="/getting-started" className="transition-colors hover:text-foreground">
            Docs
          </Link>
          <Link to="/examples" className="transition-colors hover:text-foreground">
            Examples
          </Link>
          <a
            href={PARENT_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Kalki UI
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </nav>

        <p className="text-xs text-muted-foreground">
          Designed and developed by{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={AUTHOR_URL}
            className="font-medium text-foreground transition-colors hover:text-primary"
            aria-label="Ravi Teja Ladi"
          >
            Ravi Teja Ladi
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
