import React from 'react';
import { FadeIn } from '@components/animation/FadeIn';

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
  title: string;
  icon?: React.ReactNode;
}

export const Timeline: React.FC<TimelineProps> = ({ items, title, icon }) => {
  return (
    <div className="w-full">
      <FadeIn direction="up" delay={0.1}>
        <h3 className="font-serif text-gradient text-2xl mb-8 flex items-center gap-3">
          {icon && <span className="text-accent">{icon}</span>}
          {title}
        </h3>
      </FadeIn>

      <div className="relative">
        <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent/50 via-white/15 to-white/5" />

        <div className="space-y-7">
          {items.map((item, index) => (
            <FadeIn key={item.id} direction="left" delay={0.1 + index * 0.12} distance={24}>
              <div className="relative pl-10 md:pl-14">
                <div className="absolute left-0 top-1.5 w-4 h-4 md:w-6 md:h-6 rounded-full bg-bg-primary border-[3px] border-accent/60 shadow-glow z-10" />
                <div className="surface surface-hover rounded-lg p-5 md:p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="inline-block px-3 py-1 text-xs tracking-wider text-accent bg-accent/10 border border-accent/25 rounded-full w-fit">
                      {item.year}
                    </span>
                  </div>
                  <h4 className="font-serif text-gradient text-lg md:text-xl mb-1">{item.title}</h4>
                  <p className="text-sm text-text-primary/80 mb-3">{item.subtitle}</p>
                  <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
