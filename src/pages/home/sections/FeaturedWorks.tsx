import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@components/animation/FadeIn';
import { SectionTitle } from '@components/ui/SectionTitle';
import { Badge } from '@components/ui/Badge';
import worksData from '@data/works.json';
import type { Work } from '@types';

const featuredWorks: Work[] = worksData.filter((w: Work) => w.isFeatured).slice(0, 3);

export const FeaturedWorks: React.FC = () => {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="absolute inset-0 pointer-events-none grid-veil opacity-60" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionTitle
            title="精选作品"
            subtitle="Featured Works · 𝓒𝓻𝓮𝓪𝓽𝓲𝓸𝓷"
            className="mb-16"
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8">
          {featuredWorks.map((work, index) => (
            <FadeIn key={work.id} delay={index * 0.12} direction="up">
              <Link to={`/special-projects/${work.id}`} className="group block h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="surface surface-hover rounded-lg overflow-hidden h-full flex flex-col"
                >
                  <div className="relative h-[320px] md:h-[360px] overflow-hidden bg-[#101118] flex items-center justify-center p-5">
                    <img
                      src={work.thumbnail}
                      alt={work.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-[1.04] drop-shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-end p-5">
                      <span className="inline-flex items-center gap-1.5 text-xs tracking-widest text-gradient font-medium">
                        查看案例 <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="accent" size="sm">{work.category}</Badge>
                      <span className="font-editorial text-text-muted text-xs">{work.year}</span>
                    </div>
                    <h3 className="font-serif text-gradient text-xl md:text-2xl font-medium mb-2 group-hover:brightness-110 transition-all">
                      {work.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
                      {work.description}
                    </p>
                    <div className="hairline mb-3 opacity-60" />
                    <p className="text-text-muted text-xs tracking-wide truncate">{work.client}</p>
                  </div>
                </motion.div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div className="text-center mt-14">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-accent/40 text-primary hover:bg-accent/10 hover:border-accent transition-all tracking-wider"
            >
              查看全部作品 <ArrowUpRight size={17} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
