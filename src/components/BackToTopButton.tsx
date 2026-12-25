import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language } from '../types/site';

interface BackToTopButtonProps {
  lang: Language;
}

export function BackToTopButton({ lang }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={lang === 'bn' ? 'উপরে ফিরে যান' : 'Back to top'}
      className="no-print fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0E4D37] dark:bg-[#247A57] text-white shadow-lg hover:bg-[#093A29] dark:hover:bg-[#1C6447] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D37]"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
