import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PageIntro } from '../components/PageIntro';
import { FEEDBACK_CATEGORIES } from '../data/expansionContent';
import { INSTITUTION_INFO } from '../data/siteContent';
import type {
  FeedbackFormData,
  FeedbackValidationErrors,
  Language,
  PageRoute,
} from '../types/site';
import { formatFeedbackMessage, validateFeedbackForm } from '../utils/feedback';
import { buildMailtoHref, buildWhatsAppHref } from '../utils/inquiry';

interface FeedbackPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function FeedbackPage({ lang, onNavigate }: FeedbackPageProps) {
  const [form, setForm] = useState<FeedbackFormData>({
    category: 'general',
    name: '',
    contact: '',
    message: '',
  });
  const [errors, setErrors] = useState<FeedbackValidationErrors>({});
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateFeedbackForm(form, lang);
    setErrors(validation);
    setCopyStatus('idle');
    if (Object.keys(validation).length > 0) {
      setPrepared(null);
      return;
    }
    setPrepared(formatFeedbackMessage(form, lang));
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'মতামত' : 'Feedback'}
        title={lang === 'bn' ? 'ওয়েবসাইট মতামত ও পরামর্শ' : 'Website Feedback System'}
        subtitle={
          lang === 'bn'
            ? 'ওয়েবসাইটের মানোন্নয়ন, কারিগরি সমস্যা বা সাধারণ প্রশ্ন সরাসরি আমাদের জানান।'
            : 'Share suggestions, report technical issues, or ask general questions about the website.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-8 space-y-6">
          <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
            {lang === 'bn'
              ? 'দ্রষ্টব্য: এই মতামত কোনো ডাটাবেসে সংরক্ষণ করা হয় না। অনুগ্রহ করে এখানে কোনো সংবেদনশীল ব্যক্তিগত বা চিকিৎসা সংক্রান্ত তথ্য লিখবেন না।'
              : 'Note: Feedback is not stored in any database. Please do not include sensitive personal or medical details here.'}
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="space-y-2">
              <span className="block text-sm font-medium text-[#1E2421] dark:text-white">
                {lang === 'bn' ? 'মতামতের ধরন' : 'Feedback Category'}
              </span>
              <div className="flex flex-wrap gap-2">
                {FEEDBACK_CATEGORIES.map((cat) => {
                  const active = form.category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setForm({ ...form, category: cat.id })}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#0E4D37] text-white dark:bg-[#2E9169]'
                          : 'bg-[#EFF6F2] dark:bg-[#172B22] text-[#3B4841] dark:text-[#B5C8BD]'
                      }`}
                    >
                      {cat.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="fb-name"
                  className="block text-sm font-medium text-[#1E2421] dark:text-white mb-1.5"
                >
                  {lang === 'bn' ? 'আপনার নাম (ঐচ্ছিক)' : 'Your Name (Optional)'}
                </label>
                <input
                  id="fb-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#C9D8CE] dark:border-[#2C4438] bg-white dark:bg-[#162720] text-[#1E2421] dark:text-white focus:outline-none focus:border-[#0E4D37]"
                />
              </div>
              <div>
                <label
                  htmlFor="fb-contact"
                  className="block text-sm font-medium text-[#1E2421] dark:text-white mb-1.5"
                >
                  {lang === 'bn' ? 'ইমেইল/ফোন (ঐচ্ছিক)' : 'Email/Phone (Optional)'}
                </label>
                <input
                  id="fb-contact"
                  type="text"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#C9D8CE] dark:border-[#2C4438] bg-white dark:bg-[#162720] text-[#1E2421] dark:text-white focus:outline-none focus:border-[#0E4D37]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="fb-message"
                className="block text-sm font-medium text-[#1E2421] dark:text-white mb-1.5"
              >
                {lang === 'bn' ? 'আপনার মতামত বা পরামর্শ *' : 'Message *'}
              </label>
              <textarea
                id="fb-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({});
                }}
                aria-invalid={Boolean(errors.message)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white dark:bg-[#162720] text-[#1E2421] dark:text-white focus:outline-none resize-y ${
                  errors.message
                    ? 'border-red-600'
                    : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37]'
                }`}
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] rounded-md cursor-pointer transition-colors min-h-[44px]"
            >
              {lang === 'bn' ? 'মতামত বার্তা প্রস্তুত করুন' : 'Prepare Feedback'}
            </button>
          </form>

          {prepared && (
            <div
              role="status"
              aria-live="polite"
              className="pt-6 border-t border-[#DCE7E0] dark:border-[#243B30] space-y-4"
            >
              <p className="text-sm font-semibold text-[#0E4D37] dark:text-[#9FD3B6]">
                {lang === 'bn'
                  ? 'মতামত বার্তাটি পাঠানোর জন্য প্রস্তুত (এখনো জমা হয়নি):'
                  : 'Your feedback message is ready to send (not yet submitted):'}
              </p>
              <pre className="p-4 rounded-md bg-[#F7FAF8] dark:bg-[#162720] text-xs sm:text-sm text-[#1E2421] dark:text-[#E5F0E9] whitespace-pre-wrap font-sans leading-relaxed">
                {prepared}
              </pre>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppHref(prepared)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1F7A56] hover:bg-[#176143] rounded-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={buildMailtoHref(prepared, lang, INSTITUTION_INFO.officialEmail)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#172E24] rounded-md"
                >
                  <Mail className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ইমেইল' : 'Send Email'}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#35413B] dark:text-[#CBD7D0] border border-[#DCE7E0] dark:border-[#2C4438] rounded-md cursor-pointer"
                >
                  {copyStatus === 'copied' ? (
                    <Check className="w-4 h-4 text-[#1F7A56]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>
                    {copyStatus === 'copied'
                      ? lang === 'bn'
                        ? 'কপি হয়েছে'
                        : 'Copied'
                      : lang === 'bn'
                        ? 'কপি করুন'
                        : 'Copy'}
                  </span>
                </button>
              </div>
              {copyStatus === 'error' && (
                <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                  {lang === 'bn'
                    ? 'ব্রাউজার কপি অনুমতি দেয়নি। অনুগ্রহ করে উপরের লেখাটি নির্বাচন করে ম্যানুয়ালি কপি করুন।'
                    : 'Copy blocked by browser. Please select and copy the message text manually.'}
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
