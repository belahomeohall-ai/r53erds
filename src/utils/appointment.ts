import type {
  AppointmentFormData,
  AppointmentRecord,
  AppointmentSessionGroup,
  AppointmentSlot,
  AppointmentValidationErrors,
  Language,
} from '../types/site';
import { isValidPhoneInput, sanitizePhoneDigits } from './inquiry';

export const APPOINTMENTS_STORAGE_KEY = 'bela-homeo-appointments-local';
export const MAX_LOCAL_APPOINTMENTS = 15;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const MORNING_SLOTS: AppointmentSlot[] = [
  { id: '07:00', value: '07:00 AM', label: { bn: 'সকাল ৭:০০', en: '7:00 AM' } },
  { id: '07:30', value: '07:30 AM', label: { bn: 'সকাল ৭:৩০', en: '7:30 AM' } },
  { id: '08:00', value: '08:00 AM', label: { bn: 'সকাল ৮:০০', en: '8:00 AM' } },
  { id: '08:30', value: '08:30 AM', label: { bn: 'সকাল ৮:৩০', en: '8:30 AM' } },
  { id: '09:00', value: '09:00 AM', label: { bn: 'সকাল ৯:০০', en: '9:00 AM' } },
  { id: '09:30', value: '09:30 AM', label: { bn: 'সকাল ৯:৩০', en: '9:30 AM' } },
  { id: '10:00', value: '10:00 AM', label: { bn: 'সকাল ১০:০০', en: '10:00 AM' } },
  { id: '10:30', value: '10:30 AM', label: { bn: 'সকাল ১০:৩০', en: '10:30 AM' } },
  { id: '11:00', value: '11:00 AM', label: { bn: 'সকাল ১১:০০', en: '11:00 AM' } },
  { id: '11:30', value: '11:30 AM', label: { bn: 'সকাল ১১:৩০', en: '11:30 AM' } },
];

const AFTERNOON_SLOTS: AppointmentSlot[] = [
  { id: '16:00', value: '04:00 PM', label: { bn: 'বিকেল ৪:০০', en: '4:00 PM' } },
  { id: '16:30', value: '04:30 PM', label: { bn: 'বিকেল ৪:৩০', en: '4:30 PM' } },
  { id: '17:00', value: '05:00 PM', label: { bn: 'বিকেল ৫:০০', en: '5:00 PM' } },
  { id: '17:30', value: '05:30 PM', label: { bn: 'বিকেল ৫:৩০', en: '5:30 PM' } },
  { id: '18:00', value: '06:00 PM', label: { bn: 'সন্ধ্যা ৬:০০', en: '6:00 PM' } },
];

const EVENING_SLOTS: AppointmentSlot[] = [
  { id: '18:30', value: '06:30 PM', label: { bn: 'সন্ধ্যা ৬:৩০', en: '6:30 PM' } },
  { id: '19:00', value: '07:00 PM', label: { bn: 'রাত ৭:০০', en: '7:00 PM' } },
  { id: '19:30', value: '07:30 PM', label: { bn: 'রাত ৭:৩০', en: '7:30 PM' } },
  { id: '20:00', value: '08:00 PM', label: { bn: 'রাত ৮:০০', en: '8:00 PM' } },
  { id: '20:30', value: '08:30 PM', label: { bn: 'রাত ৮:৩০', en: '8:30 PM' } },
  { id: '21:00', value: '09:00 PM', label: { bn: 'রাত ৯:০০', en: '9:00 PM' } },
  { id: '21:30', value: '09:30 PM', label: { bn: 'রাত ৯:৩০', en: '9:30 PM' } },
];

