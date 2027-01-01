import React from 'react';

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  showLine?: boolean;
  linePosition?: 'top' | 'bottom';
  className?: string;
  variant?: 'dark' | 'light';
}

/** 区块标题：花体装饰符 + 衬线渐变主标题 + 渐变细线 */
export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  align = 'center',
  showLine = false,
  linePosition = 'bottom',
  className = '',
}) => {
  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const lineAlignStyles = {
    left: 'mr-auto',
    center: 'mx-auto',
    right: 'ml-auto',
  };

  return (
    <div className={`mb-12 flex flex-col ${alignStyles[align]} ${className}`}>
      {showLine && linePosition === 'top' && (
        <div className={`w-24 hairline mb-6 ${lineAlignStyles[align]}`} />
      )}

      <div className={`flex items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="glyph-script text-xl leading-none">✦</span>
        <span className="font-editorial text-accent/80 text-xs tracking-[0.35em] uppercase">
          DONG TIANFEI
        </span>
        <span className="glyph-script text-xl leading-none">✧</span>
      </div>

      <h2 className="font-serif text-gradient text-3xl md:text-5xl font-semibold tracking-wide">
        {title}
      </h2>

      {subtitle && (
        <p className={`text-sm md:text-base text-text-secondary mt-4 max-w-2xl leading-relaxed ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}

      {showLine && linePosition === 'bottom' && (
        <div className={`w-24 hairline mt-6 ${lineAlignStyles[align]}`} />
      )}
    </div>
  );
};
