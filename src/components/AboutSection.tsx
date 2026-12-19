import React from 'react';
import { Flame, HeartHandshake, Smartphone } from 'lucide-react';
import { UI_TEXT } from '../lib/i18n';

interface AboutSectionProps {
  lang: 'id' | 'en';
}

const ICONS = [Flame, HeartHandshake, Smartphone];
const CARD_BG = [
  'bg-[#D1FAE5] dark:bg-[#1E3B31]',
  'bg-[#FEF3C7] dark:bg-[#3A3122]',
  'bg-[#FFE4E6] dark:bg-[#3E242D]',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const t = UI_TEXT[lang].about;

  return (
    <section id="about" className="px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#111111]/65 dark:text-[#FAF5E8]/65">
              {t.kicker}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
              {t.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base font-medium text-[#111111]/75 dark:text-[#FAF5E8]/75">
            {t.desc}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {t.items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <article
                key={item.title}
                className={`flex flex-col rounded-2xl p-6 retro-card transition-transform duration-200 hover:-translate-y-1 ${CARD_BG[idx]}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#23202C] shadow-[2px_2px_0px_#111111] dark:shadow-[2px_2px_0px_#09080C]">
                  <Icon className="h-6 w-6 text-[#111111] dark:text-[#FAF5E8]" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#111111] dark:text-[#FAF5E8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed font-medium text-[#111111]/80 dark:text-[#FAF5E8]/80">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
