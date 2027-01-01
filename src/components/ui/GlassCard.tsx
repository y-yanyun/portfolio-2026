import React from 'react';

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  opacity?: number;
  blur?: number;
  borderOpacity?: number;
}

/** 深色毛玻璃卡片 */
export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  opacity = 0.05,
  blur = 16,
  borderOpacity = 0.12,
}) => {
  const glassStyles = {
    background: `rgba(255, 255, 255, ${opacity})`,
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    border: `1px solid rgba(255, 255, 255, ${borderOpacity})`,
  };

  return (
    <div className={`rounded-lg overflow-hidden ${className}`} style={glassStyles}>
      {children}
    </div>
  );
};
