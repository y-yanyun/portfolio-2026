import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FadeIn } from '@components/animation/FadeIn';
import { Badge } from '@components/ui/Badge';
import { Button } from '@components/ui/Button';
import { specialProjects, getSpecialProjectById, getAdjacentProjects } from '@data/special-projects';
import { ArrowLeft, Calendar, User, Wrench, ChevronLeft, ChevronRight, X, ZoomIn, Play } from 'lucide-react';

interface LightboxState {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
}

export const SpecialProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    images: [],
    currentIndex: 0,
  });

  const project = useMemo(() => (id ? getSpecialProjectById(id) : undefined), [id]);
  const adjacent = useMemo(() => (id ? getAdjacentProjects(id) : { prev: null, next: null }), [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox.isOpen) return;
      if (e.key === 'Escape') setLightbox((prev) => ({ ...prev, isOpen: false }));
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) => ({
          ...prev,
          currentIndex: prev.currentIndex > 0 ? prev.currentIndex - 1 : prev.images.length - 1,
        }));
      }
      if (e.key === 'ArrowRight') {
        setLightbox((prev) => ({
          ...prev,
          currentIndex: prev.currentIndex < prev.images.length - 1 ? prev.currentIndex + 1 : 0,
        }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.isOpen]);

  const openLightbox = (images: string[], index: number) => {
    setLightbox({ isOpen: true, images, currentIndex: index });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
    document.body.style.overflow = '';
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-flourish text-gradient text-8xl mb-4">404</h1>
          <h2 className="font-serif text-text-primary text-2xl mb-4">项目未找到</h2>
          <p className="text-text-secondary mb-8">您访问的项目不存在或已被移除。</p>
          <Button variant="primary" href="/special-projects">
            <ArrowLeft className="w-4 h-4 mr-2" /> 返回深度案例
          </Button>
        </div>
      </div>
    );
  }

  const allImages = [project.cover, ...project.gallery, ...project.processImages];

  const chapters = [
    ['01', '项目背景', project.sections.background],
    ['02', '设计挑战', project.sections.challenge],
    ['03', '解决方案', project.sections.solution],
    ['04', '项目成果', project.sections.result],
  ] as const;

  return (
    <div className="min-h-screen relative">
      <div className="sticky top-16 z-30 bg-bg-primary/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3">
          <button
            onClick={() => navigate('/special-projects')}
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> 返回深度案例
          </button>
        </div>
      </div>

      <header className="relative z-10 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <FadeIn direction="up" delay={0}>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge variant="accent">{project.category}</Badge>
              {project.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" size="sm">{tag}</Badge>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="font-serif text-gradient text-3xl md:text-5xl font-medium mb-5 leading-tight">
              {project.title}
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mb-8">{project.description}</p>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-muted">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-accent" />{project.date}</span>
              <span className="flex items-center gap-2"><User className="w-4 h-4 text-accent" />{project.client}</span>
              <span className="flex items-center gap-2"><User className="w-4 h-4 text-accent" />角色：{project.role}</span>
              <span className="flex items-center gap-2"><Wrench className="w-4 h-4 text-accent" />{project.tools.join(' · ')}</span>
            </div>
          </FadeIn>
        </div>
      </header>

      <section className="relative z-10 mb-14 md:mb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <FadeIn direction="up">
            <div
              className="surface surface-hover rounded-lg h-[420px] md:h-[600px] flex items-center justify-center p-6 md:p-10 cursor-zoom-in group"
              onClick={() => openLightbox(allImages, 0)}
            >
              <img
                src={project.cover}
                alt={project.title}
                className="max-h-full max-w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bg-primary/80 border border-white/15 text-xs text-text-secondary">
                <ZoomIn size={14} /> 点击放大
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative z-10 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {chapters.map(([num, heading, body], idx) => (
            <FadeIn key={num} direction="up" delay={idx * 0.05}>
              <div className="mb-12">
                <h2 className="font-serif text-gradient text-2xl md:text-3xl mb-4 flex items-center gap-4">
                  <span className="w-9 h-9 rounded-full border border-accent/35 text-accent font-editorial text-sm flex items-center justify-center">
                    {num}
                  </span>
                  {heading}
                </h2>
                <p className="text-text-secondary leading-loose text-base md:text-lg">{body}</p>
              </div>
            </FadeIn>
          ))}

          {project.demoVideo && (
            <FadeIn direction="up">
              <div className="mb-14">
                <div className="flex items-center gap-3 mb-6">
                  <span className="glyph-script text-2xl">✦</span>
                  <h2 className="font-serif text-gradient text-2xl">演示视频</h2>
                </div>
                <div className="surface rounded-lg overflow-hidden border border-white/10 bg-black/40">
                  <video
                    src={project.demoVideo.src}
                    poster={project.demoVideo.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video object-contain bg-black"
                  >
                    您的浏览器不支持播放此视频。
                  </video>
                </div>
                {project.demoVideo.caption && (
                  <p className="text-text-muted text-xs tracking-wide mt-3 flex items-center gap-2">
                    <Play size={13} className="text-accent" /> {project.demoVideo.caption}
                  </p>
                )}
              </div>
            </FadeIn>
          )}

          {project.gallery.length > 0 && (
            <FadeIn direction="up">
              <div className="mb-14">
                <div className="flex items-center gap-3 mb-6">
                  <span className="glyph-script text-2xl">✦</span>
                  <h2 className="font-serif text-gradient text-2xl">成果展示</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {project.gallery.map((img, idx) => (
                    <div
                      key={idx}
                      className="surface surface-hover rounded-lg h-[300px] md:h-[360px] flex items-center justify-center p-5 cursor-zoom-in group"
                      onClick={() => openLightbox(allImages, idx + 1)}
                    >
                      <img
                        src={img}
                        alt={`${project.title} 展示图 ${idx + 1}`}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}

          {project.processImages.length > 0 && (
            <FadeIn direction="up">
              <div className="mb-14">
                <div className="flex items-center gap-3 mb-6">
                  <span className="glyph-script text-2xl">✧</span>
                  <h2 className="font-serif text-gradient text-2xl">设计过程</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {project.processImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="surface surface-hover rounded-lg h-[300px] md:h-[360px] flex items-center justify-center p-5 cursor-zoom-in group"
                      onClick={() => openLightbox(allImages, idx + 1 + project.gallery.length)}
                    >
                      <img
                        src={img}
                        alt={`${project.title} 过程图 ${idx + 1}`}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain drop-shadow-xl"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}

          <FadeIn direction="up">
            <div className="surface rounded-lg p-7 md:p-9 border-l-2 border-accent/60">
              <h3 className="font-editorial text-accent text-xs tracking-[0.3em] uppercase mb-3">
                Reflection
              </h3>
              <p className="font-serif text-text-primary leading-loose italic">
                每一个设计决定，都是对主题的一次温柔转译；让形式与情绪彼此照应，作品便有了自己的呼吸。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <nav className="relative z-10 border-t border-white/10 bg-bg-secondary/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8 items-center">
            <div className={adjacent.prev ? '' : 'invisible'}>
              {adjacent.prev && (
                <Link to={`/special-projects/${adjacent.prev.id}`} className="group flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="shrink-0 w-10 h-10 rounded-full border border-white/15 group-hover:border-accent/40 flex items-center justify-center text-text-muted group-hover:text-accent transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-text-muted mb-1">上一个项目</p>
                    <p className="text-sm text-text-primary truncate group-hover:text-accent transition-colors">{adjacent.prev.title}</p>
                  </div>
                </Link>
              )}
            </div>
            <div className="flex items-center justify-center">
              <Link to="/special-projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-accent/40 text-primary hover:bg-accent/10 transition-all text-sm tracking-wider">
                查看全部案例
              </Link>
            </div>
            <div className={`${adjacent.next ? '' : 'invisible'} md:text-right`}>
              {adjacent.next && (
                <Link to={`/special-projects/${adjacent.next.id}`} className="group flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors md:flex-row-reverse">
                  <div className="shrink-0 w-10 h-10 rounded-full border border-white/15 group-hover:border-accent/40 flex items-center justify-center text-text-muted group-hover:text-accent transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 md:text-right">
                    <p className="text-xs text-text-muted mb-1">下一个项目</p>
                    <p className="text-sm text-text-primary truncate group-hover:text-accent transition-colors">{adjacent.next.title}</p>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {lightbox.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center" onClick={closeLightbox}>
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/70 text-sm font-editorial">
            {lightbox.currentIndex + 1} / {lightbox.images.length}
          </div>
          {lightbox.images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) => ({
                  ...prev,
                  currentIndex: prev.currentIndex > 0 ? prev.currentIndex - 1 : prev.images.length - 1,
                }));
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          <img
            src={lightbox.images[lightbox.currentIndex]}
            alt="放大查看"
            className="max-w-[88vw] max-h-[86vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          {lightbox.images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) => ({
                  ...prev,
                  currentIndex: prev.currentIndex < prev.images.length - 1 ? prev.currentIndex + 1 : 0,
                }));
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SpecialProjectDetailPage;
