import {
  DEMO_ANNOUNCEMENTS,
  HEALTH_ARTICLES,
  HEALTH_AWARENESS_DAYS,
  PATIENT_RESOURCES,
} from '../data/expansionContent';
import { FAQ_ITEMS, SERVICES_LIST } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

export type SearchResultGroup =
  | 'pages'
  | 'services'
  | 'articles'
  | 'resources'
  | 'announcements'
  | 'faqs'
  | 'calendar';

export interface SearchResultItem {
  id: string;
  group: SearchResultGroup;
  title: string;
  snippet: string;
  route: PageRoute;
  articleSlug?: string;
}

const STATIC_PAGES: Array<{
  route: PageRoute;
  title: { bn: string; en: string };
  snippet: { bn: string; en: string };
  keywords: string;
}> = [
  {
    route: 'home',
    title: { bn: 'মূল পাতা', en: 'Home' },
    snippet: {
      bn: 'বেলা হোমিও হলের প্রধান পাতা, পরিচিতি, সেবা ও সময়সূচি।',
      en: 'Overview, services, policy, schedule, and address of Bela Homeo Hall.',
    },
    keywords: 'home bela homeo hall বেলা হোমিও হল চকবহরম chakbohorom',
  },
  {
    route: 'about',
    title: { bn: 'আমাদের সম্পর্কে', en: 'About Us' },
    snippet: {
      bn: '২০২৫ সালে প্রতিষ্ঠিত প্রতিষ্ঠানের পরিচয় ও লক্ষ্য।',
      en: 'Institutional introduction, established 2025, philosophy and objectives.',
    },
    keywords: 'about প্রতিষ্ঠিত 2025 পরিচিতি লক্ষ্য mission philosophy',
  },
  {
    route: 'doctor',
    title: { bn: 'আমাদের চিকিৎসক — ডা. তওসীফ ইয়াসির', en: 'Our Doctor — Dr. Tousif Yasir' },
    snippet: {
      bn: 'D.H.M.S., B.S.S. (Honours), M.S.S. (Economics) যোগ্যতা ও যোগাযোগ।',
      en: 'Qualifications, profile, and contact details of Dr. Tousif Yasir.',
    },
    keywords: 'doctor tousif yasir dhms তওসীফ ইয়াসির চিকিৎসক economics',
  },
  {
    route: 'policy',
    title: { bn: 'আমাদের পরামর্শ ও সেবার নীতিমালা', en: 'Consultation & Service Policy' },
    snippet: {
      bn: 'প্রথম ও ফলোআপ পরামর্শ বিনামূল্যে, ওষুধের মূল্য প্রযোজ্য।',
      en: 'Free first and follow-up consultation, medicine charges applicable.',
    },
    keywords: 'fee policy free বিনামূল্যে ফলোআপ ছাড় discount',
  },
  {
    route: 'hours',
    title: { bn: 'চেম্বার সময়সূচি', en: 'Visiting Hours' },
    snippet: {
      bn: 'রবি–বৃহস্পতি ৪–১০টা; শুক্র–শনি ৭–১২টা ও ৪–১০টা।',
      en: 'Weekly chamber consultation timetable.',
    },
    keywords: 'hours time schedule সময়সূচি শুক্রবার শনিবার রবিবার',
  },
  {
    route: 'appointment',
    title: { bn: 'অনলাইন অ্যাপয়েন্টমেন্ট', en: 'Online Appointment' },
    snippet: {
      bn: 'পছন্দের তারিখ ও সময় স্লট নির্বাচন করে অ্যাপয়েন্টমেন্ট অনুরোধ ও স্লিপ তৈরি করুন।',
      en: 'Pick a preferred date and visiting session slot to prepare your appointment slip.',
    },
    keywords: 'appointment booking slot online chamber অ্যাপয়েন্টমেন্ট বুকিং সিরিয়াল সময় স্লট',
  },
  {
    route: 'contact',
    title: { bn: 'যোগাযোগ ও ঠিকানা', en: 'Contact & Location' },
    snippet: {
      bn: 'ফোন, ইমেইল, WhatsApp, Facebook ও অ্যাপয়েন্টমেন্ট অনুরোধ ফর্ম।',
      en: 'Phone, email, WhatsApp, Facebook, full address, and inquiry form.',
    },
    keywords: 'contact address phone email whatsapp facebook appointment যোগাযোগ ঠিকানা',
  },
  {
    route: 'education',
    title: { bn: 'স্বাস্থ্য শিক্ষা কেন্দ্র', en: 'Health Education Center' },
    snippet: {
      bn: 'মৌসুমি, শীতকালীন, পুষ্টি ও জনস্বাস্থ্য সচেতনতা বিষয়ক লেখা।',
      en: 'Educational articles on seasonal health, winter care, lifestyle, and nutrition.',
    },
    keywords: 'health education articles blog স্বাস্থ্য শিক্ষা লেখা প্রবন্ধ',
  },
  {
    route: 'resources',
    title: { bn: 'রোগী সহায়িকা কেন্দ্র', en: 'Patient Resources Center' },
    snippet: {
      bn: 'প্রথম সাক্ষাৎ, রিপোর্ট, ফলোআপ ও ওষুধ নিরাপত্তার প্রিন্টযোগ্য চেকলিস্ট।',
      en: 'Visit guides, preparation checklists, and medicine safety tips.',
    },
    keywords: 'resources guide checklist সহায়িকা চেকলিস্ট প্রস্তুতি রিপোর্ট',
  },
  {
    route: 'news',
    title: { bn: 'সংবাদ ও ঘোষণা', en: 'News & Updates' },
    snippet: {
      bn: 'নোটিশ, সময়সূচি আপডেট ও নমুনা ঘোষণা।',
      en: 'Institutional announcements and sample updates.',
    },
    keywords: 'news notice board announcement সংবাদ নোটিশ ঘোষণা',
  },
  {
    route: 'calendar',
    title: { bn: 'স্বাস্থ্য সচেতনতা ক্যালেন্ডার', en: 'Health Awareness Calendar' },
    snippet: {
      bn: 'আন্তর্জাতিক স্বাস্থ্য সচেতনতা দিবসের মাসিক ক্যালেন্ডার।',
      en: 'Monthly calendar of verified international health observances.',
    },
    keywords: 'calendar awareness day ক্যালেন্ডার দিবস who',
  },
  {
    route: 'feedback',
    title: { bn: 'ওয়েবসাইট মতামত', en: 'Website Feedback' },
    snippet: {
      bn: 'উন্নয়নের পরামর্শ বা কারিগরি সমস্যা জানান।',
      en: 'Share suggestions, feedback, or report website issues.',
    },
    keywords: 'feedback suggestion bug মতামত পরামর্শ সমস্যা',
  },
  {
    route: 'emergency',
    title: { bn: 'জরুরি তথ্য কেন্দ্র (৯৯৯)', en: 'Emergency Information Center (999)' },
    snippet: {
      bn: 'জরুরি লক্ষণ ও জাতীয় জরুরি সেবা ৯৯৯ সম্পর্কিত তথ্য।',
      en: 'Urgent warning signs and Bangladesh emergency hotline 999.',
    },
    keywords: 'emergency 999 urgent জরুরি ৯৯৯ হাসপাতাল',
  },
];

