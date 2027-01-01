import React from 'react';
import { motion } from 'framer-motion';
import { CountUp } from '@components/animation/CountUp';
import { FadeIn } from '@components/animation/FadeIn';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  caption: string;
}

const stats: StatItem[] = [
  { value: 3, suffix: '', label: '主题项目', caption: 'Projects' },
  { value: 4, suffix: '', label: 'IP 视觉排版', caption: 'IP Boards' },
  { value: 42, suffix: '', label: 'APP 设计稿', caption: 'UI Screens' },
  { value: 1, suffix: '', label: '星愿主题海报', caption: 'Poster' },
];

export const StatsBar: React.FC = () => {
  return (
    <section id="stats-section" className="relative z-20 -mt-10 px-4 sm:px-6 lg:px-8">
      <FadeIn delay={0.1}>
        <div className="max-w-5xl mx-auto surface rounded-lg shadow-xl px-6 py-9 md:px-12 md:py-11">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center relative"
              >
                <div className="font-serif text-gradient text-4xl md:text-5xl font-semibold mb-1">
                  <CountUp end={stat.value} duration={1.8} suffix={stat.suffix} decimals={0} />
                </div>
                <p className="text-text-primary text-sm md:text-base tracking-wide">{stat.label}</p>
                <p className="font-editorial text-text-muted text-xs mt-0.5">{stat.caption}</p>
                {index < stats.length - 1 && (
                  <span className="hidden md:block absolute right-0 top-2 bottom-2 w-px bg-white/10" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
