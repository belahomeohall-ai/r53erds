import { HEALTH_ARTICLES } from '../data/expansionContent';
import type { Language, PageRoute } from '../types/site';

const VALID_ROUTES: ReadonlySet<PageRoute> = new Set<PageRoute>([
  'home',
  'about',
  'doctor',
  'services',
  'policy',
  'hours',
  'contact',
  'faq',
  'education',
  'resources',
  'news',
  'calendar',
  'feedback',
  'emergency',
  'appointment',
]);

export interface ParsedRoute {
  route: PageRoute;
  articleSlug?: string;
}

export function parseRouteDetails(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (cleaned === '' || cleaned.toLowerCase() === 'home') {
    return { route: 'home' };
  }

  const parts = cleaned.split('/').filter(Boolean);
  const head = parts[0].toLowerCase();

  if (head === 'education' && parts[1]) {
    const slug = parts[1].trim();
    const exists = HEALTH_ARTICLES.some((a) => a.slug === slug);
    return exists ? { route: 'education', articleSlug: slug } : { route: 'not-found' };
  }

  if (parts.length === 1 && VALID_ROUTES.has(head as PageRoute)) {
    return { route: head as PageRoute };
  }

  return { route: 'not-found' };
}

export function parseRouteFromHash(hash: string): PageRoute {
  return parseRouteDetails(hash).route;
}

export function buildHashForRoute(route: PageRoute, articleSlug?: string): string {
  if (route === 'home') return '#/';
  if (route === 'education' && articleSlug) return `#/education/${articleSlug}`;
  if (route === 'not-found') return '#/';
  return `#/${route}`;
}

