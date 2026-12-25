import { Check, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { DOCTOR_PROFILE, INSTITUTION_INFO } from '../data/siteContent';
import type {
  ConsultationMode,
  InquiryFormData,
  InquiryValidationErrors,
  Language,
} from '../types/site';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  formatInquiryMessage,
  validateInquiryForm,
} from '../utils/inquiry';

interface InquiryFormProps {
  lang: Language;
  defaultMode?: ConsultationMode;
}

const TIME_SLOTS: Array<{ value: string; label: { bn: string; en: string } }> = [
  {
    value: '',
    label: { bn: 'যেকোনো উপলব্ধ সময়', en: 'Any available session' },
  },
  {
    value: 'Friday–Saturday Morning (7:00 AM – 12:00 PM)',
    label: {
      bn: 'শুক্র–শনি সকাল (সকাল ৭টা – দুপুর ১২টা)',
      en: 'Fri–Sat Morning (7:00 AM – 12:00 PM)',
    },
  },
  {
    value: 'Afternoon Session (4:00 PM – 6:30 PM)',
    label: {
      bn: 'বিকেল সেশন (বিকেল ৪টা – সন্ধ্যা ৬:৩০টা)',
      en: 'Afternoon (4:00 PM – 6:30 PM)',
    },
  },
  {
    value: 'Evening Session (6:30 PM – 10:00 PM)',
    label: {
      bn: 'সন্ধ্যা ও রাত সেশন (৬:৩০টা – রাত ১০টা)',
      en: 'Evening (6:30 PM – 10:00 PM)',
    },
  },
];

