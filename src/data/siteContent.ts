import type { FaqItem, LocalizedText, PageRoute, ServiceItem } from '../types/site';

export const MEDIA_ASSETS = {
  heroClinic: '/src/assets/images/hero_clinic_sanctuary_1798199377181.jpg',
  apothecaryBottles: '/src/assets/images/service_apothecary_bottles_1798199377267.jpg',
  consultationDesk: '/src/assets/images/service_consultation_desk_1798199379375.jpg',
  botanicalStillLife: '/src/assets/images/about_botanical_stilllife_1798199377065.jpg',
} as const;

export const INSTITUTION_INFO = {
  name: {
    bn: 'বেলা হোমিও হল',
    en: 'Bela Homeo Hall',
  } satisfies LocalizedText,
  tagline: {
    bn: 'আন্তরিক পরামর্শ, সুসংগঠিত সেবা',
    en: 'Sincere Consultation, Organized Care',
  } satisfies LocalizedText,
  type: {
    bn: 'হোমিওপ্যাথিক স্বাস্থ্যসেবা ও পরামর্শকেন্দ্র',
    en: 'Homeopathic Healthcare and Consultation Centre',
  } satisfies LocalizedText,
  established: {
    bn: '২০২৫',
    en: '2025',
  } satisfies LocalizedText,
  phoneDisplayLocal: '01762925095',
  phoneDisplayIntl: '+8801762925095',
  phoneHref: 'tel:+8801762925095',
  whatsappNumber: '8801762925095',
  officialEmail: 'belahomeohall@gmail.com',
  doctorEmail: 'tyasir3666@gmail.com',
  facebookUrl: 'https://www.facebook.com/61595664677480',
  openStreetMapSearchUrl:
    'https://www.openstreetmap.org/search?query=Ramchandrapur+Hat+Chapainawabganj+Bangladesh',
  address: {
    village: {
      bn: 'চকবহরম',
      en: 'Chakbohorom',
    },
    postOffice: {
      bn: 'রামচন্দ্রপুর হাট',
      en: 'Ramchandrapur Hat',
    },
    policeStation: {
      bn: 'চাঁপাইনবাবগঞ্জ সদর',
      en: 'Chapainawabganj Sadar',
    },
    district: {
      bn: 'চাঁপাইনবাবগঞ্জ',
      en: 'Chapainawabganj',
    },
    division: {
      bn: 'রাজশাহী',
      en: 'Rajshahi',
    },
    country: {
      bn: 'বাংলাদেশ',
      en: 'Bangladesh',
    },
    shortLine: {
      bn: 'চকবহরম, রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জ, বাংলাদেশ',
      en: 'Chakbohorom, Ramchandrapur Hat, Chapainawabganj, Bangladesh',
    },
    fullLine: {
      bn: 'বেলা হোমিও হল, গ্রাম: চকবহরম, ডাকঘর: রামচন্দ্রপুর হাট, থানা: চাঁপাইনবাবগঞ্জ সদর, জেলা: চাঁপাইনবাবগঞ্জ, বিভাগ: রাজশাহী, বাংলাদেশ।',
      en: 'Bela Homeo Hall, Village: Chakbohorom, Post Office: Ramchandrapur Hat, Police Station: Chapainawabganj Sadar, District: Chapainawabganj, Division: Rajshahi, Bangladesh.',
    },
  },
} as const;

