import type {
  AnnouncementCategory,
  AnnouncementItem,
  ArticleCategory,
  FeedbackCategory,
  HealthArticle,
  HealthAwarenessDay,
  LocalizedText,
  PatientResourceGuide,
} from '../types/site';

export const ARTICLE_CATEGORIES: Array<{
  id: 'all' | ArticleCategory;
  label: LocalizedText;
}> = [
  { id: 'all', label: { bn: 'সব লেখা', en: 'All Articles' } },
  { id: 'seasonal', label: { bn: 'মৌসুমি স্বাস্থ্য', en: 'Seasonal Health' } },
  { id: 'winter', label: { bn: 'শীতকালীন সচেতনতা', en: 'Winter Health' } },
  { id: 'lifestyle', label: { bn: 'সুস্থ জীবনযাপন', en: 'Healthy Lifestyle' } },
  { id: 'nutrition', label: { bn: 'পুষ্টি ও খাদ্যাভ্যাস', en: 'Nutrition & Diet' } },
  { id: 'preventive', label: { bn: 'প্রতিরোধমূলক স্বাস্থ্য', en: 'Preventive Care' } },
  { id: 'general', label: { bn: 'সাধারণ স্বাস্থ্যশিক্ষা', en: 'General Education' } },
  { id: 'public-health', label: { bn: 'জনস্বাস্থ্য সচেতনতা', en: 'Public Health' } },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    slug: 'seasonal-change-health-awareness',
    category: 'seasonal',
    publishedDate: '2026-03-10',
    readMinutes: 4,
    title: {
      bn: 'ঋতু পরিবর্তনের সময় সাধারণ স্বাস্থ্য সচেতনতা',
      en: 'General Health Awareness During Seasonal Transitions',
    },
    summary: {
      bn: 'আবহাওয়ার পরিবর্তনের সময় দৈনন্দিন পরিচ্ছন্নতা, পর্যাপ্ত পানি পান ও বিশ্রামের মাধ্যমে নিজেকে সুরক্ষিত রাখার সাধারণ দিকনির্দেশনা।',
      en: 'Practical everyday habits—hydration, hygiene, and rest—to stay mindful of well-being when weather shifts.',
    },
    sections: [
      {
        heading: {
          bn: 'কেন ঋতু পরিবর্তনে বাড়তি সতর্কতা জরুরি',
          en: 'Why Seasonal Transitions Call for Extra Care',
        },
        body: {
          bn: 'গরম থেকে বর্ষা কিংবা বর্ষা থেকে শীতের সময় তাপমাত্রা ও আর্দ্রতা দ্রুত বদলায়। এ সময় শরীরকে নতুন পরিবেশের সঙ্গে মানিয়ে নিতে হয় বলে সাধারণ সর্দি-কাশি বা ক্লান্তির মতো সমস্যা দেখা দিতে পারে।',
          en: 'Rapid shifts in temperature and humidity challenge the body to adapt. Everyday mindfulness helps reduce discomfort from common seasonal fatigue or mild respiratory irritation.',
        },
      },
      {
        heading: {
          bn: 'দৈনন্দিন করণীয়',
          en: 'Everyday Habits to Practice',
        },
        body: {
          bn: 'সহজ কিছু অভ্যাসের মাধ্যমে দৈনন্দিন স্বাস্থ্য সুরক্ষা বজায় রাখা যায়:',
          en: 'Simple daily routines help support general wellness:',
        },
        bullets: {
          bn: [
            'আবহাওয়া অনুযায়ী পরিষ্কার ও আরামদায়ক পোশাক ব্যবহার করুন।',
            'পর্যাপ্ত নিরাপদ পানি পান করুন এবং টাটকা ও সুষম খাবার গ্রহণ করুন।',
            'বাইরে থেকে ফিরে এবং খাবারের আগে সাবান দিয়ে হাত ধোওয়ার অভ্যাস রাখুন।',
            'অতিরিক্ত ক্লান্তি এড়াতে প্রতিদিন পর্যাপ্ত ঘুম নিশ্চিত করুন।',
          ],
          en: [
            'Wear clean, weather-appropriate clothing throughout the day.',
            'Stay hydrated with safe drinking water and balanced meals.',
            'Wash hands regularly with soap after returning home and before eating.',
            'Prioritize consistent rest and adequate sleep to avoid exhaustion.',
          ],
        },
      },
    ],
    relatedSlugs: ['winter-health-care-guide', 'hand-hygiene-public-health'],
    disclaimerNote: {
      bn: 'এই লেখাটি কেবল সাধারণ স্বাস্থ্য সচেতনতার জন্য। জ্বর দীর্ঘস্থায়ী হলে, শ্বাসকষ্ট হলে বা তীব্র লক্ষণ দেখা দিলে দ্রুত একজন যোগ্য চিকিৎসক বা নিকটস্থ স্বাস্থ্যকেন্দ্রে যোগাযোগ করুন।',
      en: 'This article is for general educational awareness only. If symptoms persist or worsen—such as high fever or breathing difficulty—consult a qualified healthcare provider promptly.',
    },
  },
  {
    slug: 'winter-health-care-guide',
    category: 'winter',
    publishedDate: '2026-11-05',
    readMinutes: 4,
    title: {
      bn: 'শীতকালীন স্বাস্থ্য সচেতনতা: শিশু ও বয়স্কদের বাড়তি যত্ন',
      en: 'Winter Health Awareness: Practical Care for Families',
    },
    summary: {
      bn: 'শীতের শুষ্ক আবহাওয়া ও ঠান্ডায় ত্বক, শ্বাসতন্ত্র এবং দৈনন্দিন উষ্ণতা বজায় রাখার সাধারণ পরামর্শ।',
      en: 'Everyday precautions for keeping warm, protecting skin from dryness, and caring for children and older adults in winter.',
    },
    sections: [
      {
        heading: {
          bn: 'শীতে সাধারণ চ্যালেঞ্জসমূহ',
          en: 'Common Winter Comfort Challenges',
        },
        body: {
          bn: 'উত্তরবঙ্গ ও চাঁপাইনবাবগঞ্জ অঞ্চলে শীতকালে কুয়াশা ও তাপমাত্রা বেশ কমে যায়। শুষ্ক বাতাস ও ঠান্ডা পরিবেশে ত্বক খসখসে হওয়া এবং ঠান্ডা-জনিত অস্বস্তি বাড়তে পারে।',
          en: 'In northwestern regions such as Chapainawabganj, winter mornings bring dense fog and low temperatures. Dry air and cold weather commonly contribute to skin dryness and seasonal discomfort.',
        },
      },
      {
        heading: {
          bn: 'পরিবারের জন্য সচেতনতা তালিকা',
          en: 'Family Care Checklist',
        },
        body: {
          bn: 'শীতকালে বিশেষভাবে শিশু ও বয়স্ক সদস্যদের জন্য নিচের বিষয়গুলোতে খেয়াল রাখা সহায়ক:',
          en: 'Paying attention to these basics helps keep household members comfortable:',
        },
        bullets: {
          bn: [
            'সকালে ও সন্ধ্যায় পর্যাপ্ত গরম কাপড় ব্যবহার করুন, বিশেষত মাথা, গলা ও পা ঢেকে রাখুন।',
            'কুসুম গরম পানি পান ও ত্বকের আর্দ্রতা রক্ষায় সাধারণ ময়েশ্চারাইজার ব্যবহার করুন।',
            'ঘরের ভেতরে আলো-বাতাস চলাচল বজায় রাখুন, তবে সরাসরি কনকনে বাতাস এড়িয়ে চলুন।',
            'ঠান্ডার কারণে পিপাসা কম লাগলেও নিয়মিত নিরাপদ পানি পান করতে ভুলবেন না।',
          ],
          en: [
            'Layer warm clothing during early mornings and evenings, covering head, neck, and feet.',
            'Drink lukewarm water when comfortable and use plain moisturizer to prevent dry skin.',
            'Maintain gentle indoor ventilation while avoiding harsh cold drafts.',
            'Continue drinking enough water even if cold weather reduces thirst cues.',
          ],
        },
      },
    ],
    relatedSlugs: ['seasonal-change-health-awareness', 'balanced-nutrition-basics'],
    disclaimerNote: {
      bn: 'তীব্র শ্বাসকষ্ট, শিশুর দ্রুত শ্বাস নেওয়া, বুকে ব্যথা বা অচেতন ভাব দেখা দিলে অপেক্ষা না করে দ্রুত জরুরি চিকিৎসা নিন।',
      en: 'Seek immediate medical care for severe breathing difficulty, rapid breathing in children, chest pain, or confusion.',
    },
  },
  {
    slug: 'healthy-daily-routine-habits',
    category: 'lifestyle',
    publishedDate: '2026-04-07',
    readMinutes: 3,
    title: {
      bn: 'সুস্থ জীবনযাপনের সহজ ও টেকসই দৈনন্দিন অভ্যাস',
      en: 'Simple and Sustainable Habits for a Healthy Daily Routine',
    },
    summary: {
      bn: 'নিয়মিত ঘুম, হালকা হাঁটাচলা, মানসিক প্রশান্তি ও সময়মতো খাবারের মাধ্যমে ভারসাম্যপূর্ণ জীবনযাপনের ধারণা।',
      en: 'How regular sleep, gentle daily movement, balanced meals, and screen breaks support everyday well-being.',
    },
    sections: [
      {
        heading: {
          bn: 'ছোট পরিবর্তন, দীর্ঘমেয়াদি উপকার',
          en: 'Small Adjustments Matter',
        },
        body: {
          bn: 'সুস্থ থাকার জন্য হঠাৎ কঠিন কোনো নিয়ম চাপিয়ে দেওয়ার প্রয়োজন নেই। প্রতিদিন একই সময়ে ঘুমানো, পর্যাপ্ত পানি পান এবং নিয়মিত হাঁটাচলার মতো সহজ অভ্যাসগুলো ধারাবাহিকভাবে মানাই কার্যকর।',
          en: 'Supporting everyday health does not require extreme routines. Consistent sleep hours, regular movement, and mindful breaks from screens accumulate steadily over time.',
        },
      },
      {
        heading: {
          bn: 'প্রতিদিনের ৪টি মৌলিক স্তম্ভ',
          en: 'Four Everyday Pillars',
        },
        body: {
          bn: 'ব্যস্ত দিনের মধ্যেও এই চারটি বিষয় বজায় রাখার চেষ্টা করুন:',
          en: 'Consider building your routine around four steady foundations:',
        },
        bullets: {
          bn: [
            'ঘুম: প্রতিদিন নির্দিষ্ট সময়ে ঘুমাতে যাওয়া ও ঘুম থেকে ওঠা।',
            'হাঁটাচলা: চিকিৎসকের নিষেধ না থাকলে প্রতিদিন ২০–৩০ মিনিট হালকা হাঁটা।',
            'বিশ্রাম ও মন: অতিরিক্ত স্ক্রিন টাইম কমিয়ে পরিবার বা প্রিয়জনের সঙ্গে সময় কাটানো।',
            'নিয়মিততা: খাবার দীর্ঘ সময় বাদ না দিয়ে পরিমিত ও সময়মতো গ্রহণ করা।',
          ],
          en: [
            'Sleep: Aim for consistent bedtimes and wake times every day.',
            'Movement: Enjoy 20–30 minutes of gentle walking when safe for your body.',
            'Mental rest: Limit excessive screen time and spend quiet moments with family.',
            'Regular meals: Avoid skipping meals for prolonged stretches.',
          ],
        },
      },
    ],
    relatedSlugs: ['balanced-nutrition-basics', 'preventive-checkup-awareness'],
    disclaimerNote: {
      bn: 'কোনো দীর্ঘমেয়াদি শারীরিক সমস্যা থাকলে ব্যায়াম বা জীবনযাত্রার বড় পরিবর্তনের আগে চিকিৎসকের পরামর্শ নিন।',
      en: 'Consult a qualified clinician before starting new exercise routines if you have chronic health conditions.',
    },
  },
  {
    slug: 'balanced-nutrition-basics',
    category: 'nutrition',
    publishedDate: '2026-05-12',
    readMinutes: 4,
    title: {
      bn: 'সুষম পুষ্টি ও দৈনন্দিন খাদ্যাভ্যাসের মৌলিক ধারণা',
      en: 'Fundamentals of Balanced Nutrition and Food Habits',
    },
    summary: {
      bn: 'মৌসুমি শাকসবজি, ফলমূল, পর্যাপ্ত পানি এবং অতিরিক্ত প্রক্রিয়াজাত খাবার কমানোর সাধারণ পুষ্টি-নির্দেশনা।',
      en: 'Understanding everyday food balance with seasonal vegetables, clean water, and reduced ultra-processed snacks.',
    },
    sections: [
      {
        heading: {
          bn: 'সাধারণ দেশীয় খাবারেই সুষম পুষ্টি',
          en: 'Balanced Meals Using Everyday Local Foods',
        },
        body: {
          bn: 'পুষ্টিকর খাবারের জন্য ব্যয়বহুল উপকরণের প্রয়োজন নেই। আমাদের পরিচিত ভাত বা রুটির পাশাপাশি ডাল, মৌসুমি শাকসবজি, দেশীয় ফলমূল এবং পরিমিত প্রোটিন সুষম খাবারের চাহিদা মেটাতে সহায়তা করে।',
          en: 'Nutritious eating does not require expensive ingredients. Everyday local staples—lentils, seasonal greens, fruit, rice or whole grains, and modest protein—create a dependable foundation.',
        },
      },
      {
        heading: {
          bn: 'সচেতন খাদ্যাভ্যাস',
          en: 'Mindful Eating Guidelines',
        },
        body: {
          bn: 'খাদ্য প্রস্তুত ও গ্রহণের সময় পরিচ্ছন্নতা এবং পরিমিতিবোধ গুরুত্বপূর্ণ:',
          en: 'Food hygiene and moderation go hand in hand:',
        },
        bullets: {
          bn: [
            'অতিরিক্ত চিনি, লবণ ও ভাজাপোড়া খাবার যতটা সম্ভব কমিয়ে রাখুন।',
            'মৌসুমি ফল ও সবজি খাওয়ার আগে ভালোভাবে পরিষ্কার পানি দিয়ে ধুয়ে নিন।',
            'বাসি বা খোলা অবস্থায় থাকা খাবার এড়িয়ে চলুন।',
            'খাওয়ার সময় তাড়াহুড়ো না করে ভালোভাবে চিবিয়ে খান।',
          ],
          en: [
            'Moderate excess added sugar, salt, and deep-fried foods.',
            'Rinse fruits and vegetables thoroughly under clean water before preparing.',
            'Avoid uncovered street food or stale leftovers stored improperly.',
            'Eat unhurriedly and stay attentive to portion sizes.',
          ],
        },
      },
    ],
    relatedSlugs: ['healthy-daily-routine-habits', 'preventive-checkup-awareness'],
    disclaimerNote: {
      bn: 'ডায়াবেটিস, কিডনি বা হৃদরোগের মতো বিশেষ অবস্থায় ব্যক্তিগত খাদ্যতালিকার জন্য সংশ্লিষ্ট চিকিৎসক বা পুষ্টিবিদের পরামর্শ অনুসরণ করুন।',
      en: 'People living with diabetes, kidney, or cardiac conditions should follow individualized nutrition plans from their physician or dietitian.',
    },
  },
  {
    slug: 'preventive-checkup-awareness',
    category: 'preventive',
    publishedDate: '2026-06-20',
    readMinutes: 3,
    title: {
      bn: 'প্রতিরোধমূলক স্বাস্থ্য সচেতনতা ও পূর্ববর্তী রেকর্ড সংরক্ষণের গুরুত্ব',
      en: 'Preventive Health Awareness & Keeping Medical Records Organized',
    },
    summary: {
      bn: 'স্বাস্থ্য-সমস্যা জটিল হওয়ার আগেই সচেতন হওয়া এবং পুরোনো প্রেসক্রিপশন ও রিপোর্ট গুছিয়ে রাখার উপকারিতা।',
      en: 'Why early awareness and organized prescription/report folders make every healthcare consultation clearer.',
    },
    sections: [
      {
        heading: {
          bn: 'কেন রেকর্ড সংরক্ষণ জরুরি',
          en: 'Why Organized Records Matter',
        },
        body: {
          bn: 'অনেক রোগী পরামর্শ নিতে আসার সময় আগের প্রেসক্রিপশন বা পরীক্ষা-নিরীক্ষার রিপোর্ট বাড়িতে ফেলে আসেন। এতে পূর্ববর্তী অবস্থা ও ওষুধের ইতিহাস বুঝতে অসুবিধা হয়।',
          en: 'Bringing previous prescriptions, lab reports, and dates of past symptoms helps any clinician understand your history accurately without guesswork.',
        },
      },
      {
        heading: {
          bn: 'ব্যক্তিগত স্বাস্থ্য ফাইল যেভাবে সাজাবেন',
          en: 'How to Maintain a Personal Health Folder',
        },
        body: {
          bn: 'একটি সাধারণ ফাইল বা খামে তারিখ অনুযায়ী কাগজপত্র সংরক্ষণ করুন:',
          en: 'Keep one simple folder arranged chronologically:',
        },
        bullets: {
          bn: [
            'সবশেষ ও পুরোনো প্রেসক্রিপশন তারিখ অনুযায়ী সাজিয়ে রাখুন।',
            'রক্ত বা অন্যান্য পরীক্ষার মূল রিপোর্ট নিরাপদ স্থানে সংরক্ষণ করুন।',
            'বর্তমানে যেসব ওষুধ নিয়মিত গ্রহণ করছেন, তার একটি সংক্ষিপ্ত তালিকা রাখুন।',
            'কোনো ওষুধে পূর্বে অ্যালার্জি বা পার্শ্বপ্রতিক্রিয়া হয়ে থাকলে তা লিখে রাখুন।',
          ],
          en: [
            'Keep past and current prescriptions sorted by date.',
            'Store diagnostic lab reports together in one protective sleeve.',
            'Maintain a brief list of any ongoing medications you currently take.',
            'Note any known allergies or past adverse reactions to medicines.',
          ],
        },
      },
    ],
    relatedSlugs: ['general-understanding-consultation', 'healthy-daily-routine-habits'],
    disclaimerNote: {
      bn: 'ব্যক্তিগত মেডিকেল রিপোর্ট ও তথ্য নিরাপদে সংরক্ষণ করুন এবং অচেনা বা অনিরাপদ মাধ্যমে শেয়ার করা থেকে বিরত থাকুন।',
      en: 'Keep private medical records secure and avoid sharing sensitive reports on unverified public platforms.',
    },
  },
  {
    slug: 'general-understanding-consultation',
    category: 'general',
    publishedDate: '2026-07-15',
    readMinutes: 3,
    title: {
      bn: 'চিকিৎসকের সাথে পরামর্শের আগে যেসব বিষয় জেনে রাখা উপকারী',
      en: 'How to Communicate Clearly During a Healthcare Consultation',
    },
    summary: {
      bn: 'লক্ষণ, সময়কাল এবং পূর্ববর্তী তথ্য গুছিয়ে বললে পরামর্শের সময়টি আরও কার্যকরভাবে কাজে লাগে।',
      en: 'Preparing a calm timeline of symptoms, questions, and history supports clearer communication.',
    },
    sections: [
      {
        heading: {
          bn: 'সাক্ষাতের আগে প্রস্তুতি',
          en: 'Preparing Before Your Visit',
        },
        body: {
          bn: 'সমস্যাটি কবে থেকে শুরু হয়েছে, কখন বাড়ে বা কমে এবং ইতিপূর্বে কী ধরনের চিকিৎসা নেওয়া হয়েছে—এগুলো আগে থেকে নোট করে রাখলে আলোচনায় কোনো গুরুত্বপূর্ণ তথ্য বাদ পড়ে না।',
          en: 'Writing down when symptoms started, what relieves or aggravates them, and prior treatments ensures no key detail is forgotten.',
        },
      },
      {
        heading: {
          bn: 'প্রশ্ন করতে দ্বিধা করবেন না',
          en: 'Questions Worth Asking',
        },
        body: {
          bn: 'পরামর্শ শেষে নিজের বোঝার সুবিধার্থে যেকোনো সাধারণ প্রশ্ন স্পষ্টভাবে জেনে নিন:',
          en: 'Clarify everyday practical details before leaving:',
        },
        bullets: {
          bn: [
            'ওষুধ সেবনের নিয়ম ও সময়সূচি ভালোভাবে বুঝে নিন।',
            'কবে আবার ফলোআপ করা উচিত তা নোট করুন।',
            'কোন ধরনের লক্ষণ দেখা দিলে দ্রুত জরুরি চিকিৎসায় যেতে হবে তা জেনে রাখুন।',
          ],
          en: [
            'Confirm medicine dosage instructions and storage advice.',
            'Ask when a follow-up check-in would be appropriate.',
            'Ask which warning signs require urgent medical attention.',
          ],
        },
      },
    ],
    relatedSlugs: ['preventive-checkup-awareness', 'hand-hygiene-public-health'],
    disclaimerNote: {
      bn: 'এই পরামর্শগুলো সাধারণ যোগাযোগ সহায়ক; এটি কোনো নির্দিষ্ট রোগ নির্ণয় বা চিকিৎসার বিকল্প নয়।',
      en: 'These communication tips are educational and do not substitute for professional clinical assessment.',
    },
  },
  {
    slug: 'hand-hygiene-public-health',
    category: 'public-health',
    publishedDate: '2026-05-05',
    readMinutes: 3,
    title: {
      bn: 'হাত ধোওয়া ও পরিচ্ছন্নতা: জনস্বাস্থ্য সুরক্ষার প্রথম ধাপ',
      en: 'Hand Hygiene and Cleanliness: A Core Public Health Habit',
    },
    summary: {
      bn: 'সঠিক নিয়মে সাবান ও পরিষ্কার পানি দিয়ে হাত ধোওয়ার মাধ্যমে সংক্রামক রোগের ঝুঁকি কমানোর সাধারণ ধারণা।',
      en: 'Simple handwashing habits with soap and clean water help protect households and communities from common infections.',
    },
    sections: [
      {
        heading: {
          bn: 'কখন হাত ধোওয়া সবচেয়ে জরুরি',
          en: 'Key Moments for Handwashing',
        },
        body: {
          bn: 'দৈনন্দিন জীবনে অসংখ্য বার আমাদের হাত বিভিন্ন পৃষ্ঠের সংস্পর্শে আসে। তাই নির্দিষ্ট কিছু সময়ে সাবান ও নিরাপদ পানি দিয়ে কমপক্ষে ২০ সেকেন্ড হাত ধোয়া অত্যন্ত গুরুত্বপূর্ণ জনস্বাস্থ্য অভ্যাস।',
          en: 'Hands touch many shared surfaces every day. Washing with soap and safe running water for at least 20 seconds at key moments is a foundational public health habit.',
        },
      },
      {
        heading: {
          bn: 'গুরুত্বপূর্ণ সময়সমূহ',
          en: 'Important Times to Wash Hands',
        },
        body: {
          bn: 'প্রতিদিন নিচের সময়গুলোতে হাত পরিষ্কার রাখা নিশ্চিত করুন:',
          en: 'Make hand hygiene consistent during these moments:',
        },
        bullets: {
          bn: [
            'খাবার তৈরি করার আগে এবং খাবার গ্রহণের পূর্বে।',
            'শৌচাগার ব্যবহারের পর ও শিশুর ডায়াপার পরিবর্তনের পর।',
            'কাশি বা হাঁচি দেওয়ার পর এবং বাইরে থেকে বাড়িতে ফিরে।',
            'অসুস্থ ব্যক্তির সেবা করার আগে ও পরে।',
          ],
          en: [
            'Before preparing food and before eating meals.',
            'After using the toilet or helping a child use the toilet.',
            'After coughing, sneezing, or returning from outdoors.',
            'Before and after caring for someone who is unwell.',
          ],
        },
      },
    ],
    relatedSlugs: ['seasonal-change-health-awareness', 'balanced-nutrition-basics'],
    disclaimerNote: {
      bn: 'বিশ্ব স্বাস্থ্য সংস্থা (WHO) প্রতিবছর ৫ মে বিশ্ব হাত স্বাস্থ্যবিধি দিবস পালন করে।',
      en: 'WHO observes World Hand Hygiene Day globally every year on May 5.',
    },
  },
];

