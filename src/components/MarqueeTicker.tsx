import React from 'react';
import { Star } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export const MarqueeTicker: React.FC = () => {
  const { content } = useSiteContent();
  const items = content.marquee.length > 0 ? content.marquee : ['$BUBUDU'];
  const repeated = [...items, ...items];

  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FBBF24] py-3 sm:py-3.5"
      aria-label="Informasi utama token"
    >
      <div className="marquee-track flex items-center">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 whitespace-nowrap shrink-0"
          >
            <span className="font-display text-base sm:text-lg font-bold tracking-wide text-[#111111]">
              {item}
            </span>
            <Star
              className="h-4 w-4 shrink-0 fill-[#FFF8E7] text-[#111111]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