export const DOCTOR_PROFILE = {
  name: {
    bn: 'ডা. তওসীফ ইয়াসির',
    en: 'Dr. Tousif Yasir',
  } satisfies LocalizedText,
  initials: {
    bn: 'ত.ই',
    en: 'TY',
  } satisfies LocalizedText,
  role: {
    bn: 'সংশ্লিষ্ট চিকিৎসক ও পরামর্শক',
    en: 'Associated Physician & Consultant',
  } satisfies LocalizedText,
  mobile: '+8801762925095',
  mobileHref: 'tel:+8801762925095',
  email: 'tyasir3666@gmail.com',
  qualifications: [
    {
      code: 'D.H.M.S.',
      detail: {
        bn: 'বাংলাদেশ হোমিওপ্যাথিক মেডিকেল কলেজ ও হাসপাতাল',
        en: 'Bangladesh Homeopathic Medical College & Hospital',
      },
    },
    {
      code: 'B.S.S. (Honours)',
      detail: {
        bn: 'স্নাতক (সম্মান)',
        en: 'Bachelor of Social Science (Honours)',
      },
    },
    {
      code: 'M.S.S. (Economics)',
      detail: {
        bn: 'স্নাতকোত্তর (অর্থনীতি)',
        en: 'Master of Social Science (Economics)',
      },
    },
  ],
  introduction: {
    bn: 'ডা. তওসীফ ইয়াসির বেলা হোমিও হলের সাথে যুক্ত থেকে হোমিওপ্যাথিক পরামর্শ ও রোগীদের প্রয়োজনীয় সহায়তা প্রদান করেন। তাঁর শিক্ষাগত পটভূমিতে পেশাগত হোমিওপ্যাথিক শিক্ষার (D.H.M.S.) পাশাপাশি অর্থনীতি বিষয়ে স্নাতক (সম্মান) ও স্নাতকোত্তর ডিগ্রি অন্তর্ভুক্ত রয়েছে।',
    en: 'Dr. Tousif Yasir is associated with Bela Homeo Hall and provides homeopathic consultation and patient support. His academic background includes professional homeopathic education (D.H.M.S.) as well as undergraduate and postgraduate studies in Economics.',
  } satisfies LocalizedText,
  consultationNote: {
    bn: 'চেম্বারে সরাসরি সাক্ষাৎ অথবা দূরবর্তী রোগীদের জন্য উপলব্ধ যোগাযোগ মাধ্যমের দ্বারা অনলাইন পরামর্শের ব্যবস্থা রয়েছে। প্রথম ও ফলোআপ পরামর্শ বিনামূল্যে প্রদান করা হয়; কেবল প্রয়োজনীয় ওষুধের মূল্য প্রযোজ্য।',
    en: 'In-person chamber consultation is available, alongside online consultation arrangements through available contact channels for patients who face distance or scheduling constraints. First and follow-up consultations are free; only medicine charges apply.',
  } satisfies LocalizedText,
} as const;

