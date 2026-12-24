import { GlassButton, LiquidGlass, useBrowserDetection } from '@creativoma/liquid-glass';
import type { ReactNode } from 'react';

export interface LiquidGlassCardProps {
  as?: 'div' | 'nav' | 'button' | 'a' | 'article' | 'section';
  variant?: 'regular' | 'clear' | 'accent' | 'flat';
  className?: string;
  contentClassName?: string;
  refraction?: number;
  backdropBlur?: number;
  tintColor?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  nativeDisabled?: boolean;
  ariaLabel?: string;
  children: ReactNode;
}

export function LiquidGlassCard({
  as = 'div',
  variant = 'regular',
  className = '',
  contentClassName = '',
  refraction,
  backdropBlur,
  tintColor,
  href,
  onClick,
  type = 'button',
  nativeDisabled = false,
  ariaLabel,
  children,
}: LiquidGlassCardProps) {
  const { supportsRefraction, useSimplifiedFilter, prefersReducedTransparency } =
    useBrowserDetection();

  const isGlassDisabled = prefersReducedTransparency;
  const effectiveRefraction =
    !isGlassDisabled && supportsRefraction && !useSimplifiedFilter
      ? (refraction ?? 0.72)
      : 0;

  const effectiveBlur = backdropBlur ?? (variant === 'clear' ? 8 : 14);
  const effectiveTint =
    tintColor ??
    (variant === 'accent'
      ? 'rgba(255, 85, 0, 0.14)'
      : variant === 'clear'
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(20, 20, 24, 0.58)');

  const shellClass = `lg-rim-shell ${isGlassDisabled ? 'bg-[var(--lg-glass-thick)]' : ''} ${className}`.trim();
  const dataAttrs = {
    'data-glass-disabled': isGlassDisabled ? 'true' : 'false',
    'data-glass-variant': variant,
  };

  if (variant === 'flat') {
    const flatShellClass = `lg-rim-shell lg-flat-shell ${isGlassDisabled ? 'bg-[var(--lg-glass-thick)]' : ''} ${className} ${contentClassName}`.trim();

    if (as === 'button') {
      return (
        <button
          type={type}
          onClick={onClick}
          disabled={nativeDisabled}
          className={flatShellClass}
          aria-label={ariaLabel}
          {...dataAttrs}
        >
          {children}
        </button>
      );
    }

    if (as === 'a') {
      return (
        <a
          href={nativeDisabled ? undefined : href}
          onClick={nativeDisabled ? undefined : onClick}
          aria-disabled={nativeDisabled || undefined}
          className={flatShellClass}
          aria-label={ariaLabel}
          {...dataAttrs}
        >
          {children}
        </a>
      );
    }

    if (as === 'nav') {
      return (
        <nav className={flatShellClass} aria-label={ariaLabel} {...dataAttrs}>
          {children}
        </nav>
      );
    }

    if (as === 'article') {
      return (
        <article className={flatShellClass} aria-label={ariaLabel} {...dataAttrs}>
          {children}
        </article>
      );
    }

    if (as === 'section') {
      return (
        <section className={flatShellClass} aria-label={ariaLabel} {...dataAttrs}>
          {children}
        </section>
      );
    }

    return (
      <div className={flatShellClass} aria-label={ariaLabel} {...dataAttrs}>
        {children}
      </div>
    );
  }

  if (as === 'button') {
    return (
      <GlassButton
        as="button"
        type={type}
        onClick={onClick}
        disabled={nativeDisabled}
        effect={!isGlassDisabled}
        backdropBlur={effectiveBlur}
        tintColor={effectiveTint}
        refraction={effectiveRefraction}
        className={`p-0 ${shellClass}`.trim()}
        contentClassName={contentClassName}
        aria-label={ariaLabel}
        {...dataAttrs}
      >
        {children}
      </GlassButton>
    );
  }

  if (as === 'a') {
    return (
      <GlassButton
        as="a"
        href={href}
        onClick={onClick}
        disabled={nativeDisabled}
        effect={!isGlassDisabled}
        backdropBlur={effectiveBlur}
        tintColor={effectiveTint}
        refraction={effectiveRefraction}
        className={`p-0 ${shellClass}`.trim()}
        contentClassName={contentClassName}
        aria-label={ariaLabel}
        {...dataAttrs}
      >
        {children}
      </GlassButton>
    );
  }

  if (as === 'nav') {
    return (
      <LiquidGlass
        as="nav"
        disabled={isGlassDisabled}
        backdropBlur={effectiveBlur}
        tintColor={effectiveTint}
        refraction={effectiveRefraction}
        className={shellClass}
        contentClassName={contentClassName}
        aria-label={ariaLabel}
        {...dataAttrs}
      >
        {children}
      </LiquidGlass>
    );
  }

  if (as === 'article') {
    return (
      <LiquidGlass
        as="article"
        disabled={isGlassDisabled}
        backdropBlur={effectiveBlur}
        tintColor={effectiveTint}
        refraction={effectiveRefraction}
        className={shellClass}
        contentClassName={contentClassName}
        aria-label={ariaLabel}
        {...dataAttrs}
      >
        {children}
      </LiquidGlass>
    );
  }

  if (as === 'section') {
    return (
      <LiquidGlass
        as="section"
        disabled={isGlassDisabled}
        backdropBlur={effectiveBlur}
        tintColor={effectiveTint}
        refraction={effectiveRefraction}
        className={shellClass}
        contentClassName={contentClassName}
        aria-label={ariaLabel}
        {...dataAttrs}
      >
        {children}
      </LiquidGlass>
    );
  }

  return (
    <LiquidGlass
      as="div"
      disabled={isGlassDisabled}
      backdropBlur={effectiveBlur}
      tintColor={effectiveTint}
      refraction={effectiveRefraction}
      className={shellClass}
      contentClassName={contentClassName}
      aria-label={ariaLabel}
      {...dataAttrs}
    >
      {children}
    </LiquidGlass>
  );
}
