import {
  Calendar,
  Check,
  Clock,
  Copy,
  Info,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { PageIntro } from '../components/PageIntro';
import { DOCTOR_PROFILE, INSTITUTION_INFO } from '../data/siteContent';
import type {
  AppointmentFormData,
  AppointmentRecord,
  AppointmentValidationErrors,
  Language,
  PageRoute,
} from '../types/site';
import {
  APPOINTMENTS_STORAGE_KEY,
  findSlotById,
  formatAppointmentSlipText,
  generateAppointmentRef,
  getTodayIsoLocal,
  getWeekdayName,
  getWeekdaySessions,
  MAX_LOCAL_APPOINTMENTS,
  sanitizeAppointmentRecords,
  validateAppointmentForm,
} from '../utils/appointment';
import { buildMailtoHref, buildWhatsAppHref } from '../utils/inquiry';

interface AppointmentPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

function readLocalAppointments(): AppointmentRecord[] {
  try {
    const raw = window.localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeAppointmentRecords(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function AppointmentPage({ lang, onNavigate }: AppointmentPageProps) {
  const todayIso = useMemo(() => getTodayIsoLocal(), []);
  const [form, setForm] = useState<AppointmentFormData>({
    mode: 'online',
    visitType: 'first',
    date: todayIso,
    slotId: '',
    fullName: '',
    phone: '',
    age: '',
    email: '',
    location: '',
    note: '',
  });
  const [errors, setErrors] = useState<AppointmentValidationErrors>({});
  const [savedRecords, setSavedRecords] = useState<AppointmentRecord[]>(readLocalAppointments);
  const [activeSlip, setActiveSlip] = useState<AppointmentRecord | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const sessionGroups = useMemo(() => getWeekdaySessions(form.date), [form.date]);
  const selectedWeekday = useMemo(() => getWeekdayName(form.date, lang), [form.date, lang]);

  // Pre-mark slots already chosen on this device for the same date
  const locallyPickedSlots = useMemo(() => {
    const set = new Set<string>();
    for (const rec of savedRecords) {
      if (rec.date === form.date) set.add(rec.slotId);
    }
    return set;
  }, [savedRecords, form.date]);

  // Persist local appointment request history to this device only
  useEffect(() => {
    try {
      window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(savedRecords));
    } catch {
      // Ignore storage write restrictions
    }
  }, [savedRecords]);

  // Reset slotId if date changes to a weekday where previous slot doesn't exist
  useEffect(() => {
    if (form.slotId && !findSlotById(form.date, form.slotId)) {
      setForm((prev) => ({ ...prev, slotId: '' }));
    }
  }, [form.date, form.slotId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAppointmentForm(form, lang, todayIso);
    setErrors(validationErrors);
    setCopyStatus('idle');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const pickedSlot = findSlotById(form.date, form.slotId);
    if (!pickedSlot) return;

    const record: AppointmentRecord = {
      refCode: generateAppointmentRef(form.date),
      createdAtIso: new Date().toISOString(),
      mode: form.mode,
      visitType: form.visitType,
      date: form.date,
      slotId: pickedSlot.id,
      slotLabel: pickedSlot.label,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      age: form.age.trim(),
      email: form.email.trim(),
      location: form.location.trim(),
      note: form.note.trim(),
      status: 'ready',
    };

    setSavedRecords((prev) => [record, ...prev].slice(0, MAX_LOCAL_APPOINTMENTS));
    setActiveSlip(record);

    // Smooth scroll slip into view on smaller screens
    setTimeout(() => {
      document.getElementById('appointment-slip-panel')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  const handleMarkSent = (refCode: string) => {
    setSavedRecords((prev) =>
      prev.map((rec) => (rec.refCode === refCode ? { ...rec, status: 'sent' } : rec)),
    );
    setActiveSlip((prev) =>
      prev && prev.refCode === refCode ? { ...prev, status: 'sent' } : prev,
    );
  };

  const handleToggleSent = (refCode: string) => {
    setSavedRecords((prev) =>
      prev.map((rec) =>
        rec.refCode === refCode
          ? { ...rec, status: rec.status === 'sent' ? 'ready' : 'sent' }
          : rec,
      ),
    );
    setActiveSlip((prev) =>
      prev && prev.refCode === refCode
        ? { ...prev, status: prev.status === 'sent' ? 'ready' : 'sent' }
        : prev,
    );
  };

  const handleDeleteRecord = (refCode: string) => {
    setSavedRecords((prev) => prev.filter((rec) => rec.refCode !== refCode));
    if (activeSlip?.refCode === refCode) {
      setActiveSlip(null);
    }
  };

  const handleClearAll = () => {
    setSavedRecords([]);
    setActiveSlip(null);
  };

  const handleCopySlip = async (record: AppointmentRecord) => {
    try {
      await navigator.clipboard.writeText(formatAppointmentSlipText(record, lang));
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('error');
    }
  };

  const handleResetForm = () => {
    setForm({
      mode: 'online',
      visitType: 'first',
      date: todayIso,
      slotId: '',
      fullName: '',
      phone: '',
      age: '',
      email: '',
      location: '',
      note: '',
    });
    setErrors({});
    setCopyStatus('idle');
  };

  const slipMessage = activeSlip ? formatAppointmentSlipText(activeSlip, lang) : '';

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm rounded-md border bg-white dark:bg-[#0D1713] text-[#1E2421] dark:text-[#EEF4F0] placeholder:text-[#6B7A72] dark:placeholder:text-[#7D9488] focus:outline-none focus:ring-2 focus:ring-[#0E4D37]/25 dark:focus:ring-[#6EE0A8]/25 transition-colors';

  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'অনলাইন অ্যাপয়েন্টমেন্ট' : 'Online Appointment'}
        title={
          lang === 'bn'
            ? 'অনলাইন অ্যাপয়েন্টমেন্ট ও সময় নির্বাচন'
            : 'Online Appointment Request'
        }
        subtitle={
          lang === 'bn'
            ? 'প্রথম ও ফলোআপ পরামর্শ বিনামূল্যে। পছন্দের তারিখ ও চেম্বার সেশনের সময় নির্বাচন করে একটি প্রিন্টযোগ্য অনুরোধ স্লিপ তৈরি করুন।'
            : 'First and follow-up consultations are free. Pick your preferred date and visiting session slot to prepare a printable request slip.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        {/* Transparency Notice */}
        <div className="no-print flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-[#EFF6F2] dark:bg-[#13251D] border border-[#DCE7E0] dark:border-[#243B30]">
          <Info className="w-5 h-5 text-[#0E4D37] dark:text-[#86CFA7] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#35413B] dark:text-[#C8D8CE]">
            {lang === 'bn'
              ? 'গুরুত্বপূর্ণ তথ্য: আপনার তৈরি অ্যাপয়েন্টমেন্ট অনুরোধটি কেবল এই ডিভাইসের ব্রাউজারে সংরক্ষিত থাকে (কোনো সার্ভারে স্বয়ংক্রিয়ভাবে পাঠানো হয় না)। স্লিপ তৈরির পর নিচের WhatsApp, ইমেইল বা ফোন বাটনের মাধ্যমে বেলা হোমিও হলে পাঠিয়ে সময় নিশ্চিত করে নিন। জরুরি স্বাস্থ্যসমস্যায় অপেক্ষা না করে সরাসরি ৯৯৯-এ কল করুন।'
              : 'Important: Appointment requests created here are saved locally on this device only (not sent to any server automatically). After generating your slip, send it directly via WhatsApp, email, or phone for confirmation. For emergencies, call 999 immediately.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Appointment Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="no-print lg:col-span-7 bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-8 space-y-7"
          >
            {/* Step 1: Mode & Visit Type */}
            <div className="space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1E2421] dark:text-white flex items-baseline gap-2.5">
                <span className="text-sm font-semibold text-[#1F7A56] dark:text-[#86CFA7] tabular-nums">
                  01
                </span>
                <span>
                  {lang === 'bn' ? 'পরামর্শের ধরন নির্বাচন' : 'Consultation Type'}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5">
                    {lang === 'bn' ? 'পরামর্শের মাধ্যম' : 'Mode'}
                  </span>
                  <div
                    role="group"
                    aria-label={lang === 'bn' ? 'পরামর্শের মাধ্যম' : 'Consultation Mode'}
                    className="grid grid-cols-2 gap-1 p-1 bg-[#EFF6F2] dark:bg-[#172B22] rounded-md"
                  >
                    <button
                      type="button"
                      aria-pressed={form.mode === 'online'}
                      onClick={() => setForm({ ...form, mode: 'online' })}
                      className={`py-2 px-3 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer ${
                        form.mode === 'online'
                          ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                          : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                      }`}
                    >
                      {lang === 'bn' ? 'অনলাইন পরামর্শ' : 'Online'}
                    </button>
                    <button
                      type="button"
                      aria-pressed={form.mode === 'chamber'}
                      onClick={() => setForm({ ...form, mode: 'chamber' })}
                      className={`py-2 px-3 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer ${
                        form.mode === 'chamber'
                          ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                          : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                      }`}
                    >
                      {lang === 'bn' ? 'চেম্বার সাক্ষাৎ' : 'In-Person'}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5">
                    {lang === 'bn' ? 'রোগীর ধরন (উভয়ই বিনামূল্যে)' : 'Visit Type (Both Free)'}
                  </span>
                  <div
                    role="group"
                    aria-label={lang === 'bn' ? 'রোগীর ধরন' : 'Visit Type'}
                    className="grid grid-cols-2 gap-1 p-1 bg-[#EFF6F2] dark:bg-[#172B22] rounded-md"
                  >
                    <button
                      type="button"
                      aria-pressed={form.visitType === 'first'}
                      onClick={() => setForm({ ...form, visitType: 'first' })}
                      className={`py-2 px-3 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer ${
                        form.visitType === 'first'
                          ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                          : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                      }`}
                    >
                      {lang === 'bn' ? 'নতুন রোগী' : 'First Visit'}
                    </button>
                    <button
                      type="button"
                      aria-pressed={form.visitType === 'followup'}
                      onClick={() => setForm({ ...form, visitType: 'followup' })}
                      className={`py-2 px-3 text-xs sm:text-sm font-medium rounded transition-colors cursor-pointer ${
                        form.visitType === 'followup'
                          ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                          : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                      }`}
                    >
                      {lang === 'bn' ? 'ফলোআপ' : 'Follow-up'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Date & Real Chamber Time Slots */}
            <div className="space-y-4 pt-5 border-t border-[#DCE7E0] dark:border-[#243B30]">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1E2421] dark:text-white flex items-baseline gap-2.5">
                <span className="text-sm font-semibold text-[#1F7A56] dark:text-[#86CFA7] tabular-nums">
                  02
                </span>
                <span>
                  {lang === 'bn' ? 'তারিখ ও পছন্দের সময়' : 'Preferred Date & Time Slot'}
                </span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="appt-date"
                    className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
                  >
                    {lang === 'bn' ? 'তারিখ নির্বাচন করুন *' : 'Select Date *'}
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    min={todayIso}
                    required
                    value={form.date}
                    onChange={(e) => {
                      setForm({ ...form, date: e.target.value });
                      if (errors.date) setErrors({ ...errors, date: undefined });
                    }}
                    aria-invalid={Boolean(errors.date)}
                    className={`${inputBase} tabular-nums ${
                      errors.date
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]'
                    }`}
                  />
                </div>

                {selectedWeekday && (
                  <p className="text-xs sm:text-sm text-[#4D5B53] dark:text-[#A4B9AD] pb-2.5 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#0E4D37] dark:text-[#86CFA7] shrink-0" />
                    <span>
                      {selectedWeekday} ·{' '}
                      {sessionGroups.some((g) => g.id === 'morning')
                        ? lang === 'bn'
                          ? 'সকাল ও বিকেল/সন্ধ্যা সেশন'
                          : 'Morning + Afternoon/Evening'
                        : lang === 'bn'
                          ? 'বিকেল ও সন্ধ্যা সেশন'
                          : 'Afternoon & Evening only'}
                    </span>
                  </p>
                )}
              </div>
              {errors.date && (
                <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                  {errors.date}
                </p>
              )}

              <div className="space-y-4">
                {sessionGroups.map((group) => (
                  <div key={group.id} className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF4F0] flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#0E4D37] dark:text-[#86CFA7]" />
                        <span>{group.title[lang]}</span>
                      </p>
                      <span className="text-xs text-[#4D5B53] dark:text-[#8DA598] tabular-nums">
                        {group.timeRange[lang]}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {group.slots.map((slot) => {
                        const selected = form.slotId === slot.id;
                        const pickedBefore = locallyPickedSlots.has(slot.id);
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setForm({ ...form, slotId: slot.id });
                              if (errors.slotId) setErrors({ ...errors, slotId: undefined });
                            }}
                            className={`px-2 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer tabular-nums ${
                              selected
                                ? 'bg-[#0E4D37] dark:bg-[#247A57] text-white border-[#0E4D37] dark:border-[#247A57]'
                                : pickedBefore
                                  ? 'bg-[#EFF6F2] dark:bg-[#192F25] text-[#0E4D37] dark:text-[#86CFA7] border-[#9EC4AD] dark:border-[#39634F]'
                                  : 'bg-white dark:bg-[#0D1713] text-[#1E2421] dark:text-[#DCE8E0] border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8]'
                            }`}
                          >
                            {slot.label[lang]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              {errors.slotId && (
                <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                  {errors.slotId}
                </p>
              )}
            </div>

            {/* Step 3: Patient Details */}
            <div className="space-y-4 pt-5 border-t border-[#DCE7E0] dark:border-[#243B30]">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1E2421] dark:text-white flex items-baseline gap-2.5">
                <span className="text-sm font-semibold text-[#1F7A56] dark:text-[#86CFA7] tabular-nums">
                  03
                </span>
                <span>{lang === 'bn' ? 'রোগীর প্রাথমিক তথ্য' : 'Patient Details'}</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
                  >
                    {lang === 'bn' ? 'রোগীর পূর্ণ নাম *' : 'Patient Full Name *'}
                  </label>
                  <input
                    id="appt-name"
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
                    <p role="alert" className="mt-1 text-xs text-red-700 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-phone"
                    className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
                  >
                    {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Phone Number *'}
                  </label>
                  <input
                    id="appt-phone"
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
                    <p role="alert" className="mt-1 text-xs text-red-700 dark:text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="appt-age"
                    className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
                  >
                    {lang === 'bn' ? 'বয়স (ঐচ্ছিক)' : 'Age (Optional)'}
                  </label>
                  <input
                    id="appt-age"
                    type="number"
                    min={0}
                    max={120}
                    value={form.age}
                    onChange={(e) => {
                      setForm({ ...form, age: e.target.value });
                      if (errors.age) setErrors({ ...errors, age: undefined });
                    }}
                    placeholder={lang === 'bn' ? 'যেমন: ৩০' : 'e.g. 30'}
                    className={`${inputBase} tabular-nums ${
                      errors.age
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]'
                    }`}
                  />
                  {errors.age && (
                    <p role="alert" className="mt-1 text-xs text-red-700 dark:text-red-400">
                      {errors.age}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-email"
                    className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
                  >
                    {lang === 'bn' ? 'ইমেইল (ঐচ্ছিক)' : 'Email (Optional)'}
                  </label>
                  <input
                    id="appt-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="name@email.com"
                    className={`${inputBase} ${
                      errors.email
                        ? 'border-red-600 dark:border-red-400'
                        : 'border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-700 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-location"
                    className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
                  >
                    {lang === 'bn' ? 'এলাকা / জেলা' : 'District / Area'}
                  </label>
                  <input
                    id="appt-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder={lang === 'bn' ? 'চাঁপাইনবাবগঞ্জ' : 'Chapainawabganj'}
                    className={`${inputBase} border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="appt-note"
                  className="block text-sm font-medium text-[#1E2421] dark:text-[#DCE8E0] mb-1.5"
                >
                  {lang === 'bn' ? 'সংক্ষিপ্ত মন্তব্য (ঐচ্ছিক)' : 'Brief Note (Optional)'}
                </label>
                <textarea
                  id="appt-note"
                  rows={3}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder={
                    lang === 'bn'
                      ? 'সাধারণ কোনো তথ্য বা ওষুধ ডেলিভারি সংক্রান্ত প্রশ্ন লিখুন (গোপন মেডিকেল রিপোর্ট এখানে লিখবেন না)।'
                      : 'Add brief scheduling notes or delivery questions (avoid entering confidential medical history).'
                  }
                  className={`${inputBase} resize-y border-[#C9D8CE] dark:border-[#2C4438] focus:border-[#0E4D37] dark:focus:border-[#6EE0A8]`}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-3 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors cursor-pointer min-h-[44px]"
              >
                {lang === 'bn'
                  ? 'অ্যাপয়েন্টমেন্ট স্লিপ তৈরি করুন'
                  : 'Generate Appointment Slip'}
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="px-4 py-3 text-sm font-medium text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white cursor-pointer min-h-[44px]"
              >
                {lang === 'bn' ? 'রিসেট করুন' : 'Reset'}
              </button>
            </div>
          </form>

          {/* Right Column: Live Slip Preview / Confirmation Handoff */}
          <div id="appointment-slip-panel" className="lg:col-span-5 space-y-6 scroll-mt-24">
            {activeSlip ? (
              <div className="bg-white dark:bg-[#111D18] border border-[#0E4D37]/40 dark:border-[#39634F] rounded-xl p-6 sm:p-7 space-y-5">
                <div className="print-only-header hidden">
                  <p className="text-lg font-semibold text-black">
                    {INSTITUTION_INFO.name.bn} ({INSTITUTION_INFO.name.en})
                  </p>
                  <p className="text-xs text-gray-700">
                    {INSTITUTION_INFO.address.fullLine[lang]} · {INSTITUTION_INFO.phoneDisplayIntl}
                  </p>
                </div>

                <div className="flex items-start justify-between gap-3 border-b border-[#DCE7E0] dark:border-[#243B30] pb-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1F7A56] dark:text-[#86CFA7]">
                      {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট অনুরোধ স্লিপ' : 'Appointment Request Slip'}
                    </p>
                    <p className="mt-1 font-editorial text-xl font-semibold text-[#1E2421] dark:text-white tabular-nums">
                      {activeSlip.refCode}
                    </p>
                  </div>
                  <span
                    className={`no-print text-xs font-semibold ${
                      activeSlip.status === 'sent'
                        ? 'text-[#1F7A56] dark:text-[#6EE0A8]'
                        : 'text-[#607067] dark:text-[#A4B9AD]'
                    }`}
                  >
                    {activeSlip.status === 'sent'
                      ? lang === 'bn'
                        ? 'পাঠানো চিহ্নিত'
                        : 'Marked Sent'
                      : lang === 'bn'
                        ? 'পাঠানোর অপেক্ষায়'
                        : 'Ready to Send'}
                  </span>
                </div>

                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                      {lang === 'bn' ? 'রোগীর নাম' : 'Patient'}
                    </dt>
                    <dd className="font-semibold text-[#1E2421] dark:text-white text-right">
                      {activeSlip.fullName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                      {lang === 'bn' ? 'মোবাইল' : 'Phone'}
                    </dt>
                    <dd className="font-medium text-[#1E2421] dark:text-white tabular-nums">
                      {activeSlip.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                      {lang === 'bn' ? 'তারিখ' : 'Date'}
                    </dt>
                    <dd className="font-semibold text-[#0E4D37] dark:text-[#86CFA7] tabular-nums text-right">
                      {activeSlip.date} ({getWeekdayName(activeSlip.date, lang)})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                      {lang === 'bn' ? 'পছন্দের সময়' : 'Preferred Slot'}
                    </dt>
                    <dd className="font-semibold text-[#0E4D37] dark:text-[#86CFA7] tabular-nums">
                      {activeSlip.slotLabel[lang]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                      {lang === 'bn' ? 'মাধ্যম' : 'Mode'}
                    </dt>
                    <dd className="text-[#1E2421] dark:text-[#EEF4F0]">
                      {activeSlip.mode === 'online'
                        ? lang === 'bn'
                          ? 'অনলাইন পরামর্শ'
                          : 'Online Consultation'
                        : lang === 'bn'
                          ? 'চেম্বার সাক্ষাৎ'
                          : 'In-Person Chamber'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                      {lang === 'bn' ? 'সাক্ষাতের ধরন' : 'Visit Type'}
                    </dt>
                    <dd className="text-[#1E2421] dark:text-[#EEF4F0]">
                      {activeSlip.visitType === 'followup'
                        ? lang === 'bn'
                          ? 'ফলোআপ (বিনামূল্যে)'
                          : 'Follow-up (Free)'
                        : lang === 'bn'
                          ? 'নতুন রোগী (বিনামূল্যে)'
                          : 'First Visit (Free)'}
                    </dd>
                  </div>
                  {activeSlip.note && (
                    <div className="pt-2 border-t border-[#DCE7E0] dark:border-[#243B30]">
                      <dt className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] mb-1">
                        {lang === 'bn' ? 'সংক্ষিপ্ত মন্তব্য' : 'Note'}
                      </dt>
                      <dd className="text-[#35413B] dark:text-[#C8D8CE] leading-relaxed">
                        {activeSlip.note}
                      </dd>
                    </div>
                  )}
                </dl>

                <p className="text-xs text-[#607067] dark:text-[#8DA598] leading-relaxed border-t border-[#DCE7E0] dark:border-[#243B30] pt-3">
                  {lang === 'bn'
                    ? 'এই স্লিপটি এখনো চূড়ান্ত বুকিং নয়। নিশ্চিতকরণের জন্য নিচের যেকোনো মাধ্যমে বেলা হোমিও হলে পাঠান।'
                    : 'Not yet confirmed. Send this request slip via any direct channel below to confirm with Bela Homeo Hall.'}
                </p>

                <div className="no-print space-y-2.5">
                  <a
                    href={buildWhatsAppHref(slipMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleMarkSent(activeSlip.refCode)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1F7A56] hover:bg-[#176143] rounded-md transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? 'WhatsApp-এ অনুরোধ পাঠান'
                        : 'Send Request via WhatsApp'}
                    </span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={buildMailtoHref(slipMessage, lang, INSTITUTION_INFO.officialEmail)}
                      onClick={() => handleMarkSent(activeSlip.refCode)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#1B3529] hover:bg-[#E0EFE6] dark:hover:bg-[#234334] rounded-md transition-colors min-h-[40px]"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>{lang === 'bn' ? 'অফিশিয়াল ইমেইল' : 'Clinic Email'}</span>
                    </a>
                    <a
                      href={buildMailtoHref(slipMessage, lang, DOCTOR_PROFILE.email)}
                      onClick={() => handleMarkSent(activeSlip.refCode)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[40px]"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>{lang === 'bn' ? 'ডাক্তারের ইমেইল' : 'Doctor Email'}</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href={INSTITUTION_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 text-xs font-medium text-[#1E2421] dark:text-[#EEF4F0] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] rounded-md transition-colors min-h-[38px]"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{lang === 'bn' ? 'কল' : 'Call'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopySlip(activeSlip)}
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 text-xs font-medium text-[#1E2421] dark:text-[#EEF4F0] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] rounded-md transition-colors cursor-pointer min-h-[38px]"
                    >
                      {copyStatus === 'copied' ? (
                        <Check className="w-3.5 h-3.5 text-[#1F7A56] dark:text-[#6EE0A8]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copyStatus === 'copied'
                          ? lang === 'bn'
                            ? 'কপি হয়েছে'
                            : 'Copied'
                          : lang === 'bn'
                            ? 'কপি'
                            : 'Copy'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 text-xs font-medium text-[#1E2421] dark:text-[#EEF4F0] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] rounded-md transition-colors cursor-pointer min-h-[38px]"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'প্রিন্ট' : 'Print'}</span>
                    </button>
                  </div>

                  {copyStatus === 'error' && (
                    <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                      {lang === 'bn'
                        ? 'কপি করা যায়নি। প্রিন্ট বাটন ব্যবহার করুন বা ম্যানুয়ালি নোট করুন।'
                        : 'Copy blocked by browser. Please use Print or note the reference code manually.'}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="no-print bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-7 space-y-4">
                <h2 className="font-editorial text-xl font-semibold text-[#1E2421] dark:text-white">
                  {lang === 'bn' ? 'কীভাবে অ্যাপয়েন্টমেন্ট নেবেন?' : 'How It Works'}
                </h2>
                <ol className="space-y-2.5 text-sm text-[#4D5B53] dark:text-[#B5C8BD] list-decimal list-inside leading-relaxed">
                  <li>
                    {lang === 'bn'
                      ? 'অনলাইন অথবা চেম্বার সাক্ষাৎ এবং রোগীর ধরন নির্বাচন করুন।'
                      : 'Choose Online or In-Person consultation and visit type.'}
                  </li>
                  <li>
                    {lang === 'bn'
                      ? 'তারিখ নির্বাচন করুন; সে দিনের বাস্তব চেম্বার সেশনের সময় দেখা যাবে।'
                      : 'Pick a date to see that day’s real visiting session slots.'}
                  </li>
                  <li>
                    {lang === 'bn'
                      ? 'প্রাথমিক তথ্য পূরণ করে রেফারেন্স কোডসহ প্রিন্টযোগ্য স্লিপ তৈরি করুন।'
                      : 'Enter basic contact details to generate a printable request slip.'}
                  </li>
                  <li>
                    {lang === 'bn'
                      ? 'WhatsApp, ইমেইল বা সরাসরি কল করে সময়টি নিশ্চিত করে নিন।'
                      : 'Send the slip via WhatsApp, email, or call to confirm your slot.'}
                  </li>
                </ol>
                <div className="pt-3 border-t border-[#DCE7E0] dark:border-[#243B30] text-xs text-[#4D5B53] dark:text-[#A4B9AD] space-y-1">
                  <p className="font-semibold text-[#0E4D37] dark:text-[#86CFA7]">
                    {DOCTOR_PROFILE.name[lang]} · {DOCTOR_PROFILE.qualifications[0].code}
                  </p>
                  <p className="tabular-nums">
                    {INSTITUTION_INFO.phoneDisplayIntl} · {INSTITUTION_INFO.officialEmail}
                  </p>
                </div>
              </div>
            )}

            {/* Locally Saved Requests on This Device */}
            <div className="no-print bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#1E2421] dark:text-white">
                  {lang === 'bn'
                    ? 'এই ডিভাইসে সংরক্ষিত অনুরোধসমূহ'
                    : 'Saved Requests on This Device'}
                </h2>
                {savedRecords.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-xs text-red-700 dark:text-red-400 hover:underline cursor-pointer"
                  >
                    {lang === 'bn' ? 'সব মুছুন' : 'Clear all'}
                  </button>
                )}
              </div>

              {savedRecords.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#4D5B53] dark:text-[#A4B9AD]">
                  {lang === 'bn'
                    ? 'এখনো কোনো অ্যাপয়েন্টমেন্ট অনুরোধ তৈরি করা হয়নি।'
                    : 'No local appointment requests saved yet.'}
                </p>
              ) : (
                <div className="divide-y divide-[#DCE7E0] dark:divide-[#243B30]">
                  {savedRecords.map((rec) => (
                    <div key={rec.refCode} className="py-3 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => setActiveSlip(rec)}
                            className="text-sm font-semibold text-[#0E4D37] dark:text-[#86CFA7] hover:underline tabular-nums cursor-pointer text-left"
                          >
                            {rec.refCode}
                          </button>
                          <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] tabular-nums">
                            {rec.date} · {rec.slotLabel[lang]} · {rec.fullName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteRecord(rec.refCode)}
                          aria-label={lang === 'bn' ? 'অনুরোধ মুছুন' : 'Delete request'}
                          className="p-1 text-[#607067] dark:text-[#8DA598] hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <button
                          type="button"
                          onClick={() => handleToggleSent(rec.refCode)}
                          className={`font-medium cursor-pointer hover:underline ${
                            rec.status === 'sent'
                              ? 'text-[#1F7A56] dark:text-[#6EE0A8]'
                              : 'text-[#607067] dark:text-[#A4B9AD]'
                          }`}
                        >
                          {rec.status === 'sent'
                            ? lang === 'bn'
                              ? 'পাঠানো হিসেবে চিহ্নিত (পরিবর্তন)'
                              : 'Marked Sent (toggle)'
                            : lang === 'bn'
                              ? 'পাঠানোর অপেক্ষায় (চিহ্নিত করুন)'
                              : 'Pending send (mark sent)'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveSlip(rec)}
                          className="text-[#0E4D37] dark:text-[#86CFA7] font-medium hover:underline cursor-pointer"
                        >
                          {lang === 'bn' ? 'স্লিপ দেখুন' : 'View slip'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