export const ABOUT_CONTENT = {
  paragraphs: {
    bn: [
      'বেলা হোমিও হল একটি হোমিওপ্যাথিক স্বাস্থ্যসেবা ও পরামর্শকেন্দ্র। ২০২৫ সালে প্রতিষ্ঠিত এই প্রতিষ্ঠানটি চাঁপাইনবাবগঞ্জ জেলার চকবহরম, রামচন্দ্রপুর হাটে অবস্থিত।',
      'মানসম্মত পরামর্শ, রোগীর পূর্ববর্তী চিকিৎসার তথ্য ও রিপোর্ট পর্যালোচনা, রোগীর তথ্য সংরক্ষণ, নিয়মিত ফলোআপ এবং প্রয়োজনীয় হোমিওপ্যাথিক ওষুধ সরবরাহের মাধ্যমে রোগীদের সেবা প্রদান করাই আমাদের কার্যক্রমের অন্যতম উদ্দেশ্য।',
      'যেসব রোগীর পক্ষে সময়, দূরত্ব কিংবা আর্থিক সীমাবদ্ধতার কারণে সরাসরি চেম্বারে আসা কঠিন, তাঁদের জন্য অনলাইন যোগাযোগ ও পরামর্শের ব্যবস্থাও রয়েছে।',
      'আমরা রোগীদের সঙ্গে আন্তরিক যোগাযোগ, সেবার ধারাবাহিকতা এবং প্রয়োজনীয় তথ্যের যথাযথ ব্যবস্থাপনাকে গুরুত্ব দিই।',
      'বেলা হোমিও হলের লক্ষ্য হলো রোগীদের জন্য একটি সুসংগঠিত, সহজলভ্য ও আন্তরিক পরামর্শসেবা নিশ্চিত করতে কাজ করা।',
    ],
    en: [
      'Bela Homeo Hall is a homeopathic healthcare and consultation centre established in 2025, located at Chakbohorom, Ramchandrapur Hat in Chapainawabganj, Bangladesh.',
      'Our core work centres on providing attentive homeopathic consultation, reviewing previous treatment records and available medical reports, maintaining organized patient histories, offering regular follow-up support, and supplying required homeopathic medicines.',
      'For patients who face difficulties visiting the chamber in person due to distance, time constraints, or financial limitations, we arrange online communication and consultation through our official contact channels.',
      'We place strong emphasis on sincere communication, continuity of consultation, and orderly management of patient information.',
      'The objective of Bela Homeo Hall is to maintain an organized, accessible, and patient-focused consultation service for our community and beyond.',
    ],
  },
  objectives: [
    {
      index: '01',
      title: { bn: 'সহজলভ্য পরামর্শ', en: 'Accessible Consultation' },
      description: {
        bn: 'দূরত্ব, সময় বা আর্থিক সীমাবদ্ধতার কারণে যাঁরা স্বাস্থ্যসেবা নিতে সমস্যায় পড়েন, তাঁদের জন্য সহজ ও সম্মানজনক পরামর্শের সুযোগ তৈরি করা।',
        en: 'Making healthcare consultation easier to reach for people facing challenges of distance, time, or financial limitations.',
      },
    },
    {
      index: '02',
      title: { bn: 'তথ্য ও ইতিহাসের ধারাবাহিকতা', en: 'Continuity of Records' },
      description: {
        bn: 'পূর্ববর্তী চিকিৎসা-তথ্য ও রিপোর্ট পর্যালোচনা এবং রোগীর তথ্য সুশৃঙ্খলভাবে সংরক্ষণ করে নিয়মিত ফলোআপে সহায়তা করা।',
        en: 'Reviewing prior medical reports and maintaining structured patient histories so follow-up consultations remain informed and consistent.',
      },
    },
    {
      index: '03',
      title: { bn: 'স্বচ্ছ ও দায়িত্বশীল নীতি', en: 'Transparent Service Policy' },
      description: {
        bn: 'প্রথম ও ফলোআপ পরামর্শ বিনামূল্যে প্রদান এবং প্রযোজ্য ওষুধের মূল্য সম্পর্কে স্পষ্ট ধারণা রাখা।',
        en: 'Keeping consultation fees clear and open: free initial and follow-up consultations, with medicine charges applied as needed.',
      },
    },
    {
      index: '04',
      title: { bn: 'দেশব্যাপী ওষুধ পৌঁছানো', en: 'Nationwide Reach' },
      description: {
        bn: 'চাঁপাইনবাবগঞ্জের বাইরে অবস্থানরত রোগীদের সুবিধার্থে কুরিয়ার ও ডেলিভারি সেবার মাধ্যমে সারাদেশে ওষুধ সরবরাহের ব্যবস্থা রাখা।',
        en: 'Supporting patients across Bangladesh by arranging homeopathic medicine delivery through courier and delivery services.',
      },
    },
  ],
} as const;

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'homeopathic-consultation',
    index: '01',
    category: 'chamber',
    iconName: 'stethoscope',
    title: {
      bn: 'হোমিওপ্যাথিক পরামর্শ',
      en: 'Homeopathic Consultation',
    },
    summary: {
      bn: 'রোগীরা সরাসরি চেম্বারে এসে তাঁদের স্বাস্থ্যসমস্যা নিয়ে বিস্তারিত আলোচনা ও পরামর্শ গ্রহণ করতে পারেন।',
      en: 'Patients can visit the chamber for homeopathic consultation and discuss their health concerns attentively.',
    },
    details: {
      bn: 'রোগীর বর্তমান লক্ষণ, জীবনযাত্রা ও সামগ্রিক অবস্থা বিবেচনায় নিয়ে সময় নিয়ে পরামর্শ প্রদান করা হয়।',
      en: 'Consultations are conducted calmly with careful attention to current symptoms, context, and individual health needs.',
    },
  },
  {
    id: 'patient-history-review',
    index: '02',
    category: 'chamber',
    iconName: 'fileSearch',
    title: {
      bn: 'পূর্ববর্তী চিকিৎসা ও রিপোর্ট পর্যালোচনা',
      en: 'Patient History Review',
    },
    summary: {
      bn: 'রোগীর পূর্ববর্তী চিকিৎসার তথ্য এবং উপলব্ধ মেডিকেল রিপোর্ট পর্যালোচনা করে স্বাস্থ্য-ইতিহাস বোঝা হয়।',
      en: 'Previous treatment information and available medical reports are reviewed to understand the patient’s history.',
    },
    details: {
      bn: 'চেম্বারে আসার সময় বা অনলাইন যোগাযোগের ক্ষেত্রে পুরোনো প্রেসক্রিপশন ও পরীক্ষা-নিরীক্ষার রিপোর্ট সাথে রাখা সহায়ক।',
      en: 'Bringing or sharing prior prescriptions and diagnostic reports helps provide thorough context during consultation.',
    },
  },
  {
    id: 'patient-record-management',
    index: '03',
    category: 'chamber',
    iconName: 'clipboardList',
    title: {
      bn: 'রোগীর তথ্য সংরক্ষণ',
      en: 'Patient Record Management',
    },
    summary: {
      bn: 'সুসংগঠিত ফলোআপ ও পরামর্শের ধারাবাহিকতার জন্য রোগীর তথ্য ও চিকিৎসার ইতিহাস সংরক্ষণ করা হয়।',
      en: 'Patient information and treatment history are maintained for organized follow-up and continuity of consultation.',
    },
    details: {
      bn: 'প্রতিটি সাক্ষাৎ ও পরিবর্তনের তথ্য সাজিয়ে রাখার ফলে পরবর্তী পরামর্শের সময় অবস্থা মূল্যায়ন করা সহজ হয়।',
      en: 'Keeping orderly notes across visits supports informed assessment during subsequent consultations.',
    },
  },
  {
    id: 'regular-follow-up',
    index: '04',
    category: 'chamber',
    iconName: 'calendarCheck',
    title: {
      bn: 'নিয়মিত ফলোআপ',
      en: 'Regular Follow-up',
    },
    summary: {
      bn: 'অগ্রগতি সম্পর্কে আলোচনা এবং পরবর্তী পরামর্শের প্রয়োজনে রোগীরা নিয়মিত ফলোআপ সহায়তা পান।',
      en: 'Patients receive follow-up support to discuss their progress and subsequent consultation needs.',
    },
    details: {
      bn: 'ফলোআপ পরামর্শ বিনামূল্যে প্রদান করা হয়, যাতে রোগী নির্দ্বিধায় তাঁর অবস্থার অগ্রগতি জানাতে পারেন।',
      en: 'Follow-up consultations are free, encouraging consistent communication throughout care.',
    },
  },
  {
    id: 'online-consultation',
    index: '05',
    category: 'remote',
    iconName: 'video',
    title: {
      bn: 'অনলাইন পরামর্শ',
      en: 'Online Consultation',
    },
    summary: {
      bn: 'দূরত্ব, সময় সীমাবদ্ধতা বা অন্য কোনো অসুবিধার কারণে চেম্বারে আসতে অক্ষম রোগীরা অনলাইন পরামর্শের জন্য যোগাযোগ করতে পারেন।',
      en: 'Patients unable to visit the chamber due to distance, time, or other difficulties can contact us for online consultation.',
    },
    details: {
      bn: 'উপলব্ধ অফিশিয়াল ফোন, ইমেইল বা WhatsApp (সাপোর্ট থাকলে) মাধ্যম ব্যবহার করে যোগাযোগের ব্যবস্থা করা হয়।',
      en: 'Remote communication is arranged via our available official phone, email, or WhatsApp channel.',
    },
  },
  {
    id: 'homeopathic-medicine-supply',
    index: '06',
    category: 'remote',
    iconName: 'flaskConical',
    title: {
      bn: 'হোমিওপ্যাথিক ওষুধ সরবরাহ',
      en: 'Homeopathic Medicine Supply',
    },
    summary: {
      bn: 'পরামর্শ ও চিকিৎসার প্রয়োজন অনুযায়ী রোগীদের প্রয়োজনীয় হোমিওপ্যাথিক ওষুধ সরবরাহ করা হয়।',
      en: 'Homeopathic medicines are supplied to patients according to their consultation and treatment requirements.',
    },
    details: {
      bn: 'প্রযোজ্য ক্ষেত্রে ওষুধের মূল্য প্রদেয়; কোনো ওষুধের স্থায়ী বা অযৌক্তিক মূল্য তালিকা নির্ধারণ না করে প্রয়োজন অনুযায়ী জানানো হয়।',
      en: 'Medicine charges apply according to prescribed requirements and are communicated transparently during consultation.',
    },
  },
  {
    id: 'nationwide-medicine-delivery',
    index: '07',
    category: 'remote',
    iconName: 'truck',
    title: {
      bn: 'সারাদেশে ওষুধ ডেলিভারি',
      en: 'Medicine Delivery Throughout Bangladesh',
    },
    summary: {
      bn: 'কুরিয়ার ও ডেলিভারি সেবার মাধ্যমে বাংলাদেশের যেকোনো স্থানে ওষুধ পাঠানোর সুবিধা রয়েছে।',
      en: 'Medicine delivery facilities are available across Bangladesh through courier and delivery services.',
    },
    details: {
      bn: 'চাঁপাইনবাবগঞ্জের বাইরে অবস্থানরত রোগীরা পরামর্শের পর ঠিকানা প্রদান করে ডেলিভারি সুবিধা গ্রহণ করতে পারেন।',
      en: 'Patients outside Chapainawabganj can arrange courier delivery after completing their consultation.',
    },
  },
  {
    id: 'support-economically-disadvantaged',
    index: '08',
    category: 'support',
    iconName: 'heartHandshake',
    title: {
      bn: 'আর্থিকভাবে অসচ্ছল রোগীদের জন্য সহায়তা',
      en: 'Support for Economically Disadvantaged Patients',
    },
    summary: {
      bn: 'আর্থিকভাবে অসচ্ছল রোগীদের জন্য বিশেষ ছাড় ও প্রয়োজনীয় সহায়তামূলক সুবিধা রয়েছে।',
      en: 'Special discounts and facilities are available for financially disadvantaged patients.',
    },
    details: {
      bn: 'মর্যাদা ও গোপনীয়তা বজায় রেখে ব্যক্তিগত বিবেচনায় এই সহায়তা প্রদান করা হয়; নির্দিষ্ট কোনো শতকরা হার পূর্বে নির্ধারিত নয়।',
      en: 'Support is extended respectfully and privately based on individual circumstances, without claiming a fixed percentage rate.',
    },
  },
];

