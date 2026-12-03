import React from 'react';

const primaryBaseClasses =
  'btn-sheen group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.97] bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_30px_-8px_rgba(0,0,0,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_0_32px_-6px_rgba(255,255,255,0.28)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_34px_-6px_rgba(99,102,241,0.4)] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_0_40px_-4px_rgba(129,140,248,0.45)] cursor-pointer';

const secondaryBaseClasses =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-200 active:scale-[0.97] bg-zinc-900/[0.04] dark:bg-white/[0.04] backdrop-blur-md border border-zinc-900/12 dark:border-white/10 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-900/[0.08] dark:hover:bg-white/[0.09] hover:border-zinc-900/25 dark:hover:border-white/25 cursor-pointer';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function PrimaryTactileLink({
  children,
  className = '',
  ...props
}: LinkProps) {
  return (
    <a className={`${primaryBaseClasses} ${className}`} {...props}>
      {children}
    </a>
  );
}

export function PrimaryTactileButton({
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${primaryBaseClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryGlassLink({
  children,
  className = '',
  ...props
}: LinkProps) {
  return (
    <a className={`${secondaryBaseClasses} ${className}`} {...props}>
      {children}
    </a>
  );
}

export function SecondaryGlassButton({
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${secondaryBaseClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
