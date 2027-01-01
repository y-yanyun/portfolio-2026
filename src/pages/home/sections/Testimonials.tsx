import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { FadeIn } from '@components/animation/FadeIn';
import { SectionTitle } from '@components/ui/SectionTitle';
import testimonialsData from '@data/testimonials.json';
import type { Testimonial } from '@types';

const notes: Testimonial[] = testimonialsData;

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setCurrentIndex(index);
  }, []);

  const next = useCallback(() => {
    goTo((currentIndex + 1) % notes.length, 1);
  }, [currentIndex, goTo]);

  const prev = useCallback(() => {
    goTo((currentIndex - 1 + notes.length) % notes.length, -1);
  }, [currentIndex, goTo]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const current = notes[currentIndex];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -120 : 120, opacity: 0 }),
  };

  return (
    <section className="py-20 md:py-32 bg-bg-dark relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-accent/[0.06] blur-3xl" />
        <span className="absolute right-8 bottom-4 font-flourish text-[12rem] leading-none text-white/[0.02] select-none">
          ✧
        </span>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn>
          <SectionTitle
            title="设计手记"
            subtitle="Design Notes · 𝓣𝓱𝓸𝓾𝓰𝓱𝓽𝓼"
            className="mb-14"
          />
        </FadeIn>

        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative min-h-[330px] md:min-h-[290px]">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <div className="surface rounded-lg p-8 md:p-12 h-full flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full md:w-40 h-52 md:h-56 rounded-lg overflow-hidden border border-white/10 flex-shrink-0 bg-[#101118]">
                    <img
                      src={current.avatar}
                      alt={current.title}
                      className="w-full h-full object-cover object-[50%_42%]"
                    />
                  </div>

                  <div className="flex-1">
                    <Quote size={32} className="text-accent/40 mb-4" />
                    <p className="font-serif text-text-primary text-lg md:text-xl leading-loose mb-6">
                      {current.content}
                    </p>
                    <div className="hairline w-16 mb-3" />
                    <h4 className="text-gradient text-base tracking-wider">{current.name}</h4>
                    <p className="text-text-muted text-xs mt-1">
                      {current.title} · {current.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-white/15 text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
              aria-label="上一条"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {notes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index, index > currentIndex ? 1 : -1)}
                  className={`h-[3px] rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-[#F3E0CB] to-[#D9A7A1]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                  aria-label={`跳转到第${index + 1}条`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full border border-white/15 text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
              aria-label="下一条"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