export const POLICY_ITEMS = [
  {
    id: 'first-consultation',
    label: { bn: 'প্রথম পরামর্শ', en: 'First Consultation' },
    value: { bn: 'বিনামূল্যে', en: 'Free' },
    description: {
      bn: 'নতুন রোগীদের জন্য প্রাথমিক হোমিওপ্যাথিক পরামর্শ ও স্বাস্থ্য-ইতিহাস আলোচনা সম্পূর্ণ বিনামূল্যে।',
      en: 'Initial homeopathic consultation and health history discussion for new patients are free of charge.',
    },
  },
  {
    id: 'follow-up-consultation',
    label: { bn: 'ফলোআপ পরামর্শ', en: 'Follow-up Consultation' },
    value: { bn: 'বিনামূল্যে', en: 'Free' },
    description: {
      bn: 'পরবর্তী সময়ে অবস্থার অগ্রগতি জানা এবং পুনরায় পরামর্শ গ্রহণের জন্য কোনো পরামর্শ ফি নেওয়া হয় না।',
      en: 'Subsequent progress reviews and follow-up consultations carry no consultation fee.',
    },
  },
  {
    id: 'medicine-charges',
    label: { bn: 'ওষুধের মূল্য', en: 'Medicine Charges' },
    value: { bn: 'প্রযোজ্য', en: 'Applicable' },
    description: {
      bn: 'পরামর্শের পর প্রয়োজনীয় হোমিওপ্যাথিক ওষুধের জন্য প্রযোজ্য মূল্য পরিশোধ করতে হবে।',
      en: 'Charges apply for homeopathic medicines supplied according to the consultation requirements.',
    },
  },
  {
    id: 'special-facilities',
    label: { bn: 'বিশেষ সুবিধা', en: 'Special Facilities' },
    value: { bn: 'উপলব্ধ', en: 'Available' },
    description: {
      bn: 'আর্থিকভাবে অসচ্ছল রোগীদের জন্য সম্মানজনকভাবে বিশেষ ছাড় ও সুবিধার ব্যবস্থা রয়েছে।',
      en: 'Special discounts and facilities are respectfully arranged for economically disadvantaged patients.',
    },
  },
] as const;

