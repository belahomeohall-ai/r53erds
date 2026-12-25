import { Check, Copy, Printer, Share2 } from 'lucide-react';
import { useState } from 'react';
import type { Language } from '../types/site';

interface SharePrintBarProps {
  lang: Language;
  title: string;
  shareUrl?: string;
  printLabel?: string;
}

export function SharePrintBar({
  lang,
  title,
  shareUrl,
  printLabel,
}: SharePrintBarProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'shared' | 'error'>('idle');

  const resolvedUrl = shareUrl ?? (typeof window !== 'undefined' ? window.location.href : '');

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setStatus('copied');
      setTimeout(() => setStatus('idle'), 2500);
    } catch {
      setStatus('error');
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url: resolvedUrl });
        setStatus('shared');
        setTimeout(() => setStatus('idle'), 2500);
        return;
      } catch {
        // User canceled or share unsupported; fall back silently to copy
      }
    }
    await handleCopyLink();
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#173327] hover:bg-[#DFECE4] dark:hover:bg-[#1F4434] rounded-md transition-colors cursor-pointer min-h-[38px]"
      >
        <Share2 className="w-4 h-4 shrink-0" />
        <span>{lang === 'bn' ? 'শেয়ার করুন' : 'Share'}</span>
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#35413B] dark:text-[#CBD7D0] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EA888] rounded-md transition-colors cursor-pointer min-h-[38px]"
      >
        {status === 'copied' ? (
          <Check className="w-4 h-4 text-[#1F7A56] dark:text-[#6EE0A8] shrink-0" />
        ) : (
          <Copy className="w-4 h-4 shrink-0" />
        )}
        <span>
          {status === 'copied'
            ? lang === 'bn'
              ? 'লিংক কপি হয়েছে'
              : 'Link copied'
            : lang === 'bn'
              ? 'লিংক কপি'
              : 'Copy Link'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#35413B] dark:text-[#CBD7D0] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EA888] rounded-md transition-colors cursor-pointer min-h-[38px]"
      >
        <Printer className="w-4 h-4 shrink-0" />
        <span>{printLabel ?? (lang === 'bn' ? 'প্রিন্ট (A4)' : 'Print (A4)')}</span>
      </button>

      {status === 'error' && (
        <span role="alert" className="text-xs text-red-700 dark:text-red-400">
          {lang === 'bn'
            ? 'কপি করা যায়নি। ব্রাউজার অ্যাড্রেস বার থেকে লিংক কপি করুন।'
            : 'Copy blocked. Please copy the link from your browser address bar.'}
        </span>
      )}
    </div>
  );
}