export function getPageMeta(
  route: PageRoute,
  lang: Language,
  articleSlug?: string,
): { title: string; description: string } {
  if (route === 'education' && articleSlug) {
    const article = HEALTH_ARTICLES.find((a) => a.slug === articleSlug);
    if (article) {
      return {
        title: `${article.title[lang]} — ${lang === 'bn' ? 'বেলা হোমিও হল' : 'Bela Homeo Hall'}`,
        description: article.summary[lang],
      };
    }
  }

  const titles: Record<PageRoute, Record<Language, string>> = {
    home: {
      bn: 'বেলা হোমিও হল | Bela Homeo Hall — চাঁপাইনবাবগঞ্জ',
      en: 'Bela Homeo Hall | Homeopathic Healthcare — Chapainawabganj',
    },
    about: {
      bn: 'আমাদের সম্পর্কে — বেলা হোমিও হল',
      en: 'About Us — Bela Homeo Hall',
    },
    doctor: {
      bn: 'ডা. তওসীফ ইয়াসির — বেলা হোমিও হল',
      en: 'Dr. Tousif Yasir — Bela Homeo Hall',
    },
    services: {
      bn: 'সেবাসমূহ — বেলা হোমিও হল',
      en: 'Our Services — Bela Homeo Hall',
    },
    policy: {
      bn: 'আমাদের পরামর্শ ও সেবার নীতিমালা — বেলা হোমিও হল',
      en: 'Consultation & Service Policy — Bela Homeo Hall',
    },
    hours: {
      bn: 'চেম্বার সময়সূচি — বেলা হোমিও হল',
      en: 'Visiting Hours — Bela Homeo Hall',
    },
    contact: {
      bn: 'যোগাযোগ ও ঠিকানা — বেলা হোমিও হল',
      en: 'Contact & Location — Bela Homeo Hall',
    },
    faq: {
      bn: 'সাধারণ জিজ্ঞাসা — বেলা হোমিও হল',
      en: 'FAQ — Bela Homeo Hall',
    },
    education: {
      bn: 'স্বাস্থ্য শিক্ষা কেন্দ্র — বেলা হোমিও হল',
      en: 'Health Education Center — Bela Homeo Hall',
    },
    resources: {
      bn: 'রোগী সহায়িকা কেন্দ্র — বেলা হোমিও হল',
      en: 'Patient Resources Center — Bela Homeo Hall',
    },
    news: {
      bn: 'সংবাদ ও ঘোষণা — বেলা হোমিও হল',
      en: 'News & Updates — Bela Homeo Hall',
    },
    calendar: {
      bn: 'স্বাস্থ্য সচেতনতা ক্যালেন্ডার — বেলা হোমিও হল',
      en: 'Health Awareness Calendar — Bela Homeo Hall',
    },
    feedback: {
      bn: 'ওয়েবসাইট মতামত — বেলা হোমিও হল',
      en: 'Website Feedback — Bela Homeo Hall',
    },
    emergency: {
      bn: 'জরুরি তথ্য কেন্দ্র (৯৯৯) — বেলা হোমিও হল',
      en: 'Emergency Information Center (999) — Bela Homeo Hall',
    },
    appointment: {
      bn: 'অনলাইন অ্যাপয়েন্টমেন্ট — বেলা হোমিও হল',
      en: 'Online Appointment — Bela Homeo Hall',
    },
    'not-found': {
      bn: 'পাতাটি পাওয়া যায়নি — বেলা হোমিও হল',
      en: 'Page Not Found — Bela Homeo Hall',
    },
  };

  const descriptions: Record<PageRoute, Record<Language, string>> = {
    home: {
      bn: 'চকবহরম, রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জে অবস্থিত হোমিওপ্যাথিক স্বাস্থ্যসেবা ও পরামর্শকেন্দ্র। প্রথম ও ফলোআপ পরামর্শ বিনামূল্যে।',
      en: 'Homeopathic healthcare and consultation centre established in 2025 at Chakbohorom, Ramchandrapur Hat, Chapainawabganj, Bangladesh.',
    },
    about: {
      bn: '২০২৫ সালে প্রতিষ্ঠিত বেলা হোমিও হলের পরিচয়, লক্ষ্য ও রোগীকেন্দ্রিক সেবার দর্শন জানুন।',
      en: 'Learn about Bela Homeo Hall, established in 2025 in Chapainawabganj, and its patient-focused approach.',
    },
    doctor: {
      bn: 'ডা. তওসীফ ইয়াসির (D.H.M.S., B.S.S. Honours, M.S.S. Economics) এর শিক্ষাগত যোগ্যতা, পরিচিতি ও যোগাযোগ।',
      en: 'Academic qualifications, introduction, and contact details for Dr. Tousif Yasir at Bela Homeo Hall.',
    },
    services: {
      bn: 'হোমিওপ্যাথিক পরামর্শ, ইতিহাস পর্যালোচনা, অনলাইন পরামর্শ, ওষুধ সরবরাহ ও সারাদেশে ডেলিভারি।',
      en: 'Explore chamber consultations, history review, online support, medicine supply, and nationwide delivery.',
    },
    policy: {
      bn: 'প্রথম ও ফলোআপ পরামর্শ বিনামূল্যে, ওষুধের মূল্য প্রযোজ্য এবং অসচ্ছল রোগীদের জন্য বিশেষ সুবিধা।',
      en: 'First and follow-up consultations are free. Medicine charges apply, with special facilities for disadvantaged patients.',
    },
    hours: {
      bn: 'রবি–বৃহস্পতি বিকেল ৪টা–রাত ১০টা; শুক্র–শনি সকাল ৭টা–দুপুর ১২টা ও বিকেল ৪টা–রাত ১০টা।',
      en: 'Sunday–Thursday: 4:00 PM – 10:00 PM; Friday–Saturday: 7:00 AM – 12:00 PM and 4:00 PM – 10:00 PM.',
    },
    contact: {
      bn: 'ফোন, ইমেইল, WhatsApp, Facebook এবং চকবহরম, রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জের পূর্ণ ঠিকানা।',
      en: 'Contact Bela Homeo Hall by phone, email, WhatsApp, or Facebook, or view the Chakbohorom chamber address.',
    },
    faq: {
      bn: 'বেলা হোমিও হলের ফি নীতিমালা, অনলাইন যোগাযোগ, ওষুধ ডেলিভারি ও সময়সূচি সংক্রান্ত সাধারণ প্রশ্ন।',
      en: 'Answers to common questions about consultation fees, online contact, delivery, location, and hours.',
    },
    education: {
      bn: 'মৌসুমি ও শীতকালীন স্বাস্থ্য, পুষ্টি, সুস্থ জীবনযাপন ও জনস্বাস্থ্য সচেতনতা বিষয়ক সাধারণ শিক্ষামূলক লেখা।',
      en: 'General educational articles covering seasonal care, winter awareness, lifestyle, nutrition, and public health.',
    },
    resources: {
      bn: 'প্রথম সাক্ষাৎ, প্রেসক্রিপশন, মেডিকেল রিপোর্ট, ফলোআপ, অনলাইন পরামর্শ ও ওষুধ নিরাপত্তা চেকলিস্ট।',
      en: 'Printable and copyable patient visit guides, report folders, online consultation, and medicine safety checklists.',
    },
    news: {
      bn: 'বেলা হোমিও হলের প্রাতিষ্ঠানিক ঘোষণা, সময়সূচি ও প্রচারণার প্রদর্শনী তালিকা (ডেমো তথ্য চিহ্নিত)।',
      en: 'Institutional announcements and schedule notice structure (demonstration entries clearly labeled).',
    },
    calendar: {
      bn: 'বিশ্ব স্বাস্থ্য সংস্থা (WHO), জাতিসংঘ ও আন্তর্জাতিকভাবে স্বীকৃত স্বাস্থ্য সচেতনতা দিবসের মাসিক ক্যালেন্ডার।',
      en: 'Interactive monthly calendar of verified international health awareness observances.',
    },
    feedback: {
      bn: 'ওয়েবসাইটের মানোন্নয়ন, পরামর্শ বা কারিগরি সমস্যা জানানোর জন্য সহজ মতামত ফর্ম।',
      en: 'Share website feedback, improvement suggestions, or report technical issues directly.',
    },
    emergency: {
      bn: 'জরুরি স্বাস্থ্যলক্ষণ, কেন অপেক্ষা করা যাবে না এবং বাংলাদেশের জাতীয় জরুরি সেবা ৯৯৯ সম্পর্কিত তথ্য।',
      en: 'Urgent warning signs, why emergencies cannot wait for an appointment, and Bangladesh 999 guidance.',
    },
    appointment: {
      bn: 'তারিখ ও চেম্বার সেশনের সময় নির্বাচন করে বিনামূল্যে প্রথম বা ফলোআপ পরামর্শের জন্য অনলাইন অ্যাপয়েন্টমেন্ট অনুরোধ স্লিপ তৈরি করুন।',
      en: 'Choose a preferred date and chamber time slot to prepare a printable online or in-person appointment request slip.',
    },
    'not-found': {
      bn: 'অনুরোধকৃত পাতাটি পাওয়া যায়নি। অনুগ্রহ করে মূল পাতায় ফিরে যান।',
      en: 'The requested page could not be found. Please return to the home page.',
    },
  };

  return {
    title: titles[route][lang],
    description: descriptions[route][lang],
  };
}
