import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';

import { SectionTitle } from '@components/ui/SectionTitle';
import { Badge } from '@components/ui/Badge';
import { FadeIn } from '@components/animation/FadeIn';
import { getAllWorks, getWorksByCategory } from '@utils/dataHelpers';
import type { Work } from '@types/index';

const CATEGORIES = ['全部', 'UI/UX', 'IP 形象', '视觉海报'];

const WorkCard: React.FC<{ work: Work; index: number }> = ({ work, index }) => (
  <FadeIn delay={index * 0.08} direction="up" once>
    <Link to={`/special-projects/${work.id}`} className="group block h-full">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="surface surface-hover rounded-lg overflow-hidden h-full flex flex-col"
      >
        <div className="relative h-[300px] bg-[#101118] flex items-center justify-center p-5 border-b border-white/10">
          <img
            src={work.thumbnail}
            alt={work.title}
            loading="lazy"
            className="max-h-full max-w-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.04]"
          />
          {work.hasDemo && (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-primary/85 border border-accent/35 text-accent text-[11px] tracking-wide backdrop-blur-sm">
              <Play size={12} /> 演示视频
            </span>
          )}
          <span className="absolute bottom-4 right-4 p-2 rounded-full bg-bg-primary/70 border border-white/15 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight size={16} />
          </span>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="accent" size="sm">{work.category}</Badge>
            <span className="font-editorial text-text-muted text-xs">{work.year}</span>
          </div>
          <h3 className="font-serif text-gradient text-xl mb-2">{work.title}</h3>
          <p className="text-text-secondary text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
            {work.description}
          </p>
          <div className="hairline mb-3 opacity-60" />
          <p className="text-text-muted text-xs tracking-wide truncate">{work.client}</p>
        </div>
      </motion.div>
    </Link>
  </FadeIn>
);

const EmptyState: React.FC = () => (
  <div className="col-span-full flex flex-col items-center justify-center py-24">
    <span className="glyph-script text-5xl mb-4">✧</span>
    <p className="text-lg text-text-secondary font-medium">该分类下暂无作品</p>
    <p className="text-sm text-text-muted mt-1">请尝试切换其他分类查看</p>
  </div>
);

export const PortfolioPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState<string>(
    urlCategory && CATEGORIES.includes(urlCategory) ? urlCategory : '全部'
  );

  const filteredWorks = useMemo(
    () => (activeCategory === '全部' ? getAllWorks() : getWorksByCategory(activeCategory)),
    [activeCategory]
  );

  const handleCategoryChange = useCallback(
    (category: string) => {
      setActiveCategory(category);
      if (category === '全部') searchParams.delete('category');
      else searchParams.set('category', category);
      setSearchParams(searchParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 pointer-events-none grid-veil opacity-50" />
      <section className="relative z-10 pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn direction="up" once>
            <SectionTitle
              title="作品集"
              subtitle="Selected Works · 𝓟𝓸𝓻𝓽𝓯𝓸𝓵𝓲𝓸"
              align="center"
              showLine
            />
          </FadeIn>

          <FadeIn delay={0.2} direction="up" once>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-6 py-2.5 rounded-full text-sm tracking-wider transition-all duration-300 border ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-[#F3E0CB] via-[#DEB2AC] to-[#B6C2EC] text-[#0B0B10] font-medium border-transparent shadow-glow'
                      : 'bg-white/[0.03] text-text-secondary border-white/10 hover:border-accent/40 hover:text-primary'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative z-10 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {filteredWorks.length > 0 ? (
                filteredWorks.map((work, index) => <WorkCard key={work.id} work={work} index={index} />)
              ) : (
                <EmptyState />
              )}
            </motion.div>
          </AnimatePresence>

          <FadeIn delay={0.3} direction="up" once>
            <p className="mt-16 text-center text-sm text-text-muted tracking-wider">
              共展示 <span className="text-gradient font-semibold">{filteredWorks.length}</span> 件作品
              {activeCategory !== '全部' && <span> · 分类：{activeCategory}</span>}
            </p>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};
