import { useId } from 'react';
import type { SVGProps } from 'react';

export interface ApertureMotifProps {
  size?: number;
  className?: string;
  variant?: 'ring' | 'solid-badge' | 'streaks';
  animated?: boolean;
  svgProps?: SVGProps<SVGSVGElement>;
}

export function ApertureMotif({
  size = 48,
  className = '',
  variant = 'ring',
  animated = false,
  svgProps,
}: ApertureMotifProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `pm-grad-${uid}`;
  const streakGradId = `pm-streak-${uid}`;
  const motionClass = animated ? 'motion-safe:animate-[spin_28s_linear_infinite]' : '';

  if (variant === 'streaks') {
    return (
      <svg
        width={size}
        height={Math.round(size * 0.48)}
        viewBox="0 0 100 48"
        fill="none"
        aria-hidden="true"
        className={className}
        {...svgProps}
      >
        <defs>
          <linearGradient id={streakGradId} x1="0" y1="24" x2="100" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4D00" stopOpacity="0" />
            <stop offset="45%" stopColor="#FF7A00" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
        </defs>
        <rect x="8" y="6" width="68" height="5" rx="2.5" fill={`url(#${streakGradId})`} opacity="0.72" />
        <rect x="0" y="21" width="94" height="6" rx="3" fill={`url(#${streakGradId})`} />
        <rect x="18" y="37" width="58" height="5" rx="2.5" fill={`url(#${streakGradId})`} opacity="0.78" />
      </svg>
    );
  }

  if (variant === 'solid-badge') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${motionClass} ${className}`.trim()}
        {...svgProps}
      >
        <defs>
          <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4D00" />
            <stop offset="50%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="28" fill="#0E0E11" stroke={`url(#${gradId})`} strokeWidth="2.5" />
        <g transform="translate(32 32)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 -20 L11.5 -5 L2.5 -5 Z"
              fill={`url(#${gradId})`}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="6" fill="#050505" stroke={`url(#${gradId})`} strokeWidth="2" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${motionClass} ${className}`.trim()}
      {...svgProps}
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4D00" />
          <stop offset="50%" stopColor="#FF7A00" />
          <stop offset="100%" stopColor="#FFB800" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="27" stroke={`url(#${gradId})`} strokeWidth="2" strokeOpacity="0.9" />
      <circle
        cx="32"
        cy="32"
        r="21"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.28"
        strokeDasharray="4 4"
      />
      <g transform="translate(32 32)" stroke={`url(#${gradId})`} strokeWidth="1.8" strokeLinecap="round">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line key={deg} x1="-4" y1="-19" x2="10" y2="-6" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="7.5" stroke={`url(#${gradId})`} strokeWidth="1.8" />
      </g>
    </svg>
  );
}