export const VISITING_SCHEDULE = [
  {
    id: 'weekdays',
    title: { bn: 'রবিবার – বৃহস্পতিবার', en: 'Sunday – Thursday' },
    subtitle: { bn: 'সাপ্তাহিক কর্মদিবস', en: 'Weekdays' },
    sessions: [
      {
        label: { bn: 'বিকেল ও সন্ধ্যা সেশন', en: 'Afternoon & Evening Session' },
        time: { bn: 'বিকেল ৪টা – রাত ১০টা', en: '4:00 PM – 10:00 PM' },
      },
    ],
  },
  {
    id: 'weekends',
    title: { bn: 'শুক্রবার – শনিবার', en: 'Friday – Saturday' },
    subtitle: { bn: 'সাপ্তাহিক দুই সেশন', en: 'Weekend Dual Sessions' },
    sessions: [
      {
        label: { bn: 'সকাল সেশন', en: 'Morning Session' },
        time: { bn: 'সকাল ৭টা – দুপুর ১২টা', en: '7:00 AM – 12:00 PM' },
      },
      {
        label: { bn: 'বিকেল ও সন্ধ্যা সেশন', en: 'Afternoon & Evening Session' },
        time: { bn: 'বিকেল ৪টা – রাত ১০টা', en: '4:00 PM – 10:00 PM' },
      },
    ],
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'first-free',
    question: {
      bn: 'প্রথম পরামর্শ কি বিনামূল্যে?',
      en: 'Is the first consultation free?',
    },
    answer: {
      bn: 'হ্যাঁ, প্রথম পরামর্শ বিনামূল্যে প্রদান করা হয়। কেবল প্রয়োজনীয় ওষুধের মূল্য প্রযোজ্য।',
      en: 'Yes, the first consultation is free. Medicine charges are applicable.',
    },
  },
  {
    id: 'followup-free',
    question: {
      bn: 'ফলোআপ পরামর্শ কি বিনামূল্যে?',
      en: 'Is follow-up consultation free?',
    },
    answer: {
      bn: 'হ্যাঁ, ফলোআপ পরামর্শ বিনামূল্যে প্রদান করা হয়।',
      en: 'Yes, follow-up consultation is free.',
    },
  },
  {
    id: 'online-contact',
    question: {
      bn: 'অনলাইনে বেলা হোমিও হলের সাথে যোগাযোগ করা যাবে কি?',
      en: 'Can I contact Bela Homeo Hall online?',
    },
    answer: {
      bn: 'হ্যাঁ, রোগীরা উপলব্ধ যোগাযোগ মাধ্যমের (ফোন, ইমেইল, Facebook বা WhatsApp যেখানে সমর্থিত) মাধ্যমে প্রতিষ্ঠানের সাথে যোগাযোগ করতে পারেন।',
      en: 'Yes, patients can contact the institution through the available communication channels.',
    },
  },
  {
    id: 'outside-delivery',
    question: {
      bn: 'বেলা হোমিও হল কি চাঁপাইনবাবগঞ্জের বাইরে ওষুধ ডেলিভারি করে?',
      en: 'Does Bela Homeo Hall deliver medicines outside Chapainawabganj?',
    },
    answer: {
      bn: 'হ্যাঁ, কুরিয়ার ও ডেলিভারি সেবার মাধ্যমে সারাদেশে ওষুধ ডেলিভারির ব্যবস্থা রয়েছে।',
      en: 'Medicine delivery facilities are available throughout Bangladesh through courier and delivery services.',
    },
  },
  {
    id: 'location',
    question: {
      bn: 'বেলা হোমিও হল কোথায় অবস্থিত?',
      en: 'Where is Bela Homeo Hall located?',
    },
    answer: {
      bn: 'চকবহরম, রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জ সদর, চাঁপাইনবাবগঞ্জ, রাজশাহী, বাংলাদেশ।',
      en: 'Chakbohorom, Ramchandrapur Hat, Chapainawabganj, Bangladesh.',
    },
  },
  {
    id: 'hours',
    question: {
      bn: 'চেম্বার দেখার সময়সূচি কী?',
      en: 'What are the visiting hours?',
    },
    answer: {
      bn: 'রবিবার থেকে বৃহস্পতিবার বিকেল ৪টা – রাত ১০টা; শুক্রবার ও শনিবার সকাল ৭টা – দুপুর ১২টা এবং বিকেল ৪টা – রাত ১০টা।',
      en: 'Sunday to Thursday, 4 PM to 10 PM; Friday and Saturday, 7 AM to 12 PM and 4 PM to 10 PM.',
    },
  },
];

