'use client';

import React, { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedCard({ children, className = '', delay = 0 }: AnimatedCardProps) {
  return (
    <div 
      className={`
        bg-card text-card-foreground rounded-lg border border-border shadow-sm
        hover:shadow-md transition-all duration-300 hover:scale-[1.02]
        animate-in fade-in slide-in-from-bottom-4
        ${className}
      `}
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: 'both'
      }}
    >
      {children}
    </div>
  );
}
