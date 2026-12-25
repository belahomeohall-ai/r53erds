import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { SharePrintBar } from '../components/SharePrintBar';
import { INSTITUTION_INFO, VISITING_SCHEDULE } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface HoursPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function HoursPage({ lang, onNavigate }: HoursPageProps) {
  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'সময়সূচি' : 'Visiting Hours'}
        title={lang === 'bn' ? 'চেম্বার দেখার সময়সূচি' : 'Chamber Visiting Hours'}
        subtitle={
          lang === 'bn'
            ? 'সপ্তাহের সাত দিন নির্ধারিত সেশনে সরাসরি পরামর্শের সুযোগ রয়েছে।'
            : 'Weekly chamber consultation schedule for weekdays and weekends.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-10">
        <div className="print-only-header hidden">
          <p className="text-lg font-semibold text-black">
            {INSTITUTION_INFO.name.bn} ({INSTITUTION_INFO.name.en})
          </p>
          <p className="text-sm text-gray-700">{INSTITUTION_INFO.address.fullLine[lang]}</p>
          <p className="text-sm text-gray-700 tabular-nums">
            {INSTITUTION_INFO.phoneDisplayIntl} · {INSTITUTION_INFO.officialEmail}
          </p>
        </div>

        <div className="flex justify-end">
          <SharePrintBar
            lang={lang}
            title={
              lang === 'bn'
                ? 'চেম্বার সময়সূচি — বেলা হোমিও হল'
                : 'Visiting Hours — Bela Homeo Hall'
            }
            printLabel={lang === 'bn' ? 'সময়সূচি প্রিন্ট (A4)' : 'Print Schedule (A4)'}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VISITING_SCHEDULE.map((block) => (
            <div
              key={block.id}
              className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-7 sm:p-9 space-y-6"
            >
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                  {block.subtitle[lang]}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E2421] dark:text-white">
                  {block.title[lang]}
                </h2>
              </div>

              <div className="divide-y divide-[#DCE7E0] dark:divide-[#243B30] border-t border-[#DCE7E0] dark:border-[#243B30]">
                {block.sessions.map((session) => (
                  <div
                    key={session.time.en}
                    className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <span className="text-sm font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                      {session.label[lang]}
                    </span>
                    <span className="inline-flex items-center gap-2 text-lg font-semibold text-[#0E4D37] dark:text-[#86CFA7] tabular-nums">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{session.time[lang]}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full-width Weekly Summary Table */}
        <div className="bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-8 overflow-x-auto">
          <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white mb-5">
            {lang === 'bn' ? 'সাপ্তাহিক সময়সারণি' : 'Weekly Timetable'}
          </h2>
          <table className="w-full text-left border-collapse text-sm sm:text-base min-w-[460px]">
            <thead>
              <tr className="border-b border-[#C9D8CE] dark:border-[#2C4438] text-[#4D5B53] dark:text-[#A4B9AD]">
                <th className="py-3 pr-4 font-semibold">
                  {lang === 'bn' ? 'দিন' : 'Day'}
                </th>
                <th className="py-3 px-4 font-semibold">
                  {lang === 'bn' ? 'সকাল সেশন' : 'Morning Session'}
                </th>
                <th className="py-3 pl-4 font-semibold">
                  {lang === 'bn' ? 'বিকেল ও রাত সেশন' : 'Afternoon & Evening'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE7E0] dark:divide-[#243B30] tabular-nums text-[#1E2421] dark:text-[#EEF4F0]">
              {(lang === 'bn'
                ? [
                    ['রবিবার', '—', 'বিকেল ৪টা – রাত ১০টা'],
                    ['সোমবার', '—', 'বিকেল ৪টা – রাত ১০টা'],
                    ['মঙ্গলবার', '—', 'বিকেল ৪টা – রাত ১০টা'],
                    ['বুধবার', '—', 'বিকেল ৪টা – রাত ১০টা'],
                    ['বৃহস্পতিবার', '—', 'বিকেল ৪টা – রাত ১০টা'],
                    ['শুক্রবার', 'সকাল ৭টা – দুপুর ১২টা', 'বিকেল ৪টা – রাত ১০টা'],
                    ['শনিবার', 'সকাল ৭টা – দুপুর ১২টা', 'বিকেল ৪টা – রাত ১০টা'],
                  ]
                : [
                    ['Sunday', '—', '4:00 PM – 10:00 PM'],
                    ['Monday', '—', '4:00 PM – 10:00 PM'],
                    ['Tuesday', '—', '4:00 PM – 10:00 PM'],
                    ['Wednesday', '—', '4:00 PM – 10:00 PM'],
                    ['Thursday', '—', '4:00 PM – 10:00 PM'],
                    ['Friday', '7:00 AM – 12:00 PM', '4:00 PM – 10:00 PM'],
                    ['Saturday', '7:00 AM – 12:00 PM', '4:00 PM – 10:00 PM'],
                  ]
              ).map(([day, morning, evening]) => (
                <tr key={day}>
                  <td className="py-3 pr-4 font-medium">{day}</td>
                  <td className="py-3 px-4 text-[#4D5B53] dark:text-[#A4B9AD]">{morning}</td>
                  <td className="py-3 pl-4 text-[#0E4D37] dark:text-[#86CFA7] font-medium">
                    {evening}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Location & Quick Contact */}
        <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-[#0E4D37] dark:text-[#86CFA7] font-semibold">
              <MapPin className="w-5 h-5 shrink-0" />
              <span>{lang === 'bn' ? 'চেম্বারের অবস্থান' : 'Chamber Location'}</span>
            </div>
            <p className="text-base text-[#1E2421] dark:text-[#EEF4F0] leading-relaxed">
              {INSTITUTION_INFO.address.fullLine[lang]}
            </p>
            <p className="text-sm text-[#4D5B53] dark:text-[#A4B9AD]">
              {lang === 'bn'
                ? 'আসার আগে প্রয়োজনে ফোনে সময় নিশ্চিত করে নিতে পারেন।'
                : 'You may call ahead if you wish to check availability before visiting.'}
            </p>
          </div>
          <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={INSTITUTION_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors min-h-[44px]"
            >
              <Phone className="w-4 h-4" />
              <span>{lang === 'bn' ? 'কল করুন' : 'Call Now'}</span>
            </a>
            <a
              href={INSTITUTION_INFO.openStreetMapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#1A2F25] hover:bg-[#E0EFE6] dark:hover:bg-[#234032] rounded-md transition-colors min-h-[44px]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{lang === 'bn' ? 'মানচিত্রে দেখুন' : 'Open Map'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
