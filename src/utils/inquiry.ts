import { INSTITUTION_INFO } from '../data/siteContent';
import type {
  InquiryFormData,
  InquiryValidationErrors,
  Language,
} from '../types/site';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/[^\d+]/g, '').trim();
}

export function isValidPhoneInput(rawPhone: string): boolean {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

export function validateInquiryForm(
  form: InquiryFormData,
  lang: Language,
): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName =
      lang === 'bn'
        ? 'অনুগ্রহ করে রোগীর বা আপনার পূর্ণ নাম লিখুন।'
        : 'Please enter your full name.';
  }

  if (!form.phone.trim()) {
    errors.phone =
      lang === 'bn'
        ? 'যোগাযোগের জন্য মোবাইল নম্বর আবশ্যক।'
        : 'A contact phone number is required.';
  } else if (!isValidPhoneInput(form.phone)) {
    errors.phone =
      lang === 'bn'
        ? 'অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।'
        : 'Please enter a valid phone number (e.g., 017XXXXXXXX).';
  }

  if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
    errors.email =
      lang === 'bn'
        ? 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন অথবা ঘরটি খালি রাখুন।'
        : 'Please enter a valid email address or leave this field blank.';
  }

  if (!form.preferredDate.trim() && (!form.message.trim() || form.message.trim().length < 5)) {
    errors.message =
      lang === 'bn'
        ? 'অনুগ্রহ করে সম্ভাব্য তারিখ নির্বাচন করুন অথবা সংক্ষেপে পরামর্শের বিষয়টি লিখুন।'
        : 'Please select a preferred date or briefly describe your inquiry.';
  }

  return errors;
}

export function formatInquiryMessage(form: InquiryFormData, lang: Language): string {
  const modeLabel =
    form.mode === 'online'
      ? lang === 'bn'
        ? 'অনলাইন পরামর্শ'
        : 'Online Consultation'
      : lang === 'bn'
        ? 'চেম্বারে সরাসরি পরামর্শ'
        : 'In-person Chamber Consultation';

  const lines =
    lang === 'bn'
      ? [
          'বেলা হোমিও হল — অ্যাপয়েন্টমেন্ট / পরামর্শের অনুরোধ',
          `নাম: ${form.fullName.trim()}`,
          `মোবাইল: ${sanitizePhoneDigits(form.phone)}`,
          form.email.trim() ? `ইমেইল: ${form.email.trim()}` : '',
          form.location.trim() ? `এলাকা / জেলা: ${form.location.trim()}` : '',
          `পরামর্শের ধরন: ${modeLabel}`,
          form.preferredDate.trim() ? `পছন্দের তারিখ: ${form.preferredDate.trim()}` : '',
          form.preferredTime.trim() ? `পছন্দের সময়: ${form.preferredTime.trim()}` : '',
          form.message.trim() ? `সংক্ষিপ্ত বার্তা: ${form.message.trim()}` : '',
          'দ্রষ্টব্য: এটি একটি অনুসন্ধান অনুরোধ মাত্র; সময় নিশ্চিত না হওয়া পর্যন্ত অ্যাপয়েন্টমেন্ট চূড়ান্ত নয়।',
        ]
      : [
          'Bela Homeo Hall — Consultation / Appointment Request',
          `Name: ${form.fullName.trim()}`,
          `Phone: ${sanitizePhoneDigits(form.phone)}`,
          form.email.trim() ? `Email: ${form.email.trim()}` : '',
          form.location.trim() ? `Location / District: ${form.location.trim()}` : '',
          `Consultation Mode: ${modeLabel}`,
          form.preferredDate.trim() ? `Preferred Date: ${form.preferredDate.trim()}` : '',
          form.preferredTime.trim() ? `Preferred Time: ${form.preferredTime.trim()}` : '',
          form.message.trim() ? `Message: ${form.message.trim()}` : '',
          'Note: This request does not guarantee an appointment until confirmed directly.',
        ];

  return lines.filter(Boolean).join('\n');
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${INSTITUTION_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(
  message: string,
  lang: Language,
  recipient: string = INSTITUTION_INFO.officialEmail,
): string {
  const subject =
    lang === 'bn'
      ? 'পরামর্শের অনুরোধ — বেলা হোমিও হল'
      : 'Consultation Request — Bela Homeo Hall';
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
