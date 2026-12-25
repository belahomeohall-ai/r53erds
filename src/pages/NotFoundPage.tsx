import { ArrowLeft } from 'lucide-react';
import type { Language, PageRoute } from '../types/site';

interface NotFoundPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function NotFoundPage({ lang, onNavigate }: NotFoundPageProps) {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
      <p className="text-sm font-semibold text-[#1F7A56] dark:text-[#86CFA7] tabular-nums">
        404
      </p>
      <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E2421] dark:text-white">
        {lang === 'bn' ? 'পাতাটি পাওয়া যায়নি' : 'Page Not Found'}
      </h1>
      <p className="text-base text-[#4D5B53] dark:text-[#B5C8BD] max-w-lg mx-auto">
        {lang === 'bn'
          ? 'আপনি যে ঠিকানাটি খোলার চেষ্টা করছেন তা পাওয়া যায়নি বা পরিবর্তিত হয়েছে।'
          : 'The page address you tried to open does not exist or may have moved.'}
      </p>
      <div>
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] rounded-md transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'মূল পাতায় ফিরে যান' : 'Return to Home'}</span>
        </a>
      </div>
    </section>
  );
}
