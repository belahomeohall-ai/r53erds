import { FEEDBACK_CATEGORIES } from '../data/expansionContent';
import type {
  FeedbackFormData,
  FeedbackValidationErrors,
  Language,
} from '../types/site';

export function validateFeedbackForm(
  form: FeedbackFormData,
  lang: Language,
): FeedbackValidationErrors {
  const errors: FeedbackValidationErrors = {};
  if (!form.message.trim() || form.message.trim().length < 5) {
    errors.message =
      lang === 'bn'
        ? 'অনুগ্রহ করে অন্তত ৫ অক্ষরের একটি মতামত বা পরামর্শ লিখুন।'
        : 'Please enter feedback of at least 5 characters.';
  }
  return errors;
}

export function formatFeedbackMessage(form: FeedbackFormData, lang: Language): string {
  const cat = FEEDBACK_CATEGORIES.find((c) => c.id === form.category);
  const categoryLabel = cat ? cat.label[lang] : form.category;

  const lines =
    lang === 'bn'
      ? [
          'বেলা হোমিও হল — ওয়েবসাইট মতামত',
          `ধরন: ${categoryLabel}`,
          form.name.trim() ? `নাম (ঐচ্ছিক): ${form.name.trim()}` : '',
          form.contact.trim() ? `যোগাযোগ (ঐচ্ছিক): ${form.contact.trim()}` : '',
          `বার্তা: ${form.message.trim()}`,
        ]
      : [
          'Bela Homeo Hall — Website Feedback',
          `Category: ${categoryLabel}`,
          form.name.trim() ? `Name (optional): ${form.name.trim()}` : '',
          form.contact.trim() ? `Contact (optional): ${form.contact.trim()}` : '',
          `Message: ${form.message.trim()}`,
        ];

  return lines.filter(Boolean).join('\n');
}
