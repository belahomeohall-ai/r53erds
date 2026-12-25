export type Language = 'bn' | 'en';

export type ThemeMode = 'light' | 'dark' | 'system';

export type PageRoute =
  | 'home'
  | 'about'
  | 'doctor'
  | 'services'
  | 'policy'
  | 'hours'
  | 'contact'
  | 'faq'
  | 'education'
  | 'resources'
  | 'news'
  | 'calendar'
  | 'feedback'
  | 'emergency'
  | 'appointment'
  | 'not-found';

export type ServiceCategory = 'all' | 'chamber' | 'remote' | 'support';

export type ConsultationMode = 'chamber' | 'online';

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  iconName:
    | 'stethoscope'
    | 'fileSearch'
    | 'clipboardList'
    | 'calendarCheck'
    | 'video'
    | 'flaskConical'
    | 'truck'
    | 'heartHandshake';
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface InquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  mode: ConsultationMode;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
  message?: string;
}

export type ArticleCategory =
  | 'seasonal'
  | 'winter'
  | 'lifestyle'
  | 'nutrition'
  | 'preventive'
  | 'general'
  | 'public-health';

export interface HealthArticle {
  slug: string;
  category: ArticleCategory;
  publishedDate: string; // ISO YYYY-MM-DD
  readMinutes: number;
  title: LocalizedText;
  summary: LocalizedText;
  sections: Array<{
    heading: LocalizedText;
    body: LocalizedText;
    bullets?: {
      bn: string[];
      en: string[];
    };
  }>;
  relatedSlugs: string[];
  disclaimerNote: LocalizedText;
}

export interface PatientResourceGuide {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  instructions: {
    bn: string[];
    en: string[];
  };
  checklist: Array<{
    id: string;
    label: LocalizedText;
  }>;
}

export type AnnouncementCategory =
  | 'notice'
  | 'schedule'
  | 'holiday'
  | 'campaign'
  | 'news';

export interface AnnouncementItem {
  id: string;
  category: AnnouncementCategory;
  date: string; // ISO YYYY-MM-DD
  isDemo: boolean;
  important?: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
}

export interface HealthAwarenessDay {
  id: string;
  month: number; // 1-12
  day: number; // 1-31
  endDay?: number;
  organization: string;
  title: LocalizedText;
  description: LocalizedText;
  relatedArticleSlug?: string;
}

export type FeedbackCategory = 'general' | 'suggestion' | 'bug' | 'question';

export interface FeedbackFormData {
  category: FeedbackCategory;
  name: string;
  contact: string;
  message: string;
}

export interface FeedbackValidationErrors {
  message?: string;
}

export interface AccessibilityPreferences {
  themeMode: ThemeMode;
  fontScale: number; // 87.5 to 125
  highContrast: boolean;
  reduceMotion: boolean;
  easyReading: boolean;
}

export type PatientVisitType = 'first' | 'followup';

export interface AppointmentSlot {
  id: string;
  label: LocalizedText;
  value: string;
}

export interface AppointmentSessionGroup {
  id: 'morning' | 'afternoon' | 'evening';
  title: LocalizedText;
  timeRange: LocalizedText;
  slots: AppointmentSlot[];
}

export interface AppointmentFormData {
  mode: ConsultationMode;
  visitType: PatientVisitType;
  date: string; // YYYY-MM-DD
  slotId: string;
  fullName: string;
  phone: string;
  age: string;
  email: string;
  location: string;
  note: string;
}

export interface AppointmentValidationErrors {
  date?: string;
  slotId?: string;
  fullName?: string;
  phone?: string;
  age?: string;
  email?: string;
}

export type AppointmentLocalStatus = 'ready' | 'sent';

export interface AppointmentRecord {
  refCode: string;
  createdAtIso: string;
  mode: ConsultationMode;
  visitType: PatientVisitType;
  date: string;
  slotId: string;
  slotLabel: LocalizedText;
  fullName: string;
  phone: string;
  age: string;
  email: string;
  location: string;
  note: string;
  status: AppointmentLocalStatus;
}