const WEEKDAY_NAMES: Record<Language, string[]> = {
  bn: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

export function getTodayIsoLocal(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getWeekdayIndexFromIso(dateIso: string): number | null {
  if (!ISO_DATE_PATTERN.test(dateIso)) return null;
  const [y, m, d] = dateIso.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return null;
  }
  return parsed.getDay();
}

export function getWeekdayName(dateIso: string, lang: Language): string {
  const idx = getWeekdayIndexFromIso(dateIso);
  if (idx === null) return '';
  return WEEKDAY_NAMES[lang][idx];
}

export function isPastIsoDate(dateIso: string, todayIso: string = getTodayIsoLocal()): boolean {
  if (getWeekdayIndexFromIso(dateIso) === null) return true;
  return dateIso < todayIso;
}

/**
 * Returns real Bela Homeo Hall consultation sessions for the given ISO date:
 * - Sunday–Thursday (0–4): Afternoon & Evening (4:00 PM – 10:00 PM)
 * - Friday–Saturday (5–6): Morning (7:00 AM – 12:00 PM) + Afternoon & Evening (4:00 PM – 10:00 PM)
 */
export function getWeekdaySessions(dateIso: string): AppointmentSessionGroup[] {
  const weekday = getWeekdayIndexFromIso(dateIso);
  if (weekday === null) return [];

  const isWeekend = weekday === 5 || weekday === 6;
  const groups: AppointmentSessionGroup[] = [];

  if (isWeekend) {
    groups.push({
      id: 'morning',
      title: { bn: 'সকাল সেশন', en: 'Morning Session' },
      timeRange: { bn: 'সকাল ৭টা – দুপুর ১২টা', en: '7:00 AM – 12:00 PM' },
      slots: MORNING_SLOTS,
    });
  }

  groups.push(
    {
      id: 'afternoon',
      title: { bn: 'বিকেল সেশন', en: 'Afternoon Session' },
      timeRange: { bn: 'বিকেল ৪টা – সন্ধ্যা ৬:৩০টা', en: '4:00 PM – 6:30 PM' },
      slots: AFTERNOON_SLOTS,
    },
    {
      id: 'evening',
      title: { bn: 'সন্ধ্যা ও রাত সেশন', en: 'Evening Session' },
      timeRange: { bn: 'সন্ধ্যা ৬:৩০টা – রাত ১০টা', en: '6:30 PM – 10:00 PM' },
      slots: EVENING_SLOTS,
    },
  );

  return groups;
}

export function findSlotById(dateIso: string, slotId: string): AppointmentSlot | undefined {
  const groups = getWeekdaySessions(dateIso);
  for (const group of groups) {
    const found = group.slots.find((slot) => slot.id === slotId);
    if (found) return found;
  }
  return undefined;
}

export function validateAppointmentForm(
  form: AppointmentFormData,
  lang: Language,
  todayIso: string = getTodayIsoLocal(),
): AppointmentValidationErrors {
  const errors: AppointmentValidationErrors = {};

  if (!form.date.trim() || getWeekdayIndexFromIso(form.date) === null) {
    errors.date =
      lang === 'bn'
        ? 'অনুগ্রহ করে একটি সঠিক তারিখ নির্বাচন করুন।'
        : 'Please select a valid appointment date.';
  } else if (isPastIsoDate(form.date, todayIso)) {
    errors.date =
      lang === 'bn'
        ? 'অতীতের তারিখ নির্বাচন করা যাবে না। আজ বা পরবর্তী তারিখ বেছে নিন।'
        : 'Past dates cannot be selected. Please choose today or a future date.';
  }

  if (!form.slotId.trim() || !findSlotById(form.date, form.slotId)) {
    errors.slotId =
      lang === 'bn'
        ? 'অনুগ্রহ করে চেম্বার সময়সূচি থেকে একটি পছন্দের সময় নির্বাচন করুন।'
        : 'Please choose a preferred time slot from the chamber schedule.';
  }

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName =
      lang === 'bn'
        ? 'অনুগ্রহ করে রোগীর পূর্ণ নাম লিখুন।'
        : 'Please enter the patient’s full name.';
  }

  if (!form.phone.trim()) {
    errors.phone =
      lang === 'bn'
        ? 'যোগাযোগের জন্য মোবাইল নম্বর আবশ্যক।'
        : 'A contact phone number is required.';
  } else if (!isValidPhoneInput(form.phone)) {
    errors.phone =
      lang === 'bn'
        ? 'সঠিক মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।'
        : 'Please enter a valid phone number (e.g., 017XXXXXXXX).';
  }

  if (form.age.trim()) {
    const parsedAge = Number(form.age.trim());
    if (!Number.isInteger(parsedAge) || parsedAge < 0 || parsedAge > 120) {
      errors.age =
        lang === 'bn'
          ? 'সঠিক বয়স লিখুন (০–১২০) অথবা ঘরটি খালি রাখুন।'
          : 'Enter a valid age (0–120) or leave it blank.';
    }
  }

  if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
    errors.email =
      lang === 'bn'
        ? 'সঠিক ইমেইল ঠিকানা লিখুন অথবা ঘরটি খালি রাখুন।'
        : 'Please enter a valid email address or leave it blank.';
  }

  return errors;
}

export function generateAppointmentRef(dateIso: string, suffix?: string): string {
  const compactDate = dateIso.replace(/-/g, '').slice(0, 8);
  const randomPart =
    suffix && /^[A-Z0-9]{4}$/.test(suffix.toUpperCase())
      ? suffix.toUpperCase()
      : Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  return `BHH-${compactDate}-${randomPart}`;
}