export const PATIENT_RESOURCES: PatientResourceGuide[] = [
  {
    id: 'first-visit-guide',
    title: { bn: 'প্রথম সাক্ষাতের নির্দেশিকা', en: 'First Visit Guide' },
    summary: {
      bn: 'প্রথমবার বেলা হোমিও হলে আসার আগে যা জেনে রাখা ও সাথে আনা সহায়ক।',
      en: 'What to expect and bring when visiting Bela Homeo Hall for the first time.',
    },
    instructions: {
      bn: [
        'চেম্বারে আসার আগে সময়সূচি (রবি–বৃহস্পতি বিকেল ৪টা–রাত ১০টা; শুক্র–শনি সকাল ৭টা–১২টা ও বিকেল ৪টা–১০টা) দেখে নিন।',
        'প্রথম পরামর্শ বিনামূল্যে; কেবল প্রয়োজনীয় ওষুধের মূল্য প্রযোজ্য।',
        'তাড়াহুড়ো না করে আপনার প্রধান স্বাস্থ্যসমস্যা ও সময়কাল গুছিয়ে বলার জন্য কিছুক্ষণ সময় নিয়ে আসুন।',
      ],
      en: [
        'Check visiting hours before traveling (Sun–Thu 4–10 PM; Fri–Sat 7 AM–12 PM & 4–10 PM).',
        'Your first consultation is free; medicine charges apply only if medicines are supplied.',
        'Allow unhurried time to discuss your primary concerns and health background.',
      ],
    },
    checklist: [
      { id: 'fv-1', label: { bn: 'আগের প্রেসক্রিপশন (যদি থাকে)', en: 'Previous prescriptions (if any)' } },
      { id: 'fv-2', label: { bn: 'সর্বশেষ মেডিকেল রিপোর্ট', en: 'Recent diagnostic/medical reports' } },
      { id: 'fv-3', label: { bn: 'চলমান ওষুধের তালিকা', en: 'List of current medications' } },
      { id: 'fv-4', label: { bn: 'জরুরি যোগাযোগের মোবাইল নম্বর', en: 'Active contact phone number' } },
    ],
  },
  {
    id: 'patient-preparation-guide',
    title: { bn: 'রোগীর প্রস্তুতি নির্দেশিকা', en: 'Patient Preparation Guide' },
    summary: {
      bn: 'পরামর্শের সময়টি কার্যকর করতে নিজের লক্ষণ ও ইতিহাস সংক্ষেপে গুছিয়ে নেওয়ার নিয়ম।',
      en: 'How to organize your symptom notes before consultation.',
    },
    instructions: {
      bn: [
        'কোন সমস্যাটি কবে থেকে শুরু হয়েছে এবং কখন বাড়ে বা কমে তা আগে থেকে মনে রাখুন বা লিখে নিন।',
        'ঘুম, ক্ষুধা, হজম বা দৈনন্দিন অভ্যাসের উল্লেখযোগ্য পরিবর্তন থাকলে তা জানান।',
        'পূর্বে কোনো ওষুধে অ্যালার্জি বা অসুবিধা হয়ে থাকলে অবশ্যই উল্লেখ করুন।',
      ],
      en: [
        'Note when symptoms began and what makes them feel better or worse.',
        'Mention any meaningful changes in sleep, appetite, or daily routine.',
        'Clearly inform the clinician about any prior medicine allergies.',
      ],
    },
    checklist: [
      { id: 'pp-1', label: { bn: 'সমস্যা শুরুর আনুমানিক সময় লিখে রাখা', en: 'Write down approximate start date' } },
      { id: 'pp-2', label: { bn: 'অ্যালার্জি বা পার্শ্বপ্রতিক্রিয়ার তথ্য', en: 'Note known allergies or reactions' } },
      { id: 'pp-3', label: { bn: 'জিজ্ঞাসা করার মতো প্রশ্ন নোট করা', en: 'Jot down questions to ask' } },
    ],
  },
  {
    id: 'prescription-preparation-guide',
    title: { bn: 'প্রেসক্রিপশন প্রস্তুতি নির্দেশিকা', en: 'Prescription Preparation Guide' },
    summary: {
      bn: 'পুরোনো প্রেসক্রিপশনগুলো কীভাবে সাজিয়ে রাখলে ইতিহাস পর্যালোচনায় সুবিধা হয়।',
      en: 'Organizing past prescriptions for clear history review.',
    },
    instructions: {
      bn: [
        'সবশেষ প্রেসক্রিপশনটি উপরে রেখে তারিখ অনুযায়ী পুরোনোগুলো সাজান।',
        'অন্য কোনো চিকিৎসকের চলমান ওষুধ থাকলে সেটি বাদ না দিয়ে সাথে দেখান।',
        'অনলাইন পরামর্শের ক্ষেত্রে স্পষ্ট আলোতে পরিষ্কার ছবি তুলে পাঠাতে পারেন।',
      ],
      en: [
        'Arrange prescriptions chronologically with the newest on top.',
        'Include prescriptions from other doctors if treatment is ongoing.',
        'For online inquiries, keep clear, well-lit photos ready if requested.',
      ],
    },
    checklist: [
      { id: 'pr-1', label: { bn: 'তারিখ অনুযায়ী সাজানো প্রেসক্রিপশন', en: 'Prescriptions sorted by date' } },
      { id: 'pr-2', label: { bn: 'চলমান সব ওষুধের স্পষ্ট নাম', en: 'Clear names of ongoing medicines' } },
    ],
  },
  {
    id: 'diagnostic-report-guide',
    title: { bn: 'ডায়াগনস্টিক রিপোর্ট নির্দেশিকা', en: 'Diagnostic Report Guide' },
    summary: {
      bn: 'রক্ত, এক্স-রে বা অন্যান্য পরীক্ষার রিপোর্ট সংরক্ষণ ও উপস্থাপনের নির্দেশনা।',
      en: 'Bringing and storing laboratory or imaging reports safely.',
    },
    instructions: {
      bn: [
        'সর্বশেষ রিপোর্টগুলোর পাশাপাশি তুলনার জন্য পুরোনো রিপোর্টও সাথে রাখলে ভালো।',
        'মূল কপি যত্নসহকারে একটি ফাইলে রাখুন এবং প্রয়োজনে ফটোকপি বা ডিজিটাল কপি সংরক্ষণ করুন।',
        'অচেনা বা পাবলিক গ্রুপে ব্যক্তিগত মেডিকেল রিপোর্ট পোস্ট করা থেকে বিরত থাকুন।',
      ],
      en: [
        'Bring both recent and earlier reports when comparing changes over time.',
        'Protect original reports in a folder and avoid posting them publicly online.',
      ],
    },
    checklist: [
      { id: 'dr-1', label: { bn: 'সর্বশেষ ল্যাব বা প্যাথলজি রিপোর্ট', en: 'Latest lab or pathology reports' } },
      { id: 'dr-2', label: { bn: 'তুলনামূলক পুরোনো রিপোর্ট (থাকলে)', en: 'Prior comparison reports (if available)' } },
    ],
  },
  {
    id: 'followup-visit-guide',
    title: { bn: 'ফলোআপ সাক্ষাতের নির্দেশিকা', en: 'Follow-up Visit Guide' },
    summary: {
      bn: 'ফলোআপ পরামর্শ বিনামূল্যে—অগ্রগতি জানাতে আসার আগে করণীয়।',
      en: 'Preparing for your free follow-up consultation.',
    },
    instructions: {
      bn: [
        'বেলা হোমিও হলে ফলোআপ পরামর্শ সম্পূর্ণ বিনামূল্যে।',
        'আগের পরামর্শের পর কী কী পরিবর্তন অনুভব করেছেন (ভালো বা নতুন লক্ষণ) তা সংক্ষেপে বলুন।',
        'ওষুধের বোতল বা পূর্ববর্তী স্লিপ সাথে রাখলে পরবর্তী নির্দেশনা দেওয়া সহজ হয়।',
      ],
      en: [
        'Follow-up consultations at Bela Homeo Hall are free.',
        'Share both improvements and any new or unchanged symptoms since the last visit.',
        'Keep previous medicine vials or notes handy for continuity.',
      ],
    },
    checklist: [
      { id: 'fu-1', label: { bn: 'আগের ওষুধের স্লিপ বা বোতল', en: 'Previous slip or medicine vial' } },
      { id: 'fu-2', label: { bn: 'উন্নতি বা নতুন লক্ষণের সংক্ষিপ্ত নোট', en: 'Brief note of changes observed' } },
    ],
  },
  {
    id: 'online-consultation-guide',
    title: { bn: 'অনলাইন পরামর্শের নির্দেশিকা', en: 'Online Consultation Guide' },
    summary: {
      bn: 'দূরত্ব বা সময়ের কারণে চেম্বারে আসতে না পারলে অনলাইনে যোগাযোগের সহজ ধাপ।',
      en: 'How remote patients can arrange an online consultation and courier delivery.',
    },
    instructions: {
      bn: [
        'যোগাযোগ পাতার ফর্মটি পূরণ করে WhatsApp (উপলব্ধ থাকলে) বা ইমেইলের মাধ্যমে বার্তা পাঠাতে পারেন।',
        'চাঁপাইনবাবগঞ্জের বাইরে অবস্থান করলে আপনার পূর্ণ জেলা ও ডাক ঠিকানা প্রস্তুত রাখুন, যাতে প্রয়োজন হলে কুরিয়ারে ওষুধ পাঠানো যায়।',
        'জরুরি লক্ষণের ক্ষেত্রে অনলাইন উত্তরের অপেক্ষা না করে অবিলম্বে নিকটস্থ জরুরি স্বাস্থ্যসেবায় যান।',
      ],
      en: [
        'Use the Contact page inquiry builder to prepare a message for WhatsApp (if supported) or email.',
        'Keep your full courier delivery address ready if you reside outside Chapainawabganj.',
        'Never wait for an online reply when experiencing urgent or severe symptoms.',
      ],
    },
    checklist: [
      { id: 'oc-1', label: { bn: 'নিরিবিলি ও ভালো নেটওয়ার্কযুক্ত স্থান', en: 'Quiet space with reliable connection' } },
      { id: 'oc-2', label: { bn: 'পূর্ণ নাম, বয়স ও যোগাযোগের নম্বর', en: 'Full name, age, and callback phone' } },
      { id: 'oc-3', label: { bn: 'কুরিয়ার ডেলিভারি ঠিকানা (প্রয়োজনে)', en: 'Full courier address (if needed)' } },
    ],
  },
  {
    id: 'medicine-safety-info',
    title: { bn: 'ওষুধ ব্যবহার ও সংরক্ষণের নিরাপত্তা তথ্য', en: 'Medicine Safety Information' },
    summary: {
      bn: 'হোমিওপ্যাথিক ওষুধ নিরাপদভাবে সংরক্ষণ ও ব্যবহারের সাধারণ সতর্কতা।',
      en: 'General safety and storage habits for supplied homeopathic medicines.',
    },
    instructions: {
      bn: [
        'ওষুধ সরাসরি রোদ, অতিরিক্ত তাপ ও তীব্র গন্ধযুক্ত পদার্থ থেকে দূরে ঠান্ডা ও শুষ্ক স্থানে রাখুন।',
        'সকল ওষুধ শিশুদের নাগালের বাইরে সংরক্ষণ করুন।',
        'অন্য কোনো চিকিৎসকের জরুরি বা জীবনরক্ষাকারী ওষুধ পরামর্শ ছাড়া নিজে থেকে বন্ধ করবেন না।',
        'ওষুধ সেবনে কোনো অপ্রত্যাশিত অসুবিধা হলে দ্রুত যোগাযোগ করুন বা প্রয়োজনে জরুরি চিকিৎসা নিন।',
      ],
      en: [
        'Store medicines in a cool, dry place away from direct sunlight and strong odors.',
        'Keep all medicines strictly out of reach of children.',
        'Do not stop prescribed emergency or essential medications from other physicians without medical advice.',
        'If unexpected discomfort occurs, stop and seek appropriate medical guidance promptly.',
      ],
    },
    checklist: [
      { id: 'ms-1', label: { bn: 'শিশুদের নাগালের বাইরে সংরক্ষণ', en: 'Stored safely out of children’s reach' } },
      { id: 'ms-2', label: { bn: 'রোদ ও আর্দ্রতা থেকে সুরক্ষিত স্থান', en: 'Kept away from sunlight and moisture' } },
      { id: 'ms-3', label: { bn: 'নির্দেশিত সেবনবিধি অনুসরণ', en: 'Following provided dosage instructions' } },
    ],
  },
];

