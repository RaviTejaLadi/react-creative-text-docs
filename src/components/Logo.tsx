import { useId } from 'react';
import { Text } from 'kalki-ui';
import { cn } from '@/lib/utils';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

interface LogoProps {
  compact?: boolean;
  iconOnly?: boolean;
  size?: LogoSize;
  className?: string;
}

const ICON_SIZES: Record<LogoSize, string> = {
  sm: 'h-6 w-6',
  md: 'h-7 w-7',
  lg: 'h-9 w-9',
  xl: 'h-12 w-12',
};

const TITLE_SIZES: Record<LogoSize, string> = {
  sm: 'text-[12.5px]',
  md: 'text-[13.5px]',
  lg: 'text-[15px]',
  xl: 'text-[18px]',
};

export const LogoMark = ({
  size = 'md',
  className,
}: {
  size?: LogoSize;
  className?: string;
}) => {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      className={cn(
        'shrink-0 select-none drop-shadow-[0_1px_2px_rgba(15,23,42,0.22)] dark:drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]',
        ICON_SIZES[size],
        className
      )}
    >
      <defs>
        <linearGradient
          id={id('bg')}
          x1="64"
          y1="32"
          x2="448"
          y2="480"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="48%" stopColor="#132347" />
          <stop offset="100%" stopColor="#0A1020" />
        </linearGradient>

        <radialGradient
          id={id('blue')}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(388 112) rotate(135) scale(340)"
        >
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#2563EB" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>

        <radialGradient
          id={id('violet')}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(116 404) rotate(-40) scale(300)"
        >
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#6366F1" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id={id('sheen')}
          x1="256"
          y1="16"
          x2="256"
          y2="250"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id={id('rim')}
          x1="256"
          y1="16"
          x2="256"
          y2="496"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.3" />
        </linearGradient>

        <linearGradient
          id={id('depth')}
          x1="140"
          y1="118"
          x2="390"
          y2="390"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>

        <linearGradient
          id={id('front')}
          x1="256"
          y1="112"
          x2="256"
          y2="368"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCE6F8" />
        </linearGradient>

        <linearGradient
          id={id('ribbon')}
          x1="116"
          y1="406"
          x2="404"
          y2="368"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#FB7185" />
        </linearGradient>

        <linearGradient
          id={id('spark')}
          x1="364"
          y1="88"
          x2="424"
          y2="148"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        <clipPath id={id('clip')}>
          <path d="M148 16 H364 C448 16 496 64 496 148 V364 C496 448 448 496 364 496 H148 C64 496 16 448 16 364 V148 C16 64 64 16 148 16 Z" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id('clip')})`}>
        <rect x="16" y="16" width="480" height="480" fill={`url(#${id('bg')})`} />
        <rect x="16" y="16" width="480" height="480" fill={`url(#${id('blue')})`} />
        <rect x="16" y="16" width="480" height="480" fill={`url(#${id('violet')})`} />
        <path
          d="M16 16 H496 V196 C380 250 132 250 16 196 Z"
          fill={`url(#${id('sheen')})`}
        />

        {/* Layered depth T */}
        <g transform="translate(18 18)" opacity="0.9">
          <path
            d="M128 106 H364 C376.15 106 386 115.85 386 128 V150 C386 162.15 376.15 172 364 172 H278 V314 C278 326.15 268.15 336 256 336 H232 C219.85 336 210 326.15 210 314 V172 H128 C115.85 172 106 162.15 106 150 V128 C106 115.85 115.85 106 128 106 Z"
            fill={`url(#${id('depth')})`}
          />
        </g>

        {/* Crisp white foreground T */}
        <path
          d="M128 102 H364 C376.15 102 386 111.85 386 124 V146 C386 158.15 376.15 168 364 168 H278 V310 C278 322.15 268.15 332 256 332 H232 C219.85 332 210 322.15 210 310 V168 H128 C115.85 168 106 158.15 106 146 V124 C106 111.85 115.85 102 128 102 Z"
          fill={`url(#${id('front')})`}
        />

        {/* Expressive gradient bezier arc */}
        <path
          d="M126 418 C192 388 320 388 386 418"
          stroke={`url(#${id('ribbon')})`}
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />

        {/* Subtle sparkle accent */}
        <path
          d="M418 58 C421 76 426 81 444 84 C426 87 421 92 418 110 C415 92 410 87 392 84 C410 81 415 76 418 58 Z"
          fill={`url(#${id('spark')})`}
        />
      </g>

      <path
        d="M148 20 H364 C446 20 492 66 492 148 V364 C492 446 446 492 364 492 H148 C66 492 20 446 20 364 V148 C20 66 66 20 148 20 Z"
        stroke={`url(#${id('rim')})`}
        strokeWidth="8"
        fill="none"
      />
    </svg>
  );
};

const Logo = ({
  compact = false,
  iconOnly = false,
  size = 'md',
  className,
}: LogoProps) => {
  return (
    <span className={cn('inline-flex min-w-0 items-center gap-2', className)}>
      <LogoMark size={size} />
      {!iconOnly && (
        <span className="flex min-w-0 flex-col leading-none">
          <Text
            strong
            size="sm"
            className={cn(
              'truncate font-semibold tracking-[-0.02em] text-foreground leading-none',
              TITLE_SIZES[size]
            )}
          >
            Creative Text
          </Text>
          {!compact && (
            <Text
              variant="secondary"
              size="xs"
              className="mt-0.5 text-[10px] font-medium leading-none tracking-[0.01em] text-muted-foreground"
            >
              Kalki UI Ecosystem
            </Text>
          )}
        </span>
      )}
    </span>
  );
};

export default Logo;
