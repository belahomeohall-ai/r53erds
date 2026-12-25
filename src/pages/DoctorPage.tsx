import { Clock, Mail, Phone } from 'lucide-react';
import { DoctorMonogramCard } from '../components/DoctorMonogramCard';
import { PageIntro } from '../components/PageIntro';
import { DOCTOR_PROFILE, VISITING_SCHEDULE } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface DoctorPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function DoctorPage({ lang, onNavigate }: DoctorPageProps) {
  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'আমাদের চিকিৎসক' : 'Our Doctor'}
        title={DOCTOR_PROFILE.name[lang]}
        subtitle={DOCTOR_PROFILE.role[lang]}
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <DoctorMonogramCard lang={lang} />

            <div className="bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#1E2421] dark:text-white">
                {lang === 'bn' ? 'চিকিৎসকের যোগাযোগ তথ্য' : 'Doctor Contact Details'}
              </h2>
              <div className="space-y-3 text-sm">
                <a
                  href={DOCTOR_PROFILE.mobileHref}
                  className="flex items-center gap-2.5 text-[#0E4D37] dark:text-[#86CFA7] font-medium hover:underline tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{DOCTOR_PROFILE.mobile}</span>
                </a>
                <a
                  href={`mailto:${DOCTOR_PROFILE.email}`}
                  className="flex items-center gap-2.5 text-[#0E4D37] dark:text-[#86CFA7] font-medium hover:underline break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{DOCTOR_PROFILE.email}</span>
                </a>
              </div>
              <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] leading-relaxed pt-2 border-t border-[#DCE7E0] dark:border-[#243B30]">
                {lang === 'bn'
                  ? 'এখানে কেবল প্রদত্ত অফিশিয়াল তথ্য ও শিক্ষাগত যোগ্যতা উল্লেখ করা হয়েছে। কোনো কৃত্রিম ছবি ব্যবহার করা হয়নি।'
                  : 'Only verified academic qualifications and contact details are displayed here. No artificial portrait is presented as the real doctor.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E2421] dark:text-white">
                {lang === 'bn' ? 'পেশাগত পরিচিতি' : 'Professional Introduction'}
              </h2>
              <p className="text-base leading-[1.85] text-[#35413B] dark:text-[#C8D8CE] max-w-prose">
                {DOCTOR_PROFILE.introduction[lang]}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
                {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা' : 'Academic Qualifications'}
              </h2>
              <dl className="divide-y divide-[#DCE7E0] dark:divide-[#243B30] border-y border-[#DCE7E0] dark:border-[#243B30]">
                {DOCTOR_PROFILE.qualifications.map((q) => (
                  <div
                    key={q.code}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5"
                  >
                    <dt className="text-base font-semibold text-[#0E4D37] dark:text-[#86CFA7]">
                      {q.code}
                    </dt>
                    <dd className="text-sm sm:text-base text-[#4D5B53] dark:text-[#B5C8BD]">
                      {q.detail[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
                {lang === 'bn' ? 'পরামর্শ ও সাক্ষাৎ সংক্রান্ত তথ্য' : 'Consultation Information'}
              </h2>
              <p className="text-base leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD] max-w-prose">
                {DOCTOR_PROFILE.consultationNote[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {VISITING_SCHEDULE.map((block) => (
                  <div
                    key={block.id}
                    className="bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-5 space-y-2"
                  >
                    <p className="text-sm font-semibold text-[#1E2421] dark:text-white">
                      {block.title[lang]}
                    </p>
                    {block.sessions.map((session) => (
                      <p
                        key={session.time.en}
                        className="text-sm text-[#0E4D37] dark:text-[#86CFA7] flex items-center gap-1.5 tabular-nums"
                      >
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{session.time[lang]}</span>
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#/appointment"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('appointment');
                }}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors min-h-[44px]"
              >
                {lang === 'bn'
                  ? 'অনলাইন অ্যাপয়েন্টমেন্ট নিন'
                  : 'Online Appointment'}
              </a>
              <a
                href={DOCTOR_PROFILE.mobileHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#1A2F25] hover:bg-[#E0EFE6] dark:hover:bg-[#234032] rounded-md transition-colors min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                <span>{lang === 'bn' ? 'সরাসরি কল করুন' : 'Call Now'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