export const ANNOUNCEMENT_CATEGORIES: Array<{
  id: 'all' | AnnouncementCategory;
  label: LocalizedText;
}> = [
  { id: 'all', label: { bn: 'সব ঘোষণা', en: 'All Notices' } },
  { id: 'notice', label: { bn: 'জরুরি নোটিশ', en: 'Important Notice' } },
  { id: 'schedule', label: { bn: 'সময়সূচি আপডেট', en: 'Schedule Update' } },
  { id: 'holiday', label: { bn: 'ছুটির ঘোষণা', en: 'Holiday Notice' } },
  { id: 'campaign', label: { bn: 'স্বাস্থ্য সচেতনতা', en: 'Awareness Campaign' } },
  { id: 'news', label: { bn: 'প্রাতিষ্ঠানিক সংবাদ', en: 'Institutional News' } },
];

/**
 * NOTE: All entries below are clearly marked demonstration entries (isDemo: true).
 * Replace them with verified official announcements before publishing real notices.
 */
export const DEMO_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'demo-portal-structure',
    category: 'news',
    date: '2026-12-20',
    isDemo: true,
    important: true,
    title: {
      bn: '[নমুনা ঘোষণা] স্বাস্থ্য শিক্ষা ও রোগী সহায়িকা কেন্দ্র চালুর কাঠামো',
      en: '[Sample Notice] Structure Ready for Health Education & Patient Guides',
    },
    summary: {
      bn: 'এটি একটি প্রদর্শনী (ডেমো) ঘোষণা। ভবিষ্যতে প্রতিষ্ঠানের প্রকৃত আপডেট এখানে প্রকাশ করা যাবে।',
      en: 'This is a demonstration entry showing how real institutional updates will appear.',
    },
    body: {
      bn: 'এই বার্তাটি কেবল ওয়েবসাইটের নিউজ ও নোটিশ বোর্ড কীভাবে কাজ করে তা দেখানোর জন্য রাখা হয়েছে। প্রকৃত প্রাতিষ্ঠানিক ঘোষণা প্রকাশের আগে এই নমুনা তথ্যগুলো প্রতিস্থাপন করতে হবে।',
      en: 'This entry is included strictly as demonstration data to preview the News & Notice Board layout. Replace sample records with verified institutional announcements when ready.',
    },
  },
  {
    id: 'demo-schedule-format',
    category: 'schedule',
    date: '2026-12-10',
    isDemo: true,
    important: true,
    title: {
      bn: '[নমুনা নোটিশ] নিয়মিত চেম্বার সময়সূচি অনুসরণ করুন',
      en: '[Sample Notice] Format for Future Visiting Schedule Updates',
    },
    summary: {
      bn: 'ভবিষ্যতে সময়সূচির কোনো পরিবর্তন হলে এই ক্যাটাগরিতে তারিখসহ প্রকাশ করা হবে।',
      en: 'Any future adjustments to weekly visiting sessions can be posted under this category.',
    },
    body: {
      bn: 'এটি একটি নমুনা নোটিশ। বর্তমান নিয়মিত সময়সূচি হলো: রবিবার–বৃহস্পতিবার বিকেল ৪টা–রাত ১০টা; শুক্রবার–শনিবার সকাল ৭টা–দুপুর ১২টা এবং বিকেল ৪টা–রাত ১০টা।',
      en: 'Sample placeholder showing schedule announcements. Current regular schedule remains Sun–Thu 4:00 PM–10:00 PM and Fri–Sat 7:00 AM–12:00 PM & 4:00 PM–10:00 PM.',
    },
  },
  {
    id: 'demo-holiday-format',
    category: 'holiday',
    date: '2026-11-28',
    isDemo: true,
    title: {
      bn: '[নমুনা ঘোষণা] সরকারি বা বিশেষ ছুটির নোটিশ টেমপ্লেট',
      en: '[Sample Notice] Holiday Announcement Template',
    },
    summary: {
      bn: 'ঈদ বা বিশেষ ছুটিতে চেম্বার বন্ধ থাকার তথ্য এই ফরম্যাটে জানানো যাবে।',
      en: 'Demonstrates how official closure or holiday notices can be published clearly.',
    },
    body: {
      bn: 'এটি কোনো বাস্তব ছুটির ঘোষণা নয়—কেবল প্রদর্শনের উদ্দেশ্যে যুক্ত নমুনা। প্রকৃত ছুটির আগে সরাসরি ফোনে নিশ্চিত করে নিন।',
      en: 'This is not a real closure announcement. It is a demonstration record showing the holiday notice template.',
    },
  },
  {
    id: 'demo-winter-campaign',
    category: 'campaign',
    date: '2026-11-05',
    isDemo: true,
    title: {
      bn: '[নমুনা প্রচারণা] শীতকালীন স্বাস্থ্য সচেতনতা সহায়িকা',
      en: '[Sample Notice] Winter Health Awareness Reading Reminder',
    },
    summary: {
      bn: 'শীতকালীন সচেতনতা সম্পর্কে আমাদের স্বাস্থ্য শিক্ষা কেন্দ্রের নমুনা লেখাটি পড়ুন।',
      en: 'Highlights the sample winter awareness guide available inside the Health Education Center.',
    },
    body: {
      bn: 'এটি প্রদর্শনী তথ্য। শীতকালীন সাধারণ সুরক্ষা সম্পর্কে জানতে স্বাস্থ্য শিক্ষা কেন্দ্রের লেখাগুলো দেখুন।',
      en: 'Demonstration entry linking community members to general winter awareness reading material.',
    },
  },
  {
    id: 'demo-important-emergency',
    category: 'notice',
    date: '2026-10-15',
    isDemo: true,
    important: true,
    title: {
      bn: '[নমুনা নোটিশ] জরুরি স্বাস্থ্যসমস্যায় ৯৯৯ বা নিকটস্থ হাসপাতালে যোগাযোগ',
      en: '[Sample Notice] Reminder to Use Emergency Care for Urgent Symptoms',
    },
    summary: {
      bn: 'জরুরি অবস্থায় কখনোই অ্যাপয়েন্টমেন্টের অপেক্ষা করবেন না; দ্রুত হাসপাতাল বা ৯৯৯-এ যোগাযোগ করুন।',
      en: 'Never wait for a scheduled appointment during emergencies—contact 999 or the nearest hospital.',
    },
    body: {
      bn: 'এটি ওয়েবসাইটের নোটিশ বোর্ডের একটি নমুনা বার্তা। বেলা হোমিও হল কোনো জরুরি চিকিৎসা কেন্দ্র নয়; তীব্র বা জীবন-সংশয়পূর্ণ লক্ষণে অবিলম্বে জরুরি চিকিৎসা নিন।',
      en: 'Sample notice reinforcing safety guidance. Bela Homeo Hall is not an emergency facility; always seek urgent hospital care or dial 999 for emergencies.',
    },
  },
];

