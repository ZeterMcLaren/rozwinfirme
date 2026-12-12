import type { ReactNode } from 'react';

interface SectionTitleProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export default function SectionTitle({ children, id, className = '' }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={`font-display text-3xl font-semibold tracking-tight text-silver sm:text-4xl md:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}
