import { INSTITUTION_INFO } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface PageIntroProps {
  lang: Language;
  kicker: string;
  title: string;
  subtitle: string;
  onNavigate: (route: PageRoute) => void;
}

export function PageIntro({ lang, kicker, title, subtitle, onNavigate }: PageIntroProps) {
  return (
    <section className="bg-[#F7FAF8] dark:bg-[#111D18] border-b border-[#DCE7E0] dark:border-[#243B30]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="no-print flex items-center gap-2 text-xs sm:text-sm text-[#4D5B53] dark:text-[#A4B9AD] mb-4">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hover:text-[#0E4D37] dark:hover:text-white transition-colors"
          >
            {INSTITUTION_INFO.name[lang]}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#0E4D37] dark:text-[#86CFA7] font-medium">{kicker}</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E2421] dark:text-white tracking-tight max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