export const MEDICAL_DISCLAIMER = {
  title: {
    bn: 'গুরুত্বপূর্ণ চিকিৎসা সংক্রান্ত সতর্কবার্তা',
    en: 'Important Medical Disclaimer',
  },
  body: {
    bn: 'এই ওয়েবসাইটে প্রদত্ত তথ্য কেবল সাধারণ পরিচিতি ও পরামর্শ-সংক্রান্ত যোগাযোগের উদ্দেশ্যে উপস্থাপিত। বেলা হোমিও হল কোনো রোগের নিশ্চিত আরোগ্যের দাবি করে না এবং হোমিওপ্যাথিক পরামর্শকে জরুরি চিকিৎসার বিকল্প হিসেবে বিবেচনা করা উচিত নয়। তীব্র, হঠাৎ বা জরুরি স্বাস্থ্যসমস্যার ক্ষেত্রে অনুগ্রহ করে অবিলম্বে নিকটস্থ হাসপাতাল বা জরুরি চিকিৎসা সেবায় যোগাযোগ করুন।',
    en: 'Information on this website is provided for institutional orientation and consultation inquiry purposes only. Bela Homeo Hall does not guarantee cures for any condition, and homeopathic consultation is not a substitute for emergency medical care. If you experience urgent or severe symptoms, please seek appropriate emergency medical care immediately.',
  },
} as const;

