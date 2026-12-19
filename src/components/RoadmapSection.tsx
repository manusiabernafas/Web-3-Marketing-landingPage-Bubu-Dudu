import React from 'react';
import { CheckCircle2, Circle, Rocket } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { UI_TEXT } from '../lib/i18n';

interface RoadmapSectionProps {
  lang: 'id' | 'en';
}

interface RoadmapPhaseItem {
  id: string;
  phase: string;
  title: string;
  timeline: string;
  status: string;
  bgColor: string;
  accentColor: string;
  items: string[];
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ lang }) => {
  const { content } = useSiteContent();
  const t = UI_TEXT[lang].roadmap;
  const phases: RoadmapPhaseItem[] = content.roadmap;

  const mapStatusLabel = (status: string) => {
    if (status === 'Selesai' || status === 'Completed') return t.statusMap.Completed;
    if (status === 'Berjalan' || status === 'In Progress') return t.statusMap['In Progress'];
    return t.statusMap.Upcoming;
  };

  return (
    <section id="roadmap" className="px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading + Astronaut Sticker */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-bold tracking-wide text-[#111111]/65 dark:text-[#FAF5E8]/65">
              {t.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
              {t.heading}
            </h2>
            <p className="max-w-xl text-sm sm:text-base font-medium leading-relaxed text-[#111111]/80 dark:text-[#FAF5E8]/80">
              {t.desc}
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative flex flex-col items-center rounded-2xl bg-white p-4 sm:p-5 retro-card-lg max-w-xs w-full">
              <img
                src={content.media.astronaut}
                alt={t.stickerCaption}
                referrerPolicy="no-referrer"
                className="h-44 w-44 sm:h-48 sm:w-48 object-contain animate-gentle-float"
              />
              <p className="mt-1 font-display text-sm font-bold text-[#111111]">
                {t.stickerCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Staggered 3 Phase Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:items-start">
          {phases.map((item, idx) => {
            const staggerClass = idx === 1 ? 'md:mt-6' : idx === 2 ? 'md:mt-12' : '';
            const isCompleted = item.status === 'Selesai' || item.status === 'Completed';
            const isRunning = item.status === 'Berjalan' || item.status === 'In Progress';

            return (
              <article
                key={item.id}
                style={{ backgroundColor: item.bgColor }}
                className={`rounded-2xl p-6 text-[#111111] retro-card-lg transition-transform duration-200 hover:-translate-y-1 ${staggerClass}`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#111111]/75">
                  <span>{item.timeline}</span>
                  <span>{mapStatusLabel(item.status)}</span>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <div
                    style={{ backgroundColor: item.accentColor }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] shadow-[2px_2px_0px_#111111]"
                  >
                    <Rocket className="h-5 w-5 text-[#111111]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111111]/65">{item.phase}</p>
                    <h3 className="font-display text-2xl font-bold leading-tight text-[#111111]">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 border-t-2 border-[#111111]/15 pt-4">
                  {item.items.map((milestone, mIdx) => {
                    const isDone = isCompleted || (isRunning && mIdx === 0);
                    return (
                      <li key={`${milestone}-${mIdx}`} className="flex items-start gap-2.5 text-sm font-medium leading-snug text-[#111111]">
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]/45" aria-hidden="true" />
                        )}
                        <span>{milestone}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