export const SEARCH_GROUP_LABELS: Record<SearchResultGroup, { bn: string; en: string }> = {
  pages: { bn: 'পাতা', en: 'Pages' },
  services: { bn: 'সেবাসমূহ', en: 'Services' },
  articles: { bn: 'স্বাস্থ্য শিক্ষা লেখা', en: 'Health Articles' },
  resources: { bn: 'রোগী সহায়িকা', en: 'Patient Resources' },
  announcements: { bn: 'সংবাদ ও নোটিশ', en: 'Announcements' },
  faqs: { bn: 'সাধারণ জিজ্ঞাসা', en: 'FAQs' },
  calendar: { bn: 'স্বাস্থ্য দিবস', en: 'Health Calendar' },
};

export function performGlobalSearch(
  rawQuery: string,
  lang: Language,
): SearchResultItem[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const results: SearchResultItem[] = [];

  for (const page of STATIC_PAGES) {
    const haystack = `${page.title.bn} ${page.title.en} ${page.snippet.bn} ${page.snippet.en} ${page.keywords}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `page-${page.route}`,
        group: 'pages',
        title: page.title[lang],
        snippet: page.snippet[lang],
        route: page.route,
      });
    }
  }

  for (const service of SERVICES_LIST) {
    const haystack = `${service.title.bn} ${service.title.en} ${service.summary.bn} ${service.summary.en}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `service-${service.id}`,
        group: 'services',
        title: service.title[lang],
        snippet: service.summary[lang],
        route: 'services',
      });
    }
  }

  for (const article of HEALTH_ARTICLES) {
    const sectionText = article.sections
      .map((s) => `${s.heading.bn} ${s.heading.en} ${s.body.bn} ${s.body.en}`)
      .join(' ');
    const haystack = `${article.title.bn} ${article.title.en} ${article.summary.bn} ${article.summary.en} ${article.category} ${sectionText}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `article-${article.slug}`,
        group: 'articles',
        title: article.title[lang],
        snippet: article.summary[lang],
        route: 'education',
        articleSlug: article.slug,
      });
    }
  }

  for (const guide of PATIENT_RESOURCES) {
    const haystack = `${guide.title.bn} ${guide.title.en} ${guide.summary.bn} ${guide.summary.en} ${guide.instructions.bn.join(' ')} ${guide.instructions.en.join(' ')}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `resource-${guide.id}`,
        group: 'resources',
        title: guide.title[lang],
        snippet: guide.summary[lang],
        route: 'resources',
      });
    }
  }

  for (const notice of DEMO_ANNOUNCEMENTS) {
    const haystack = `${notice.title.bn} ${notice.title.en} ${notice.summary.bn} ${notice.summary.en}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `notice-${notice.id}`,
        group: 'announcements',
        title: notice.title[lang],
        snippet: notice.summary[lang],
        route: 'news',
      });
    }
  }

  for (const faq of FAQ_ITEMS) {
    const haystack = `${faq.question.bn} ${faq.question.en} ${faq.answer.bn} ${faq.answer.en}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `faq-${faq.id}`,
        group: 'faqs',
        title: faq.question[lang],
        snippet: faq.answer[lang],
        route: 'faq',
      });
    }
  }

  for (const day of HEALTH_AWARENESS_DAYS) {
    const haystack = `${day.title.bn} ${day.title.en} ${day.description.bn} ${day.description.en} ${day.organization}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        id: `cal-${day.id}`,
        group: 'calendar',
        title: day.title[lang],
        snippet: day.description[lang],
        route: 'calendar',
      });
    }
  }

  return results;
}

export function splitHighlightParts(
  text: string,
  query: string,
): Array<{ text: string; match: boolean }> {
  const trimmed = query.trim();
  if (!trimmed) return [{ text, match: false }];

  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const parts: Array<{ text: string; match: boolean }> = [];
  let cursor = 0;

  while (cursor < text.length) {
    const idx = lowerText.indexOf(lowerQuery, cursor);
    if (idx === -1) {
      parts.push({ text: text.slice(cursor), match: false });
      break;
    }
    if (idx > cursor) {
      parts.push({ text: text.slice(cursor, idx), match: false });
    }
    parts.push({ text: text.slice(idx, idx + trimmed.length), match: true });
    cursor = idx + trimmed.length;
  }

  return parts;
}