export function formatAppointmentSlipText(
  record: AppointmentRecord,
  lang: Language,
): string {
  const modeLabel =
    record.mode === 'online'
      ? lang === 'bn'
        ? 'অনলাইন পরামর্শ'
        : 'Online Consultation'
      : lang === 'bn'
        ? 'চেম্বারে সরাসরি সাক্ষাৎ'
        : 'In-Person Chamber Consultation';

  const visitLabel =
    record.visitType === 'followup'
      ? lang === 'bn'
        ? 'ফলোআপ (বিনামূল্যে পরামর্শ)'
        : 'Follow-up (Free Consultation)'
      : lang === 'bn'
        ? 'নতুন রোগী (প্রথম পরামর্শ বিনামূল্যে)'
        : 'New Patient (Free First Consultation)';

  const weekday = getWeekdayName(record.date, lang);
  const dateDisplay = weekday ? `${record.date} (${weekday})` : record.date;

  const lines =
    lang === 'bn'
      ? [
          'বেলা হোমিও হল — অনলাইন অ্যাপয়েন্টমেন্ট অনুরোধ',
          `রেফারেন্স কোড: ${record.refCode}`,
          `রোগীর নাম: ${record.fullName}`,
          `মোবাইল নম্বর: ${sanitizePhoneDigits(record.phone)}`,
          record.age ? `বয়স: ${record.age}` : '',
          record.email ? `ইমেইল: ${record.email}` : '',
          record.location ? `এলাকা / জেলা: ${record.location}` : '',
          `পরামর্শের মাধ্যম: ${modeLabel}`,
          `সাক্ষাতের ধরন: ${visitLabel}`,
          `পছন্দের তারিখ: ${dateDisplay}`,
          `পছন্দের সময়: ${record.slotLabel.bn}`,
          record.note ? `সংক্ষিপ্ত বিবরণ: ${record.note}` : '',
          'দ্রষ্টব্য: এটি একটি প্রাথমিক অনুরোধ স্লিপ। সরাসরি নিশ্চিতকরণ না হওয়া পর্যন্ত সময়টি চূড়ান্ত নয়।',
        ]
      : [
          'Bela Homeo Hall — Online Appointment Request',
          `Reference Code: ${record.refCode}`,
          `Patient Name: ${record.fullName}`,
          `Phone Number: ${sanitizePhoneDigits(record.phone)}`,
          record.age ? `Age: ${record.age}` : '',
          record.email ? `Email: ${record.email}` : '',
          record.location ? `Location / District: ${record.location}` : '',
          `Consultation Mode: ${modeLabel}`,
          `Visit Type: ${visitLabel}`,
          `Preferred Date: ${dateDisplay}`,
          `Preferred Time: ${record.slotLabel.en}`,
          record.note ? `Short Note: ${record.note}` : '',
          'Note: This is a preliminary request slip. Appointment is confirmed only after direct reply.',
        ];

  return lines.filter(Boolean).join('\n');
}

export function sanitizeAppointmentRecords(raw: unknown): AppointmentRecord[] {
  if (!Array.isArray(raw)) return [];
  const valid: AppointmentRecord[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Partial<AppointmentRecord>;
    if (
      typeof candidate.refCode !== 'string' ||
      typeof candidate.date !== 'string' ||
      typeof candidate.slotId !== 'string' ||
      typeof candidate.fullName !== 'string' ||
      typeof candidate.phone !== 'string' ||
      !candidate.slotLabel ||
      typeof candidate.slotLabel.bn !== 'string' ||
      typeof candidate.slotLabel.en !== 'string'
    ) {
      continue;
    }

    valid.push({
      refCode: candidate.refCode.slice(0, 32),
      createdAtIso: typeof candidate.createdAtIso === 'string' ? candidate.createdAtIso : '',
      mode: candidate.mode === 'online' ? 'online' : 'chamber',
      visitType: candidate.visitType === 'followup' ? 'followup' : 'first',
      date: candidate.date.slice(0, 10),
      slotId: candidate.slotId.slice(0, 10),
      slotLabel: {
        bn: candidate.slotLabel.bn.slice(0, 40),
        en: candidate.slotLabel.en.slice(0, 40),
      },
      fullName: candidate.fullName.slice(0, 100),
      phone: candidate.phone.slice(0, 30),
      age: typeof candidate.age === 'string' ? candidate.age.slice(0, 6) : '',
      email: typeof candidate.email === 'string' ? candidate.email.slice(0, 120) : '',
      location: typeof candidate.location === 'string' ? candidate.location.slice(0, 120) : '',
      note: typeof candidate.note === 'string' ? candidate.note.slice(0, 600) : '',
      status: candidate.status === 'sent' ? 'sent' : 'ready',
    });
    if (valid.length >= MAX_LOCAL_APPOINTMENTS) break;
  }
  return valid;
}
