import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'accent' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

/** 深色玻璃质感标签 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-white/5 text-text-secondary border border-white/10',
    primary: 'bg-white/10 text-text-primary border border-white/15',
    secondary: 'bg-accent/12 text-accent border border-accent/25',
    accent: 'bg-accent/12 text-accent border border-accent/25',
    outline: 'border border-accent/30 text-primary/90 bg-transparent',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium tracking-wide backdrop-blur-sm ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
};
