import React from 'react';
import { Link } from 'react-router-dom';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

/** 渐变与细描边按钮 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  href,
  external = false,
  className = '',
  disabled = false,
  type = 'button',
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-2 focus:ring-offset-bg-primary disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#F3E0CB] via-[#DEB2AC] to-[#B6C2EC] text-[#0B0B10] hover:shadow-glow hover:brightness-110 active:scale-95',
    secondary:
      'bg-accent/15 text-primary border border-accent/30 hover:bg-accent/25 active:scale-95',
    outline:
      'border border-accent/40 text-primary hover:border-accent hover:bg-accent/10 hover:shadow-glow active:scale-95',
    ghost:
      'text-text-secondary hover:text-primary hover:bg-white/5 active:scale-95',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClassName}>
          {children}
        </a>
      );
    }
    return <Link to={href} className={combinedClassName}>{children}</Link>;
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClassName}>
      {children}
    </button>
  );
};