/**
 * Verified international health awareness observances (WHO, UN, UICC, IDF).
 */
export const HEALTH_AWARENESS_DAYS: HealthAwarenessDay[] = [
  {
    id: 'world-cancer-day',
    month: 2,
    day: 4,
    organization: 'UICC',
    title: { bn: 'বিশ্ব ক্যান্সার দিবস', en: 'World Cancer Day' },
    description: {
      bn: 'ক্যান্সার প্রতিরোধ, প্রাথমিক সনাক্তকরণ ও সচেতনতা বৃদ্ধির আন্তর্জাতিক দিবস।',
      en: 'Global observance raising awareness of cancer prevention, early detection, and support.',
    },
    relatedArticleSlug: 'preventive-checkup-awareness',
  },
  {
    id: 'world-health-day',
    month: 4,
    day: 7,
    organization: 'WHO',
    title: { bn: 'বিশ্ব স্বাস্থ্য দিবস', en: 'World Health Day' },
    description: {
      bn: 'বিশ্ব স্বাস্থ্য সংস্থা (WHO)-এর প্রতিষ্ঠাবার্ষিকী উপলক্ষে প্রতি বছর ৭ এপ্রিল পালিত বৈশ্বিক স্বাস্থ্য সচেতনতা দিবস।',
      en: 'Observed annually on April 7 by the World Health Organization to spotlight global health priorities.',
    },
    relatedArticleSlug: 'healthy-daily-routine-habits',
  },
  {
    id: 'world-hand-hygiene-day',
    month: 5,
    day: 5,
    organization: 'WHO',
    title: { bn: 'বিশ্ব হাত স্বাস্থ্যবিধি দিবস', en: 'World Hand Hygiene Day' },
    description: {
      bn: 'সংক্রমণ প্রতিরোধে পরিষ্কার হাতের গুরুত্ব তুলে ধরতে প্রতি বছর ৫ মে পালিত হয়।',
      en: 'Promotes handwashing and infection prevention in healthcare and daily life every May 5.',
    },
    relatedArticleSlug: 'hand-hygiene-public-health',
  },
  {
    id: 'world-no-tobacco-day',
    month: 5,
    day: 31,
    organization: 'WHO',
    title: { bn: 'বিশ্ব তামাকমুক্ত দিবস', en: 'World No Tobacco Day' },
    description: {
      bn: 'তামাক ব্যবহারের স্বাস্থ্যঝুঁকি সম্পর্কে সচেতনতা তৈরির আন্তর্জাতিক দিবস।',
      en: 'Highlights the health risks of tobacco use and supports tobacco-free living.',
    },
    relatedArticleSlug: 'healthy-daily-routine-habits',
  },
  {
    id: 'world-blood-donor-day',
    month: 6,
    day: 14,
    organization: 'WHO',
    title: { bn: 'বিশ্ব রক্তদাতা দিবস', en: 'World Blood Donor Day' },
    description: {
      bn: 'স্বেচ্ছায় ও নিরাপদ রক্তদানের গুরুত্ব স্মরণ করতে প্রতি বছর ১৪ জুন পালিত হয়।',
      en: 'Thanks voluntary unpaid blood donors and promotes safe blood availability globally.',
    },
    relatedArticleSlug: 'preventive-checkup-awareness',
  },
  {
    id: 'world-breastfeeding-week',
    month: 8,
    day: 1,
    endDay: 7,
    organization: 'WHO / UNICEF',
    title: { bn: 'বিশ্ব মাতৃদুগ্ধ সপ্তাহ', en: 'World Breastfeeding Week' },
    description: {
      bn: 'নবজাতক ও শিশুর পুষ্টি ও সুরক্ষায় মাতৃদুগ্ধের গুরুত্ব নিয়ে ১–৭ আগস্ট পালিত সপ্তাহ।',
      en: 'Observed August 1–7 to encourage and support breastfeeding worldwide.',
    },
    relatedArticleSlug: 'balanced-nutrition-basics',
  },
  {
    id: 'world-mental-health-day',
    month: 10,
    day: 10,
    organization: 'WHO',
    title: { bn: 'বিশ্ব মানসিক স্বাস্থ্য দিবস', en: 'World Mental Health Day' },
    description: {
      bn: 'মানসিক স্বাস্থ্য নিয়ে খোলামেলা আলোচনা, সহমর্মিতা ও সচেতনতা বৃদ্ধির দিবস।',
      en: 'Global observance raising awareness and encouraging open support for mental well-being.',
    },
    relatedArticleSlug: 'healthy-daily-routine-habits',
  },
  {
    id: 'world-diabetes-day',
    month: 11,
    day: 14,
    organization: 'WHO / IDF',
    title: { bn: 'বিশ্ব ডায়াবেটিস দিবস', en: 'World Diabetes Day' },
    description: {
      bn: 'ডায়াবেটিস সম্পর্কে সচেতনতা, সুষম খাদ্যাভ্যাস ও প্রতিরোধে উৎসাহিত করার বৈশ্বিক দিবস।',
      en: 'Focuses global attention on diabetes awareness, balanced nutrition, and timely care.',
    },
    relatedArticleSlug: 'balanced-nutrition-basics',
  },
  {
    id: 'universal-health-coverage-day',
    month: 12,
    day: 12,
    organization: 'UN',
    title: {
      bn: 'আন্তর্জাতিক সর্বজনীন স্বাস্থ্য সুরক্ষা দিবস',
      en: 'Universal Health Coverage Day',
    },
    description: {
      bn: 'সকলের জন্য সহজলভ্য ও মানসম্মত স্বাস্থ্যসেবার গুরুত্ব তুলে ধরে ১২ ডিসেম্বর পালিত জাতিসংঘ দিবস।',
      en: 'United Nations observance advocating equitable access to essential healthcare for everyone.',
    },
    relatedArticleSlug: 'general-understanding-consultation',
  },
];

