import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { Typewriter } from '@components/animation/Typewriter';
import { GlassCard } from '@components/ui/GlassCard';

const slogans = [
  '你好，我是董天斐 ✦',
  '用视觉讲述时间的故事',
  'UI 设计 · IP 形象 · 视觉海报',
  '让每一份设计都自有温度',
];

export const HeroBanner: React.FC = () => {
  const [currentSloganIndex, setCurrentSloganIndex] = useState(0);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSloganIndex((prev) => (prev + 1) % slogans.length);
      setKey((prev) => prev + 1);
    }, 5600);
    return () => clearInterval(interval);
  }, []);

  const scrollToNext = () => {
    document.getElementById('stats-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-bg-dark grid-veil">
      {/* 光晕与花体水印 */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 55% at 22% 45%, rgba(217, 167, 161, 0.14), transparent 70%), radial-gradient(ellipse 45% 50% at 82% 25%, rgba(154, 174, 230, 0.12), transparent 72%)',
          }}
        />
        <span className="absolute -right-10 bottom-4 font-flourish text-[18rem] leading-none text-white/[0.025] select-none">
          #
        </span>
        <span className="absolute left-[8%] top-[14%] font-editorial text-7xl md:text-9xl text-white/[0.03] select-none">
          𝓥𝓲𝓼𝓲𝓸𝓷
        </span>
      </div>

      <div className="relative z-10 container-custom py-24 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* 左侧文字 */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="glyph-script text-2xl">✦</span>
              <span className="font-editorial text-accent/90 text-xs md:text-sm tracking-[0.35em] uppercase">
                Personal Portfolio · 2026
              </span>
              <span className="glyph-script text-2xl">✧</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="font-flourish text-gradient text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.95] mb-4"
            >
              Dong Tianfei
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-text-secondary tracking-[0.45em] text-sm md:text-base mb-8 ml-1"
            >
              董 天 斐 <span className="text-accent mx-2">·</span> 设 计 作 品 集
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mb-6 min-h-[2.4em]"
            >
              <h2 className="font-serif text-gradient text-2xl sm:text-3xl md:text-4xl font-medium leading-snug">
                <Typewriter
                  key={key}
                  text={slogans[currentSloganIndex]}
                  speed={75}
                  pauseDuration={2600}
                  loop={false}
                />
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-text-secondary text-base md:text-lg max-w-xl leading-relaxed mb-10"
            >
              在界面、角色与海报之间寻找秩序与温度。<br className="hidden sm:block" />
              以克制的光线、细腻的层次与恰到好处的留白，记录每一次视觉表达。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F3E0CB] via-[#DEB2AC] to-[#B6C2EC] text-[#0B0B10] font-medium hover:shadow-glow hover:brightness-110 transition-all"
              >
                浏览作品 <ArrowUpRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-accent/40 text-primary hover:bg-accent/10 hover:border-accent transition-all"
              >
                关于我 <span className="glyph-script text-lg">✧</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.25 }}
              className="max-w-xl"
            >
              <GlassCard className="px-5 py-4 md:px-7 md:py-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  {[
                    ['专注方向', 'UI / UX · IP · 海报'],
                    ['设计语言', '简约 · 叙事 · 温度'],
                  ].map(([label, value], i) => (
                    <React.Fragment key={label}>
                      {i > 0 && <div className="hidden sm:block w-px h-9 bg-white/15" />}
                      <div className="flex-1">
                        <p className="text-text-muted text-[11px] tracking-[0.2em] mb-1">{label}</p>
                        <p className="text-text-primary text-sm md:text-base font-medium">{value}</p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* 右侧非对称作品拼贴 */}
          <div className="lg:col-span-5 relative hidden lg:block h-[560px]">
            <motion.div
              initial={{ opacity: 0, x: 40, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: -3 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute right-0 top-0 w-[58%] rounded-lg overflow-hidden border border-white/15 shadow-2xl"
              style={{ animation: 'float-card 9s ease-in-out infinite' }}
            >
              <img
                src="/portfolio-2026/images/works/little-prince.jpg"
                alt="小王子的星愿主题海报"
                className="w-full h-[300px] object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 0.65 }}
              className="absolute left-0 bottom-8 w-[52%] rounded-lg overflow-hidden border border-white/15 shadow-2xl"
              style={{ animation: 'float-card 11s ease-in-out infinite 1.2s' }}
            >
              <img
                src="/portfolio-2026/images/works/lingshan-01.jpg"
                alt="灵山心生活 IP 形象设计"
                className="w-full h-[320px] object-cover object-top"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="absolute right-[6%] bottom-0 w-[42%] rounded-lg overflow-hidden border border-white/15 shadow-2xl bg-[#BD4C4E]"
              style={{ animation: 'float-card 10s ease-in-out infinite 0.6s' }}
            >
              <img
                src="/portfolio-2026/images/works/jinrishi-loading.jpg"
                alt="今日史 APP 加载页面"
                className="w-full h-[280px] object-contain"
              />
            </motion.div>

            <span className="absolute right-2 top-[320px] font-flourish text-4xl text-gradient select-none">
              ✦
            </span>
          </div>
        </div>
      </div>

      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent transition-colors"
        aria-label="向下滚动"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.35em] uppercase font-editorial">Scroll</span>
          <ChevronDown size={20} className="animate-bounce" style={{ animationDuration: '2s' }} />
        </div>
      </motion.button>
    </section>
  );
};
