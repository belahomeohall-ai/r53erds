import { Monitor, Moon, RotateCcw, Sun, X } from 'lucide-react';
import type { AccessibilityPreferences, Language, ThemeMode } from '../types/site';
import { MAX_FONT_SCALE, MIN_FONT_SCALE } from '../utils/preferences';

interface AccessibilityPanelProps {
  open: boolean;
  lang: Language;
  preferences: AccessibilityPreferences;
  onUpdate: (next: Partial<AccessibilityPreferences>) => void;
  onReset: () => void;
  onClose: () => void;
}

export function AccessibilityPanel({
  open,
  lang,
  preferences,
  onUpdate,
  onReset,
  onClose,
}: AccessibilityPanelProps) {
  if (!open) return null;

  const themeOptions: Array<{ mode: ThemeMode; label: { bn: string; en: string }; icon: typeof Sun }> = [
    { mode: 'light', label: { bn: 'লাইট', en: 'Light' }, icon: Sun },
    { mode: 'dark', label: { bn: 'ডার্ক', en: 'Dark' }, icon: Moon },
    { mode: 'system', label: { bn: 'সিস্টেম', en: 'System' }, icon: Monitor },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'bn' ? 'প্রদর্শন ও অ্যাক্সেসিবিলিটি' : 'Display & Accessibility'}
      className="fixed inset-0 z-50 flex items-start justify-end bg-black/40 p-4 pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl shadow-2xl p-5 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#DCE7E0] dark:border-[#243B30]">
          <h2 className="text-base font-semibold text-[#1E2421] dark:text-white">
            {lang === 'bn'
              ? 'প্রদর্শন ও পড়ার সুবিধা'
              : 'Display & Accessibility'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'bn' ? 'প্যানেল বন্ধ করুন' : 'Close panel'}
            className="p-1.5 rounded-md text-[#4D5B53] dark:text-[#A4B9AD] hover:bg-[#EFF6F2] dark:hover:bg-[#1C3328] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Theme Mode */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#4D5B53] dark:text-[#A4B9AD]">
            {lang === 'bn' ? 'থিম মোড' : 'Appearance'}
          </p>
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#EFF6F2] dark:bg-[#172B22] rounded-lg">
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              const active = preferences.themeMode === opt.mode;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdate({ themeMode: opt.mode })}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                      : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{opt.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#4D5B53] dark:text-[#A4B9AD]">
              {lang === 'bn' ? 'লেখার আকার' : 'Font Size'}
            </span>
            <span className="font-semibold text-[#0E4D37] dark:text-[#9FD3B6] tabular-nums">
              {preferences.fontScale}%
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={preferences.fontScale <= MIN_FONT_SCALE}
              onClick={() =>
                onUpdate({ fontScale: Math.max(MIN_FONT_SCALE, preferences.fontScale - 12.5) })
              }
              className="py-2 text-sm font-medium border border-[#DCE7E0] dark:border-[#2C4438] rounded-md text-[#1E2421] dark:text-white hover:bg-[#F7FAF8] dark:hover:bg-[#192A22] disabled:opacity-40 cursor-pointer"
            >
              A−
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ fontScale: 100 })}
              className="py-2 text-xs font-medium border border-[#DCE7E0] dark:border-[#2C4438] rounded-md text-[#1E2421] dark:text-white hover:bg-[#F7FAF8] dark:hover:bg-[#192A22] cursor-pointer"
            >
              {lang === 'bn' ? 'রিসেট' : 'Reset'}
            </button>
            <button
              type="button"
              disabled={preferences.fontScale >= MAX_FONT_SCALE}
              onClick={() =>
                onUpdate({ fontScale: Math.min(MAX_FONT_SCALE, preferences.fontScale + 12.5) })
              }
              className="py-2 text-sm font-medium border border-[#DCE7E0] dark:border-[#2C4438] rounded-md text-[#1E2421] dark:text-white hover:bg-[#F7FAF8] dark:hover:bg-[#192A22] disabled:opacity-40 cursor-pointer"
            >
              A+
            </button>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-2.5 pt-1 border-t border-[#DCE7E0] dark:border-[#243B30]">
          {[
            {
              key: 'highContrast' as const,
              label: { bn: 'হাই কনট্রাস্ট মোড', en: 'High Contrast Mode' },
              value: preferences.highContrast,
            },
            {
              key: 'easyReading' as const,
              label: { bn: 'সহজ পাঠ মোড', en: 'Easy Reading Mode' },
              value: preferences.easyReading,
            },
            {
              key: 'reduceMotion' as const,
              label: { bn: 'অ্যানিমেশন কমান', en: 'Reduce Motion' },
              value: preferences.reduceMotion,
            },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={item.value}
              onClick={() => onUpdate({ [item.key]: !item.value })}
              className="w-full flex items-center justify-between py-2 px-3 rounded-lg bg-[#F7FAF8] dark:bg-[#162720] hover:bg-[#EFF6F2] dark:hover:bg-[#1D3329] transition-colors cursor-pointer"
            >
              <span className="text-sm font-medium text-[#1E2421] dark:text-[#EEF4F0]">
                {item.label[lang]}
              </span>
              <span
                className={`text-xs font-semibold ${
                  item.value
                    ? 'text-[#0E4D37] dark:text-[#7FE0AF]'
                    : 'text-[#607067] dark:text-[#8DA598]'
                }`}
              >
                {item.value
                  ? lang === 'bn'
                    ? 'চালু'
                    : 'On'
                  : lang === 'bn'
                    ? 'বন্ধ'
                    : 'Off'}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#0E4D37] dark:hover:text-white cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>
            {lang === 'bn' ? 'সব সেটিংস রিসেট করুন' : 'Reset all display preferences'}
          </span>
        </button>
      </div>
    </div>
  );
}
