import React, { useState } from 'react';
import { FadeIn } from '@components/animation/FadeIn';
import { CountUp } from '@components/animation/CountUp';
import { SectionTitle } from '@components/ui/SectionTitle';
import { Badge } from '@components/ui/Badge';
import { Button } from '@components/ui/Button';
import { Timeline } from '@components/timeline/Timeline';
import { experiences, educations, skillTags, stats, contactInfo, awards, type Award } from '@data/about';
import { Briefcase, GraduationCap, Sparkles, ArrowUpRight, Phone, Mail, X, ZoomIn } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const [previewAward, setPreviewAward] = useState<Award | null>(null);
  const experienceItems = experiences.map((exp) => ({
    id: exp.id,
    year: exp.year,
    title: exp.company,
    subtitle: exp.position,
    description: exp.description,
  }));

  const educationItems = educations.map((edu) => ({
    id: edu.id,
    year: edu.year,
    title: edu.school,
    subtitle: edu.degree,
    description: edu.description,
  }));

  const skillCategories = {
    design: { label: '设计能力', color: 'primary' as const },
    dev: { label: '设计工具', color: 'secondary' as const },
    tool: { label: '方法与呈现', color: 'outline' as const },
  };

  const keywords = [
    { num: '01', title: '叙事温度', desc: '让视觉不止于好看，而能承载一段可感知的情绪与故事。' },
    { num: '02', title: '视觉秩序', desc: '在信息密度与留白之间建立节奏，使复杂内容依然清晰。' },
    { num: '03', title: '文化转译', desc: '从历史、文学与地域气质中提炼母题，转化为当代视觉语言。' },
    { num: '04', title: '克制表达', desc: '用恰好的色彩、线条与材质，保留画面呼吸的余地。' },
  ];

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 pointer-events-none grid-veil opacity-50" />

      <section className="relative z-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeIn direction="up" className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[360px]">
                <div className="absolute -inset-3 rounded-lg bg-gradient-to-br from-[#F3E0CB]/25 via-[#DEB2AC]/15 to-[#B6C2EC]/20 blur-xl opacity-70" />
                <div className="relative rounded-lg overflow-hidden border border-white/15 shadow-2xl aspect-[3/4]">
                  <img
                    src="/portfolio-2026/images/about/portrait.jpg"
                    alt="董天斐个人照片"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg-primary/90 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6">
                    <p className="font-flourish text-gradient text-3xl leading-none">Dong Tianfei</p>
                    <p className="text-[11px] tracking-[0.3em] text-text-secondary mt-2">
                      ✦ 董天斐 · 视觉设计 ✧
                    </p>
                  </div>
                </div>
                <span className="absolute -top-5 -right-4 font-flourish text-5xl text-gradient select-none">
                  ✧
                </span>
              </div>
            </FadeIn>

            <div className="lg:col-span-7">
              <FadeIn direction="up" delay={0.1}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="glyph-script text-2xl">✦</span>
                  <span className="font-editorial text-accent/90 text-xs tracking-[0.35em] uppercase">
                    About Me
                  </span>
                </div>
                <h1 className="font-serif text-gradient text-4xl md:text-6xl font-medium mb-5">
                  关于我
                </h1>
                <p className="text-text-primary text-lg tracking-wide mb-8">
                  董天斐 <span className="text-accent mx-2">·</span> 界面、IP 与视觉海报设计
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <div className="space-y-5 text-text-secondary leading-loose text-base md:text-lg">
                  <p>
                    你好，我是董天斐。我喜欢从文本、历史与日常情绪出发，寻找视觉最妥帖的落点——
                    不急于堆砌装饰，而是让色彩、字形与留白各自归位。
                  </p>
                  <p>
                    在「今日史」中，我用米白与绛红组织一段可阅读的时间叙事；在「灵山心生活」里，
                    我把古寺的静与山林的灵气收进三位角色；在《小王子》的海报上，
                    我让线条自由弯曲，留住童话的轻盈。
                  </p>
                  <p>
                    我关注设计如何兼顾秩序与温度：既要有清晰的逻辑支撑，也要让人在第一眼看见时，
                    愿意多停留片刻。
                  </p>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.3}>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Button variant="primary" size="lg" href="/portfolio" className="inline-flex items-center gap-2">
                    浏览作品集 <ArrowUpRight size={18} />
                  </Button>
                  <Button variant="outline" size="lg" href="/contact">
                    与我联系
                  </Button>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.4}>
                <div className="mt-10 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="glyph-script text-xl">✧</span>
                    <p className="font-editorial text-accent/90 text-xs tracking-[0.3em] uppercase">
                      Contact · 𝓒𝓸𝓷𝓽𝓪𝓬𝓽
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="surface surface-hover rounded-lg p-5 flex items-center gap-4 group"
                    >
                      <span className="shrink-0 w-10 h-10 rounded-full bg-accent/12 border border-accent/25 flex items-center justify-center text-accent">
                        <Phone className="w-4 h-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-text-muted text-[11px] tracking-[0.2em] mb-1">电话 / PHONE</span>
                        <span className="block text-gradient font-medium tracking-wide text-sm sm:text-base group-hover:underline">
                          {contactInfo.phone}
                        </span>
                      </span>
                    </a>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="surface surface-hover rounded-lg p-5 flex items-center gap-4 group"
                    >
                      <span className="shrink-0 w-10 h-10 rounded-full bg-accent/12 border border-accent/25 flex items-center justify-center text-accent">
                        <Mail className="w-4 h-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-text-muted text-[11px] tracking-[0.2em] mb-1">邮箱 / EMAIL</span>
                        <span className="block text-gradient font-medium tracking-wide text-sm sm:text-base break-all group-hover:underline">
                          {contactInfo.email}
                        </span>
                      </span>
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { value: stats.projects, caption: 'Projects', label: '主题项目' },
              { value: stats.boards, caption: 'IP Boards', label: 'IP 视觉排版' },
              { value: stats.screens, caption: 'UI Screens', label: 'APP 设计稿' },
              { value: stats.posters, caption: 'Poster', label: '星愿主题海报' },
            ].map((item, index) => (
              <FadeIn key={item.label} direction="up" delay={index * 0.08}>
                <div className="surface surface-hover rounded-lg p-6 md:p-7 text-center">
                  <div className="font-serif text-gradient text-4xl md:text-5xl mb-1">
                    <CountUp end={item.value} duration={1.6} decimals={0} />
                  </div>
                  <p className="text-text-primary text-sm tracking-wide">{item.label}</p>
                  <p className="font-editorial text-text-muted text-xs mt-0.5">{item.caption}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="项目实践"
            subtitle="Practice · 𝓟𝓻𝓸𝓳𝓮𝓬𝓽𝓼"
            align="center"
            showLine
            className="mb-12"
          />
          <Timeline items={experienceItems} title="" icon={<Briefcase className="w-5 h-5" />} />
        </div>
      </section>

      <section className="relative z-10 py-16 md:py-20 bg-bg-secondary/50 border-y border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="竞赛与获奖"
            subtitle="Awards · 𝓗𝓸𝓷𝓸𝓻𝓼"
            align="center"
            showLine
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((item, index) => (
              <FadeIn key={item.id} direction="up" delay={index * 0.1}>
                <div className="surface rounded-lg p-6 md:p-7 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="font-editorial text-accent/90 text-xs tracking-[0.25em] mb-1.5">
                        {item.level} · {item.date}
                      </p>
                      <h4 className="font-serif text-gradient text-2xl leading-snug">{item.prize}</h4>
                      <p className="text-text-primary text-sm mt-1.5 leading-relaxed">{item.title}</p>
                    </div>
                    <span className="glyph-script text-2xl shrink-0">✦</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary" size="sm">{item.role}</Badge>
                    <Badge variant="outline" size="sm">{item.work}</Badge>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed mb-5">{item.description}</p>
                  <button
                    type="button"
                    onClick={() => setPreviewAward(item)}
                    className="mt-auto group relative rounded-lg overflow-hidden border border-white/10 bg-[#F2E9D8] flex items-center justify-center h-[230px] cursor-zoom-in"
                    aria-label={`查看${item.work}获奖证书`}
                  >
                    <img
                      src={item.certificate}
                      alt={`${item.work}获奖证书`}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/65 text-white/90 text-[11px] px-3 py-1 flex items-center gap-1.5 backdrop-blur-sm">
                      <ZoomIn size={12} /> 查看证书
                    </span>
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="学习与方法"
            subtitle="Approach · 𝓢𝓽𝓾𝓭𝔶"
            align="center"
            showLine
            className="mb-12"
          />
          <Timeline items={educationItems} title="" icon={<GraduationCap className="w-5 h-5" />} />
        </div>
      </section>

      <section className="relative z-10 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="技能与工具"
            subtitle="Skills · 𝓣𝓸𝓸𝓵𝓼"
            align="center"
            showLine
            className="mb-12"
          />
          <FadeIn direction="up">
            <div className="surface rounded-lg p-7 md:p-9">
              {(Object.keys(skillCategories) as Array<keyof typeof skillCategories>).map((cat) => (
                <div key={cat} className="mb-7 last:mb-0">
                  <h4 className="font-editorial text-accent/85 text-xs tracking-[0.3em] uppercase mb-3 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    {skillCategories[cat].label}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillTags
                      .filter((tag) => tag.category === cat)
                      .map((tag) => (
                        <Badge key={tag.id} variant={skillCategories[cat].color} size="md">
                          {tag.label}
                        </Badge>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative z-10 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="创作关键词"
            subtitle="Design Principles · 𝓟𝓻𝓲𝓷𝓬𝓲𝓹𝓵𝓮𝓼"
            align="center"
            showLine
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {keywords.map((item, index) => (
              <FadeIn key={item.num} direction="up" delay={index * 0.08}>
                <div className="surface surface-hover rounded-lg p-6 flex items-start gap-5">
                  <span className="font-editorial text-gradient text-2xl shrink-0">{item.num}</span>
                  <div>
                    <h4 className="font-serif text-text-primary text-xl mb-2">{item.title}</h4>
                    <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {previewAward && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewAward(null)}
          role="dialog"
          aria-modal="true"
          aria-label="获奖证书预览"
        >
          <button
            type="button"
            onClick={() => setPreviewAward(null)}
            className="absolute top-6 right-6 text-text-muted hover:text-accent transition-colors"
            aria-label="关闭证书预览"
          >
            <X className="w-7 h-7" />
          </button>
          <img
            src={previewAward.certificate}
            alt={`${previewAward.work}获奖证书`}
            className="max-w-[90vw] max-h-[88vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default AboutPage;
