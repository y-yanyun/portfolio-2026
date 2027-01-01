import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@components/common/Navbar';

/** 全局布局：固定导航 + 主内容 + 深色页脚 */
export const Layout: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        <Outlet />
      </main>

      <footer className="bg-bg-dark border-t border-white/10 py-14 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 hairline opacity-60" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h3 className="font-flourish text-3xl text-gradient mb-3">Dong Tianfei</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                以视觉秩序承载叙事温度，<br />
                UI 设计 · IP 形象 · 视觉海报
              </p>
            </div>

            <div>
              <h4 className="font-editorial text-accent text-sm tracking-[0.25em] uppercase mb-4">
                ✦ 导航
              </h4>
              <ul className="space-y-2">
                {[
                  ['作品集', '/portfolio'],
                  ['深度案例', '/special-projects'],
                  ['关于我', '/about'],
                  ['联系我', '/contact'],
                ].map(([label, path]) => (
                  <li key={path}>
                    <a href={`/portfolio-2026${path}`} className="text-text-muted hover:text-accent text-sm transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-editorial text-accent text-sm tracking-[0.25em] uppercase mb-4">
                ✧ 交流
              </h4>
              <p className="text-text-muted text-sm leading-relaxed">
                期待与有趣的人、有温度的项目相遇。
                <br />
                欢迎通过联系页面留言。
              </p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-text-muted text-xs tracking-wider">
              © 2026 DONG TIANFEI · ALL RIGHTS RESERVED
            </p>
            <span className="font-editorial text-accent/70 text-sm">
              Designed with ✦ and quiet confidence
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
