import React from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Shield, Target, Eye, Award, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

export default function About() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div className={cn("flex flex-col", isRtl ? "text-right" : "text-left")}>
      {/* Header */}
      <section className="bg-[#0B1B3B] py-16 lg:py-20 text-white relative overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] gold-gradient" />
        <div className="container mx-auto px-6">
          <div className="max-w-3xl space-y-5">
            <div className="gold-divider" />
            <h1 className="text-[1.7rem] sm:text-[2rem] md:text-[2.45rem] font-extrabold leading-tight text-white">
              {t('about.title')}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white dark:bg-[#0D1B36]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="space-y-6">
              <div className="gold-divider" />
              <h2 className="text-3xl font-black text-[#0B1B3B] dark:text-white leading-tight">
                {t('about.story_title')}
              </h2>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('about.story_p1')}
              </p>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('about.story_p2')}
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-[#E2E6EE] dark:border-[#1E2F52]">
                <div className="space-y-1">
                  <p className="text-3xl md:text-4xl font-black text-[#9F7A32] dark:text-[#DFB86B] tabular-nums">+10</p>
                  <p className="text-slate-600 dark:text-slate-300 font-bold text-sm">{t('home.years_exp')}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl md:text-4xl font-black text-[#9F7A32] dark:text-[#DFB86B] tabular-nums">+200</p>
                  <p className="text-slate-600 dark:text-slate-300 font-bold text-sm">{t('home.clients')}</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-[#0B1B3B] border border-[#C69C4D]/30 rounded-2xl flex items-center justify-center p-10 shadow-[0_24px_50px_-24px_rgba(11,27,59,0.4)]">
                <div className="text-center space-y-5 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.06] border border-[#C69C4D]/40 flex items-center justify-center mx-auto">
                    <Shield className="w-8 h-8 text-[#DFB86B]" />
                  </div>
                  <div className="w-12 h-[2px] gold-gradient mx-auto rounded-full" />
                  <p className="text-slate-200 font-bold text-base leading-relaxed">
                    {t('about.trust_text')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-[#F8F9FB] dark:bg-[#071126] border-y border-[#E2E6EE] dark:border-[#1E2F52]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="clean-card p-9 md:p-11 space-y-5"
            >
              <div className="bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/30 p-3.5 rounded-xl w-fit">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B1B3B] dark:text-white">{t('about.vision')}</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('about.vision_desc')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="clean-card p-9 md:p-11 space-y-5"
            >
              <div className="bg-[#C69C4D]/15 text-[#9F7A32] dark:text-[#DFB86B] border border-[#C69C4D]/30 p-3.5 rounded-xl w-fit">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B1B3B] dark:text-white">{t('about.mission')}</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('about.mission_desc')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white dark:bg-[#0D1B36]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14 space-y-4">
            <div className="gold-divider mx-auto" />
            <h2 className="text-3xl font-black text-[#0B1B3B] dark:text-white">{t('about.values_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { title: t('about.integrity'), desc: t('about.integrity_desc'), icon: <Shield className="w-6 h-6" /> },
              { title: t('common.professionalism'), desc: t('common.quality_text').split(' ').slice(0, 10).join(' ') + '...', icon: <Award className="w-6 h-6" /> },
              { title: t('about.commitment'), desc: t('about.commitment_desc'), icon: <Clock className="w-6 h-6" /> },
            ].map((value, i) => (
              <div key={i} className="clean-card p-8 space-y-4">
                <div className="bg-[#0B1B3B] dark:bg-[#132A54] text-[#DFB86B] border border-[#C69C4D]/30 p-4 rounded-xl w-fit mx-auto">
                  {value.icon}
                </div>
                <h4 className="text-xl font-extrabold text-[#0B1B3B] dark:text-white">{value.title}</h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