export const NAV_LINKS: Array<{ route: PageRoute; label: LocalizedText }> = [
  { route: 'about', label: { bn: 'সম্পর্কে', en: 'About' } },
  { route: 'doctor', label: { bn: 'চিকিৎসক', en: 'Doctor' } },
  { route: 'services', label: { bn: 'সেবাসমূহ', en: 'Services' } },
  { route: 'policy', label: { bn: 'নীতিমালা', en: 'Policy' } },
  { route: 'hours', label: { bn: 'সময়সূচি', en: 'Hours' } },
];

export const FOOTER_EXTRA_LINKS: Array<{ route: PageRoute; label: LocalizedText }> = [
  { route: 'home', label: { bn: 'মূল পাতা', en: 'Home' } },
  { route: 'about', label: { bn: 'আমাদের সম্পর্কে', en: 'About Us' } },
  { route: 'doctor', label: { bn: 'আমাদের চিকিৎসক', en: 'Our Doctor' } },
  { route: 'services', label: { bn: 'সেবাসমূহ', en: 'Our Services' } },
  { route: 'policy', label: { bn: 'পরামর্শ নীতিমালা', en: 'Consultation Policy' } },
  { route: 'hours', label: { bn: 'চেম্বার সময়সূচি', en: 'Visiting Hours' } },
  { route: 'faq', label: { bn: 'সাধারণ জিজ্ঞাসা', en: 'FAQ' } },
  { route: 'contact', label: { bn: 'যোগাযোগ', en: 'Contact Us' } },
];
