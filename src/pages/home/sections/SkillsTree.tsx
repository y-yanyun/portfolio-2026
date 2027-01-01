import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Layout, Image, Video, Box, Pencil, CheckCircle2 } from 'lucide-react';
import { FadeIn } from '@components/animation/FadeIn';
import { SectionTitle } from '@components/ui/SectionTitle';
import skillsData from '@data/skills.json';
import type { Skill } from '@types';

const iconMap: Record<string, React.ElementType> = {
  Palette,
  Layout,
  Image,
  Video,
  Box,
  Pencil,
};

interface SkillWithIcon extends Skill {
  icon?: string;
}

const skills: SkillWithIcon[] = skillsData;

export const SkillsTree: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState<string>(skills[0].id);
  const currentSkill = skills.find((s) => s.id === activeSkill) || skills[0];

  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionTitle
            title="专业能力"
            subtitle="Capabilities · 𝓒𝓻𝓪𝓯𝓽"
            className="mb-16"
          />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <FadeIn direction="left">
            <div className="space-y-3">
              {skills.map((skill, index) => {
                const Icon = iconMap[skill.icon || 'Palette'] || Palette;
                const isActive = skill.id === activeSkill;

                return (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    onMouseEnter={() => setActiveSkill(skill.id)}
                    onClick={() => setActiveSkill(skill.id)}
                    className={`relative p-5 rounded-lg cursor-pointer transition-all duration-300 border ${
                      isActive
                        ? 'surface border-accent/35 shadow-glow'
                        : 'bg-white/[0.02] border-white/[0.07] hover:border-accent/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg flex-shrink-0 ${isActive ? 'bg-accent/15 text-accent' : 'bg-white/5 text-text-muted'}`}>
                        <Icon size={22} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className={`font-serif text-lg md:text-xl ${isActive ? 'text-gradient' : 'text-text-primary'}`}>
                            {skill.label}
                          </h3>
                          <span className="font-editorial text-accent/90 text-xs">{skill.proficiency}%</span>
                        </div>
                        <p className="text-text-muted text-xs md:text-sm mt-0.5">{skill.shortDesc}</p>

                        <div className="mt-3 h-[3px] bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: isActive ? `${skill.proficiency}%` : '0%' }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-[#F3E0CB] via-[#DEB2AC] to-[#B6C2EC]"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <div className="lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSkill.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35 }}
                  className="surface rounded-lg overflow-hidden"
                >
                  <div className="h-[300px] md:h-[340px] bg-[#0E0F16] flex items-center justify-center p-6 border-b border-white/10">
                    <img
                      src={currentSkill.image}
                      alt={currentSkill.label}
                      className="max-h-full max-w-full object-contain drop-shadow-2xl"
                    />
                  </div>

                  <div className="p-7 md:p-9">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="glyph-script text-xl">✦</span>
                      <h3 className="font-serif text-gradient text-2xl md:text-3xl">{currentSkill.label}</h3>
                    </div>
                    <p className="text-text-secondary leading-relaxed mb-7">{currentSkill.fullDesc}</p>

                    <h4 className="font-editorial text-accent/80 text-xs tracking-[0.3em] uppercase mb-3">
                      Tools & Methods
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentSkill.tools.map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-text-secondary"
                        >
                          <CheckCircle2 size={13} className="text-accent" />
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
