import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  clickable?: boolean;
  onClick?: () => void;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  bordered?: boolean;
}

/** 深色半透明卡片 */
export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  clickable = false,
  onClick,
  bordered = false,
}) => {
  const baseStyles = 'surface rounded-lg overflow-hidden transition-all duration-300';
  const hoverStyles = clickable ? 'cursor-pointer surface-hover' : '';
  const borderStyles = bordered ? 'border-white/15' : '';

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${borderStyles} ${className}`}
      onClick={clickable ? onClick : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
    >
      {children}
    </div>
  );
};