export const EMERGENCY_INFO = {
  hotline: '999',
  hotlineBn: '৯৯৯',
  warningSigns: {
    bn: [
      'বুকে তীব্র ব্যথা, চাপ বা বাম হাত/চোয়ালে ব্যথা ছড়িয়ে পড়া।',
      'হঠাৎ তীব্র শ্বাসকষ্ট, কথা বলতে না পারা বা ঠোঁট নীল হয়ে যাওয়া।',
      'হঠাৎ মুখ বেঁকে যাওয়া, হাত-পা দুর্বল হওয়া বা কথা জড়িয়ে যাওয়া।',
      'অজ্ঞান হয়ে যাওয়া, খিঁচুনি বা অতিরিক্ত রক্তপাত।',
      'উচ্চ জ্বরের সাথে ঘাড় শক্ত হওয়া, প্রবল বিভ্রান্তি বা শিশুর দ্রুত শ্বাস নেওয়া।',
      'বিষক্রিয়া, মারাত্মক দুর্ঘটনা বা তীব্র অ্যালার্জিক প্রতিক্রিয়া।',
    ],
    en: [
      'Severe chest pain, pressure, or pain spreading to the arm or jaw.',
      'Sudden severe shortness of breath, difficulty speaking, or bluish lips.',
      'Sudden facial drooping, arm/leg weakness, or slurred speech.',
      'Loss of consciousness, seizures, or uncontrolled bleeding.',
      'High fever with stiff neck, severe confusion, or rapid breathing in a child.',
      'Suspected poisoning, serious injury, or severe allergic reaction.',
    ],
  },
  actionSteps: {
    bn: [
      'জরুরি লক্ষণ দেখা দিলে কখনোই চেম্বারের সময়সূচি বা অনলাইন উত্তরের অপেক্ষা করবেন না।',
      'তাৎক্ষণিকভাবে বাংলাদেশের জাতীয় জরুরি সেবা ৯৯৯-এ কল করুন অথবা নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।',
      'সম্ভব হলে রোগীর সাথে একজন প্রাপ্তবয়স্ক সঙ্গী রাখুন এবং বর্তমান ওষুধের তথ্য সাথে নিন।',
    ],
    en: [
      'Never wait for a scheduled chamber slot or online message reply during an emergency.',
      'Call Bangladesh National Emergency Service 999 or go straight to the nearest hospital emergency department.',
      'Accompany the patient if safe and bring information about any current medications.',
    ],
  },
} as const;

export const FEEDBACK_CATEGORIES: Array<{
  id: FeedbackCategory;
  label: LocalizedText;
}> = [
  { id: 'general', label: { bn: 'সাধারণ মতামত', en: 'General Feedback' } },
  { id: 'suggestion', label: { bn: 'উন্নয়নের পরামর্শ', en: 'Website Suggestion' } },
  { id: 'bug', label: { bn: 'কারিগরি সমস্যা', en: 'Technical Issue' } },
  { id: 'question', label: { bn: 'সাধারণ প্রশ্ন', en: 'General Question' } },
];
