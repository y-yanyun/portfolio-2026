import React from 'react';
import { FadeIn } from '@components/animation/FadeIn';
import { SectionTitle } from '@components/ui/SectionTitle';
import { ContactForm } from '@components/contact/ContactForm';
import { contactInfo } from '@data/about';
import { Mail, Phone, Sparkles } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 pointer-events-none grid-veil opacity-50" />

      <section className="relative z-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="联系我"
            subtitle="Get in Touch · 𝓒𝓸𝓷𝓷𝓮𝓬𝓽"
            align="center"
            showLine
          />
        </div>
      </section>

      <section className="relative z-10 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14">
            <div className="lg:col-span-5">
              <FadeIn direction="up">
                <div className="space-y-7">
                  <div className="surface rounded-lg p-7 md:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="glyph-script text-2xl">✦</span>
                      <h3 className="font-serif text-gradient text-2xl">交流方式</h3>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-11 h-11 rounded-full bg-accent/12 border border-accent/25 flex items-center justify-center text-accent">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-text-muted text-xs tracking-[0.2em] mb-1">邮箱 / EMAIL</p>
                        <a
                          href={`mailto:${contactInfo.email}`}
                          className="text-gradient font-medium break-all hover:underline"
                        >
                          {contactInfo.email}
                        </a>
                        <p className="text-text-muted text-xs mt-2 leading-relaxed">
                          点击可直接发送邮件，或在右侧留言。
                        </p>
                      </div>
                    </div>
                    <div className="hairline my-7" />
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-11 h-11 rounded-full bg-accent/12 border border-accent/25 flex items-center justify-center text-accent">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-text-muted text-xs tracking-[0.2em] mb-1">电话 / PHONE</p>
                        <a
                          href={`tel:${contactInfo.phone}`}
                          className="text-gradient font-medium tracking-wide hover:underline"
                        >
                          {contactInfo.phone}
                        </a>
                      </div>
                    </div>
                    <div className="hairline my-7" />
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-11 h-11 rounded-full bg-accent/12 border border-accent/25 flex items-center justify-center text-accent">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-text-muted text-xs tracking-[0.2em] mb-1">合作方向</p>
                        <p className="text-text-primary font-medium leading-relaxed">
                          UI / UX 界面 · IP 形象 · 视觉海报与版式
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="surface rounded-lg p-7 md:p-8 relative overflow-hidden">
                    <div className="absolute -right-4 -bottom-8 font-flourish text-8xl text-white/[0.03] select-none">
                      ✧
                    </div>
                    <p className="font-editorial text-accent text-xs tracking-[0.3em] uppercase mb-3">
                      A Note
                    </p>
                    <p className="font-serif text-text-primary text-lg leading-loose relative z-10">
                      欢迎交流设计、项目与任何有趣的想法。<br />
                      愿每一次相遇，都成为新的灵感起点。
                    </p>
                    <p className="font-flourish text-gradient text-2xl mt-5 relative z-10">
                      Dong Tianfei
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-7">
              <div className="surface rounded-lg p-7 md:p-9">
                <div className="flex items-center gap-3 mb-7">
                  <span className="glyph-script text-2xl">✧</span>
                  <h3 className="font-serif text-gradient text-2xl">发送消息</h3>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
