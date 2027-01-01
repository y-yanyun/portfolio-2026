import React from 'react';
import { Link } from 'react-router-dom';
import { FadeIn } from '@components/animation/FadeIn';
import { SectionTitle } from '@components/ui/SectionTitle';
import { Badge } from '@components/ui/Badge';
import { Button } from '@components/ui/Button';
import { specialProjects } from '@data/special-projects';
import { ArrowUpRight, Layout, Palette, Image } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'UI/UX': <Layout className="w-4 h-4" />,
  'IP 形象': <Palette className="w-4 h-4" />,
  '视觉海报': <Image className="w-4 h-4" />,
};

export const SpecialProjectsListPage: React.FC = () => {
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 pointer-events-none grid-veil opacity-50" />
      <section className="relative z-10 bg-bg-secondary/60 border-b border-white/10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="深度案例"
            subtitle="Case Studies · 𝓢𝓽𝓸𝓻𝔂𝓽𝓮𝓵𝓵𝓲𝓷𝓰"
            align="center"
            showLine
          />
          <FadeIn direction="up" delay={0.2}>
            <p className="text-center text-text-secondary max-w-2xl mx-auto mt-6 leading-relaxed">
              从灵感母题、视觉系统到落地呈现，记录三组作品背后的思考路径与完整设计过程。
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="relative z-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20 md:space-y-28">
            {specialProjects.map((project, index) => (
              <FadeIn key={project.id} direction="up" delay={0.1}>
                <article className="group">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <Link
                        to={`/special-projects/${project.id}`}
                        className="block relative rounded-lg overflow-hidden surface surface-hover h-[380px] md:h-[460px] flex items-center justify-center p-8"
                      >
                        <img
                          src={project.cover}
                          alt={project.title}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs tracking-wider bg-accent/12 text-accent border border-accent/25 backdrop-blur-sm">
                          {categoryIcons[project.category]}
                          {project.category}
                        </span>
                        <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs tracking-wider bg-bg-primary/80 border border-white/15 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          阅读案例 <ArrowUpRight size={14} />
                        </span>
                      </Link>
                    </div>

                    <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="space-y-5">
                        <div className="flex items-center gap-3 text-xs tracking-[0.25em] text-text-muted">
                          <span className="font-editorial text-accent">0{index + 1}</span>
                          <span className="w-8 hairline" />
                          <span>{project.date}</span>
                        </div>

                        <h2 className="font-serif text-gradient text-3xl md:text-4xl font-medium leading-snug">
                          <Link to={`/special-projects/${project.id}`}>{project.title}</Link>
                        </h2>

                        <p className="text-text-secondary leading-relaxed text-base">
                          {project.shortDesc}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="outline" size="sm">{tag}</Badge>
                          ))}
                        </div>

                        <p className="text-text-muted text-xs tracking-wide pt-2">{project.client}</p>

                        <div className="pt-3">
                          <Button variant="outline" href={`/special-projects/${project.id}`} className="group/btn">
                            阅读完整案例
                            <ArrowUpRight size={16} className="ml-2 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-bg-secondary/60 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn direction="up">
            <span className="glyph-script text-3xl mb-3 block">✦</span>
            <h2 className="font-serif text-gradient text-2xl md:text-3xl mb-4">
              想看更多作品细节？
            </h2>
            <p className="text-text-secondary mb-8 max-w-xl mx-auto">
              作品集页面按 UI/UX、IP 形象与视觉海报分类呈现全部视觉成果。
            </p>
            <Button variant="primary" size="lg" href="/portfolio">
              查看完整作品集 <ArrowUpRight size={18} className="ml-1" />
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default SpecialProjectsListPage;