export function InquiryForm({ lang, defaultMode = 'chamber' }: InquiryFormProps) {
  const [form, setForm] = useState<InquiryFormData>({
    fullName: '',
    phone: '',
    email: '',
    location: '',
    mode: defaultMode,
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(form, lang);
    setErrors(validationErrors);
    setCopyStatus('idle');

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    setPreparedMessage(formatInquiryMessage(form, lang));
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('error');
    }
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      phone: '',
      email: '',
      location: '',
      mode: defaultMode,
      preferredDate: '',
      preferredTime: '',
      message: '',
    });
    setErrors({});
    setPreparedMessage(null);
    setCopyStatus('idle');
  };

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm rounded-md border bg-white dark:bg-[#0D1713] text-[#1E2421] dark:text-[#EEF4F0] placeholder:text-[#6B7A72] dark:placeholder:text-[#7D9488] focus:outline-none focus:ring-2 focus:ring-[#0E4D37]/25 dark:focus:ring-[#6EE0A8]/25 transition-colors';

  return (
    <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-8">
      <div className="mb-6">
        <h3 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
          {lang === 'bn'
            ? 'অ্যাপয়েন্টমেন্ট / পরামর্শের অনুরোধ প্রস্তুত করুন'
            : 'Prepare an Appointment / Consultation Request'}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD]">
          {lang === 'bn'
            ? 'এই ফর্মটি কোনো স্বয়ংক্রিয় বুকিং নিশ্চিত করে না। তারিখ, সময় ও বিবরণ পূরণ করলে আপনার বার্তাটি তৈরি হবে; এরপর সরাসরি WhatsApp (উপলব্ধ থাকলে) অথবা ইমেইলে পাঠাতে পারবেন।'
            : 'This request does not automatically guarantee an appointment. Completing this form prepares a structured message that you send directly via WhatsApp (if supported) or email for confirmation.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="inquiry-name"
              className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
            >
              {lang === 'bn' ? 'রোগীর / আপনার নাম *' : 'Patient / Full Name *'}
            </label>
            <input
              id="inquiry-name"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => {
                setForm({ ...form, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
              }}
              placeholder={lang === 'bn' ? 'যেমন: মোঃ করিম' : 'e.g. Md. Karim'}
              aria-invalid={Boolean(errors.fullName)}
              className={`${inputBase} ${
                errors.fullName
                  ? 'border-red-600 dark:border-red-400'
                  : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]'
              }`}
            />
            {errors.fullName && (
              <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-phone"
              className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
            >
              {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Phone Number *'}
            </label>
            <input
              id="inquiry-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => {
                setForm({ ...form, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
              placeholder="017XXXXXXXX"
              aria-invalid={Boolean(errors.phone)}
              className={`${inputBase} tabular-nums ${
                errors.phone
                  ? 'border-red-600 dark:border-red-400'
                  : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]'
              }`}
            />
            {errors.phone && (
              <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="inquiry-email"
              className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
            >
              {lang === 'bn' ? 'ইমেইল (ঐচ্ছিক)' : 'Email (Optional)'}
            </label>
            <input
              id="inquiry-email"
              type="email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              placeholder="example@email.com"
              aria-invalid={Boolean(errors.email)}
              className={`${inputBase} ${
                errors.email
                  ? 'border-red-600 dark:border-red-400'
                  : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]'
              }`}
            />
            {errors.email && (
              <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-location"
              className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
            >
              {lang === 'bn' ? 'এলাকা / জেলা (ঐচ্ছিক)' : 'Location / District (Optional)'}
            </label>
            <input
              id="inquiry-location"
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder={
                lang === 'bn' ? 'যেমন: চাঁপাইনবাবগঞ্জ / ঢাকা' : 'e.g. Chapainawabganj / Dhaka'
              }
              className={`${inputBase} border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <span className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5">
              {lang === 'bn' ? 'পরামর্শের ধরন' : 'Consultation Mode'}
            </span>
            <div
              role="group"
              aria-label={lang === 'bn' ? 'পরামর্শের ধরন' : 'Consultation Mode'}
              className="grid grid-cols-2 gap-1 p-1 bg-[#EFF6F2] dark:bg-[#172B22] rounded-md"
            >
              <button
                type="button"
                aria-pressed={form.mode === 'chamber'}
                onClick={() => setForm({ ...form, mode: 'chamber' })}
                className={`py-2 px-2.5 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  form.mode === 'chamber'
                    ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                    : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                }`}
              >
                {lang === 'bn' ? 'চেম্বার' : 'In-Person'}
              </button>
              <button
                type="button"
                aria-pressed={form.mode === 'online'}
                onClick={() => setForm({ ...form, mode: 'online' })}
                className={`py-2 px-2.5 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  form.mode === 'online'
                    ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                    : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                }`}
              >
                {lang === 'bn' ? 'অনলাইন' : 'Online'}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="inquiry-date"
              className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
            >
              {lang === 'bn' ? 'পছন্দের তারিখ (ঐচ্ছিক)' : 'Preferred Date'}
            </label>
            <input
              id="inquiry-date"
              type="date"
              value={form.preferredDate}
              onChange={(e) => {
                setForm({ ...form, preferredDate: e.target.value });
                if (errors.message) setErrors({ ...errors, message: undefined });
              }}
              className={`${inputBase} tabular-nums border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]`}
            />
          </div>

          <div>
            <label
              htmlFor="inquiry-time"
              className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
            >
              {lang === 'bn' ? 'পছন্দের সময় (ঐচ্ছিক)' : 'Preferred Time'}
            </label>
            <select
              id="inquiry-time"
              value={form.preferredTime}
              onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
              className={`${inputBase} border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]`}
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot.value || 'any'} value={slot.value}>
                  {slot.label[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="inquiry-message"
            className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
          >
            {lang === 'bn'
              ? 'সংক্ষিপ্ত বার্তা (তারিখ না দিলে আবশ্যক)'
              : 'Short Message (required if no date selected)'}
          </label>
          <textarea
            id="inquiry-message"
            rows={4}
            value={form.message}
            onChange={(e) => {
              setForm({ ...form, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            placeholder={
              lang === 'bn'
                ? 'সংক্ষেপে পরামর্শের বিষয় বা ওষুধ ডেলিভারি সম্পর্কে প্রশ্ন লিখুন (ব্যক্তিগত গোপন মেডিকেল তথ্য পাঠানো থেকে বিরত থাকুন)।'
                : 'Briefly mention your inquiry or medicine delivery question (avoid sensitive personal medical records here).'
            }
            aria-invalid={Boolean(errors.message)}
            className={`${inputBase} resize-y ${
              errors.message
                ? 'border-red-600 dark:border-red-400'
                : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]'
            }`}
          />
          {errors.message && (
            <p role="alert" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
              {errors.message}
            </p>
          )}
        </div>

        <p className="text-xs text-[#607067] dark:text-[#8DA598] leading-relaxed">
          {lang === 'bn'
            ? 'গোপনীয়তা নোট: এই ওয়েবসাইট কোনো ডেটাবেসে আপনার তথ্য সংরক্ষণ করে না।'
            : 'Privacy note: This website does not store your form input on any server or database.'}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D37]"
          >
            {lang === 'bn' ? 'বার্তা প্রস্তুত করুন' : 'Prepare Request'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 text-sm font-medium text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white rounded-md transition-colors cursor-pointer min-h-[44px]"
          >
            {lang === 'bn' ? 'পুনরায় লিখুন' : 'Reset'}
          </button>
        </div>
      </form>

      {preparedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-8 pt-6 border-t border-[#DCE7E0] dark:border-[#243B30] space-y-4"
        >
          <div>
            <h4 className="text-base font-semibold text-[#0E4D37] dark:text-[#86CFA7]">
              {lang === 'bn'
                ? 'আপনার অনুরোধের বার্তাটি পাঠানোর জন্য প্রস্তুত'
                : 'Your request message is ready to send'}
            </h4>
            <p className="mt-1 text-sm text-[#4D5B53] dark:text-[#B5C8BD]">
              {lang === 'bn'
                ? 'এটি এখনো নিশ্চিত অ্যাপয়েন্টমেন্ট নয়। নিচের যেকোনো একটি মাধ্যম নির্বাচন করে বার্তাটি সরাসরি পাঠান।'
                : 'This is not a confirmed booking yet. Choose a direct channel below to send your message.'}
            </p>
          </div>

          <pre className="p-4 rounded-md bg-[#F7FAF8] dark:bg-[#0D1713] border border-[#DCE7E0] dark:border-[#243B30] text-xs sm:text-sm text-[#1E2421] dark:text-[#EEF4F0] whitespace-pre-wrap font-sans leading-relaxed">
            {preparedMessage}
          </pre>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
            <a
              href={buildWhatsAppHref(preparedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#1F7A56] hover:bg-[#176143] rounded-md transition-colors min-h-[42px] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href={buildMailtoHref(preparedMessage, lang, INSTITUTION_INFO.officialEmail)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#1B3529] hover:bg-[#E0EFE6] dark:hover:bg-[#234334] rounded-md transition-colors min-h-[42px] whitespace-nowrap"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{lang === 'bn' ? 'অফিশিয়াল ইমেইল' : 'Clinic Email'}</span>
            </a>

            <a
              href={buildMailtoHref(preparedMessage, lang, DOCTOR_PROFILE.email)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[42px] whitespace-nowrap"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{lang === 'bn' ? 'ডাক্তারের ইমেইল' : 'Doctor Email'}</span>
            </a>

            <a
              href={INSTITUTION_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1E2421] dark:text-[#EEF4F0] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[42px] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>{lang === 'bn' ? 'কল করুন' : 'Call Now'}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#4D5B53] dark:text-[#B5C8BD] hover:text-[#0E4D37] dark:hover:text-white border border-transparent hover:border-[#DCE7E0] dark:hover:border-[#2C4438] rounded-md transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              {copyStatus === 'copied' ? (
                <Check className="w-4 h-4 shrink-0 text-[#1F7A56] dark:text-[#6EE0A8]" />
              ) : (
                <Copy className="w-4 h-4 shrink-0" />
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
                ? 'কপি করা যায়নি। উপরের বক্স থেকে লেখাটি নির্বাচন করে ম্যানুয়ালি কপি করুন।'
                : 'Copy was blocked by the browser. Please select and copy the message box above manually.'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
