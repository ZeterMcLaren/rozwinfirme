import type { ReactNode } from 'react';

interface ButtonLinkProps {
  href: string;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  className?: string;
  children: ReactNode;
}

export default function ButtonLink({
  href,
  variant = 'primary',
  external = false,
  className = '',
  children,
}: ButtonLinkProps) {
  const base = variant === 'primary' ? 'btn-gold' : 'btn-outline';
  return (
    <a
      href={href}
      className={`${base} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
