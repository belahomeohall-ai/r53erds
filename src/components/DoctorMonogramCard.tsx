import { Leaf } from 'lucide-react';
import { DOCTOR_PROFILE, INSTITUTION_INFO } from '../data/siteContent';
import type { Language } from '../types/site';

interface DoctorMonogramCardProps {
  lang: Language;
  compact?: boolean;
}

export function DoctorMonogramCard({ lang, compact = false }: DoctorMonogramCardProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-xl bg-gradient-to-b from-[#0E4D37] to-[#083022] text-white overflow-hidden ${
        compact ? 'p-8 sm:p-10 min-h-[260px]' : 'p-10 sm:p-12 min-h-[340px]'
      }`}
    >
      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/25 bg-white/10 flex items-center justify-center mb-6">
        <span className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          {DOCTOR_PROFILE.initials[lang]}
        </span>
      </div>

      <p className="font-editorial text-xl sm:text-2xl font-semibold text-white text-center">
        {DOCTOR_PROFILE.name[lang]}
      </p>
      <p className="mt-1.5 text-sm text-[#CDE0D4] text-center">
        {DOCTOR_PROFILE.qualifications[0].code} · B.S.S. (Honours) · M.S.S. (Economics)
      </p>

      <div className="mt-6 pt-5 border-t border-white/15 flex items-center gap-2 text-xs text-[#C2D8CA]">
        <Leaf className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
        <span>{INSTITUTION_INFO.name[lang]}</span>
      </div>
    </div>
  );
}
