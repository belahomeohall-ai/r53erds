import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PageIntro } from '../components/PageIntro';
import { SharePrintBar } from '../components/SharePrintBar';
import { ARTICLE_CATEGORIES, HEALTH_ARTICLES } from '../data/expansionContent';
import { INSTITUTION_INFO } from '../data/siteContent';
import type { ArticleCategory, Language, PageRoute } from '../types/site';
import { buildHashForRoute } from '../utils/routing';

interface EducationPageProps {
  lang: Language;
  articleSlug?: string;
  recentSlugs: string[];
  onRecordRecent: (slug: string) => void;
  onNavigate: (route: PageRoute, articleSlug?: string) => void;
}

export function EducationPage({
  lang,
  articleSlug,
  recentSlugs,
  onRecordRecent,
  onNavigate,
}: EducationPageProps) {
  const [category, setCategory] = useState<'all' | ArticleCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const activeArticle = useMemo(
    () => (articleSlug ? HEALTH_ARTICLES.find((a) => a.slug === articleSlug) : undefined),
    [articleSlug],
  );

  useEffect(() => {
    if (activeArticle) {
      onRecordRecent(activeArticle.slug);
    }
  }, [activeArticle, onRecordRecent]);

  const filteredArticles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return HEALTH_ARTICLES.filter((article) => {
      const catMatch = category === 'all' || article.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${article.title.bn} ${article.title.en} ${article.summary.bn} ${article.summary.en}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, searchTerm]);

  const recentArticles = useMemo(
    () =>
      recentSlugs
        .map((slug) => HEALTH_ARTICLES.find((a) => a.slug === slug))
        .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [recentSlugs],
  );

  if (activeArticle) {
    const related = activeArticle.relatedSlugs
      .map((s) => HEALTH_ARTICLES.find((a) => a.slug === s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));

    const categoryLabel = ARTICLE_CATEGORIES.find(
      (c) => c.id === activeArticle.category,
    )?.label[lang];

    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}${buildHashForRoute('education', activeArticle.slug)}`
        : '';

    return (
      <div>
        <div className="print-only-header hidden">
          <p className="font-semibold text-[#0E4D37]">
            {INSTITUTION_INFO.name.bn} ({INSTITUTION_INFO.name.en})
          </p>
          <p className="text-xs text-[#4D5B53]">
            {INSTITUTION_INFO.address.shortLine[lang]} · {INSTITUTION_INFO.phoneDisplayIntl}
          </p>
        </div>

        <PageIntro
          lang={lang}
          kicker={categoryLabel ?? (lang === 'bn' ? 'স্বাস্থ্য শিক্ষা' : 'Health Education')}
          title={activeArticle.title[lang]}
          subtitle={activeArticle.summary[lang]}
          onNavigate={onNavigate}
        />

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE7E0] dark:border-[#243B30]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#4D5B53] dark:text-[#A4B9AD]">
              <a
                href="#/education"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('education');
                }}
                className="no-print inline-flex items-center gap-1 font-medium text-[#0E4D37] dark:text-[#9FD3B6] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'bn' ? 'সব লেখা' : 'All Articles'}</span>
              </a>
              <span aria-hidden="true" className="no-print">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="w-4 h-4" />
                {activeArticle.publishedDate}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="w-4 h-4" />
                {lang === 'bn'
                  ? `${activeArticle.readMinutes} মিনিট পাঠ`
                  : `${activeArticle.readMinutes} min read`}
              </span>
            </div>

            <SharePrintBar
              lang={lang}
              title={activeArticle.title[lang]}
              shareUrl={shareUrl}
            />
          </div>

          <div className="space-y-8">
            {activeArticle.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
                  {section.heading[lang]}
                </h2>
                <p className="text-base leading-[1.85] text-[#35413B] dark:text-[#CFDCD5] max-w-prose">
                  {section.body[lang]}
                </p>
                {section.bullets && (
                  <ul className="list-disc pl-6 space-y-2 text-base leading-relaxed text-[#35413B] dark:text-[#CFDCD5] max-w-prose">
                    {section.bullets[lang].map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#F7FAF8] dark:bg-[#15241D] border border-[#DCE7E0] dark:border-[#243B30]">
            <p className="text-xs sm:text-sm leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD]">
              <strong className="text-[#1E2421] dark:text-white mr-1.5">
                {lang === 'bn' ? 'সচেতনতামূলক নোট:' : 'Educational Note:'}
              </strong>
              {activeArticle.disclaimerNote[lang]}
            </p>
          </div>

          {related.length > 0 && (
            <div className="no-print pt-6 border-t border-[#DCE7E0] dark:border-[#243B30] space-y-4">
              <h2 className="text-lg font-semibold text-[#1E2421] dark:text-white">
                {lang === 'bn' ? 'সম্পর্কিত অন্যান্য লেখা' : 'Related Articles'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <a
                    key={item.slug}
                    href={buildHashForRoute('education', item.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('education', item.slug);
                    }}
                    className="p-5 rounded-xl bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] hover:border-[#0E4D37] dark:hover:border-[#6EA888] transition-colors space-y-1.5"
                  >
                    <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] tabular-nums">
                      {item.publishedDate} ·{' '}
                      {lang === 'bn' ? `${item.readMinutes} মিনিট` : `${item.readMinutes} min`}
                    </p>
                    <p className="font-semibold text-[#1E2421] dark:text-white">
                      {item.title[lang]}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    );
  }

  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'স্বাস্থ্য শিক্ষা' : 'Health Education'}
        title={lang === 'bn' ? 'স্বাস্থ্য শিক্ষা কেন্দ্র' : 'Health Education Center'}
        subtitle={
          lang === 'bn'
            ? 'মৌসুমি ও শীতকালীন স্বাস্থ্য, পুষ্টি, সুস্থ জীবনযাপন এবং জনস্বাস্থ্য সচেতনতা বিষয়ক সাধারণ শিক্ষামূলক লেখা।'
            : 'General educational articles on seasonal care, winter awareness, nutrition, healthy routines, and public health.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        {/* Search & Category Controls */}
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#4D5B53] dark:text-[#9CB3A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                lang === 'bn' ? 'বিষয় বা শিরোনাম খুঁজুন...' : 'Search articles by topic...'
              }
              aria-label={lang === 'bn' ? 'লেখা অনুসন্ধান' : 'Search articles'}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#C9D8CE] dark:border-[#2C4438] bg-white dark:bg-[#111D18] text-[#1E2421] dark:text-white focus:outline-none focus:border-[#0E4D37]"
            />
          </div>

          <div
            role="group"
            aria-label={lang === 'bn' ? 'লেখার বিভাগ' : 'Article categories'}
            className="flex flex-wrap gap-1.5"
          >
            {ARTICLE_CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0E4D37] text-white dark:bg-[#2E9169]'
                      : 'bg-[#EFF6F2] dark:bg-[#172B22] text-[#3B4841] dark:text-[#B5C8BD] hover:text-[#0E4D37] dark:hover:text-white'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Recently Viewed */}
        {recentArticles.length > 0 && !searchTerm.trim() && category === 'all' && (
          <div className="p-5 rounded-xl bg-[#F7FAF8] dark:bg-[#15241D] border border-[#DCE7E0] dark:border-[#243B30] space-y-3">
            <p className="text-xs font-semibold text-[#1F7A56] dark:text-[#86CFA7]">
              {lang === 'bn' ? 'সম্প্রতি দেখা লেখা (আপনার ব্রাউজারে সংরক্ষিত)' : 'Recently Viewed Articles'}
            </p>
            <div className="flex flex-wrap gap-2">
              {recentArticles.map((art) => (
                <a
                  key={art.slug}
                  href={buildHashForRoute('education', art.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('education', art.slug);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-md text-[#1E2421] dark:text-[#EEF4F0] hover:border-[#0E4D37]"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#0E4D37] dark:text-[#86CFA7]" />
                  <span>{art.title[lang]}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Article Grid */}
        {filteredArticles.length === 0 ? (
          <div className="p-10 text-center rounded-xl border border-[#DCE7E0] dark:border-[#243B30] bg-white dark:bg-[#111D18] space-y-2">
            <p className="text-base font-medium text-[#1E2421] dark:text-white">
              {lang === 'bn'
                ? 'এই অনুসন্ধানে কোনো লেখা পাওয়া যায়নি।'
                : 'No articles matched your filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setCategory('all');
              }}
              className="text-sm font-medium text-[#0E4D37] dark:text-[#9FD3B6] hover:underline cursor-pointer"
            >
              {lang === 'bn' ? 'সব লেখা দেখান' : 'Reset filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => {
              const catLabel = ARTICLE_CATEGORIES.find(
                (c) => c.id === article.category,
              )?.label[lang];
              return (
                <article
                  key={article.slug}
                  className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] hover:border-[#8AB69C] rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                      {catLabel} · <span className="tabular-nums">{article.publishedDate}</span>
                    </p>
                    <h2 className="text-lg font-semibold text-[#1E2421] dark:text-white leading-snug">
                      {article.title[lang]}
                    </h2>
                    <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                      {article.summary[lang]}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#DCE7E0] dark:border-[#243B30]">
                    <span className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] tabular-nums">
                      {lang === 'bn'
                        ? `${article.readMinutes} মিনিট পাঠ`
                        : `${article.readMinutes} min read`}
                    </span>
                    <a
                      href={buildHashForRoute('education', article.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('education', article.slug);
                      }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#0E4D37] dark:text-[#9FD3B6] hover:underline"
                    >
                      <span>{lang === 'bn' ? 'পড়ুন' : 'Read'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
