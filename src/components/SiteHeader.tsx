import {
  ChevronDown,
  Globe,
  Menu,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { INSTITUTION_INFO, NAV_LINKS } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface SiteHeaderProps {
  lang: Language;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onToggleLanguage: () => void;
  onOpenSearch: () => void;
  onOpenAccessibility: () => void;
}

const EXPLORE_ITEMS: Array<{ route: PageRoute; label: { bn: string; en: string } }> = [
  { route: 'education', label: { bn: 'স্বাস্থ্য শিক্ষা কেন্দ্র', en: 'Health Education' } },
  { route: 'resources', label: { bn: 'রোগী সহায়িকা ও চেকলিস্ট', en: 'Patient Resources' } },
  { route: 'calendar', label: { bn: 'স্বাস্থ্য সচেতনতা ক্যালেন্ডার', en: 'Awareness Calendar' } },
  { route: 'news', label: { bn: 'সংবাদ ও ঘোষণা (নমুনা)', en: 'News & Updates (Demo)' } },
  { route: 'policy', label: { bn: 'পরামর্শ ও সেবার নীতিমালা', en: 'Consultation Policy' } },
  { route: 'faq', label: { bn: 'সাধারণ জিজ্ঞাসা', en: 'FAQ' } },
  { route: 'contact', label: { bn: 'যোগাযোগ ও ঠিকানা', en: 'Contact & Location' } },
  { route: 'emergency', label: { bn: 'জরুরি তথ্য (৯৯৯)', en: 'Emergency Info (999)' } },
  { route: 'feedback', label: { bn: 'ওয়েবসাইট মতামত', en: 'Website Feedback' } },
];

const EXPLORE_ROUTES = new Set<PageRoute>(EXPLORE_ITEMS.map((item) => item.route));

export function SiteHeader({
  lang,
  currentRoute,
  onNavigate,
  onToggleLanguage,
  onOpenSearch,
  onOpenAccessibility,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!exploreOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExploreOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [exploreOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMenuOpen(false);
    setExploreOpen(false);
    onNavigate(route);
  };

  const isExploreActive = EXPLORE_ROUTES.has(currentRoute);

  return (
    <header
      className={`no-print sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#0D1713]/95 backdrop-blur-md border-b border-[#DCE7E0] dark:border-[#243B30]'
          : 'bg-white dark:bg-[#0D1713] border-b border-[#E8EFEA] dark:border-[#1E3128]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-6">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#0E4D37] dark:text-[#CBE3D4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E4D37] rounded-sm"
        >
          {INSTITUTION_INFO.name[lang]}
        </a>

        <nav
          aria-label={lang === 'bn' ? 'প্রধান মেনু' : 'Main Navigation'}
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_LINKS.filter((item) => item.route !== 'policy').map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#/${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E4D37] ${
                  isActive
                    ? 'border-[#0E4D37] dark:border-[#7FE0AF] text-[#0E4D37] dark:text-white'
                    : 'border-transparent text-[#3B4841] dark:text-[#BDD0C5] hover:text-[#0E4D37] dark:hover:text-white hover:border-[#C2DEC9] dark:hover:border-[#39634F]'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setExploreOpen((open) => !open)}
              aria-expanded={exploreOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E4D37] ${
                isExploreActive || exploreOpen
                  ? 'border-[#0E4D37] dark:border-[#7FE0AF] text-[#0E4D37] dark:text-white'
                  : 'border-transparent text-[#3B4841] dark:text-[#BDD0C5] hover:text-[#0E4D37] dark:hover:text-white hover:border-[#C2DEC9] dark:hover:border-[#39634F]'
              }`}
            >
              <span>{lang === 'bn' ? 'আরও ও জ্ঞানকোষ' : 'Resources'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  exploreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {exploreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-64 bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl shadow-xl py-2 z-50"
              >
                {EXPLORE_ITEMS.map((item) => {
                  const active = currentRoute === item.route;
                  const isEmergency = item.route === 'emergency';
                  return (
                    <a
                      key={item.route}
                      role="menuitem"
                      href={`#/${item.route}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.route);
                      }}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        active
                          ? 'bg-[#EFF6F2] dark:bg-[#1C3328] text-[#0E4D37] dark:text-white font-semibold'
                          : isEmergency
                            ? 'text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 font-medium'
                            : 'text-[#2B3731] dark:text-[#CBD9D1] hover:bg-[#F7FAF8] dark:hover:bg-[#182921] hover:text-[#0E4D37] dark:hover:text-white'
                      }`}
                    >
                      {item.label[lang]}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={
              lang === 'bn'
                ? 'ওয়েবসাইটে অনুসন্ধান করুন (Ctrl+K)'
                : 'Search website (Ctrl+K)'
            }
            title={lang === 'bn' ? 'অনুসন্ধান (Ctrl+K)' : 'Search (Ctrl+K)'}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md text-[#3B4841] dark:text-[#CBD9D1] hover:bg-[#EFF6F2] dark:hover:bg-[#1A2F25] hover:text-[#0E4D37] dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D37]"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.85} />
          </button>

          <button
            type="button"
            onClick={onOpenAccessibility}
            aria-label={
              lang === 'bn'
                ? 'থিম ও পড়ার সুবিধা পরিবর্তন করুন'
                : 'Open theme and accessibility settings'
            }
            title={lang === 'bn' ? 'থিম ও অ্যাক্সেসিবিলিটি' : 'Display & Accessibility'}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md text-[#3B4841] dark:text-[#CBD9D1] hover:bg-[#EFF6F2] dark:hover:bg-[#1A2F25] hover:text-[#0E4D37] dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D37]"
          >
            <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={1.85} />
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={
              lang === 'bn' ? 'Switch language to English' : 'ভাষা বাংলায় পরিবর্তন করুন'
            }
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#1A2F25] hover:bg-[#E0EFE6] dark:hover:bg-[#234032] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D37]"
          >
            <Globe className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
          </button>

          <a
            href="#/appointment"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('appointment');
            }}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D37]"
          >
            {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট' : 'Appointment'}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              menuOpen
                ? lang === 'bn'
                  ? 'মেনু বন্ধ করুন'
                  : 'Close menu'
                : lang === 'bn'
                  ? 'মেনু খুলুন'
                  : 'Open menu'
            }
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md text-[#1E2421] dark:text-[#E5EEE8] hover:bg-[#EFF6F2] dark:hover:bg-[#1A2F25] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4D37]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label={lang === 'bn' ? 'মোবাইল মেনু' : 'Mobile Navigation'}
          className="lg:hidden border-t border-[#DCE7E0] dark:border-[#243B30] bg-white dark:bg-[#0F1B16] px-4 py-4 max-h-[80vh] overflow-y-auto"
        >
          <div className="space-y-5">
            <div>
              <p className="px-3 mb-1.5 text-xs font-semibold text-[#4D5B53] dark:text-[#8DA598]">
                {lang === 'bn' ? 'প্রধান পাতাসমূহ' : 'Main Pages'}
              </p>
              <div className="flex flex-col space-y-0.5">
                {[
                  { route: 'home' as PageRoute, label: { bn: 'মূল পাতা', en: 'Home' } },
                  { route: 'appointment' as PageRoute, label: { bn: 'অনলাইন অ্যাপয়েন্টমেন্ট', en: 'Online Appointment' } },
                  ...NAV_LINKS,
                  { route: 'contact' as PageRoute, label: { bn: 'যোগাযোগ ও ঠিকানা', en: 'Contact' } },
                ].map((item) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <a
                      key={item.route}
                      href={`#/${item.route === 'home' ? '' : item.route}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.route);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EFF6F2] dark:bg-[#1C3328] text-[#0E4D37] dark:text-white'
                          : 'text-[#1E2421] dark:text-[#DCE8E0] hover:bg-[#F7FAF8] dark:hover:bg-[#182921]'
                      }`}
                    >
                      {item.label[lang]}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-[#DCE7E0] dark:border-[#243B30]">
              <p className="px-3 mb-1.5 text-xs font-semibold text-[#4D5B53] dark:text-[#8DA598]">
                {lang === 'bn' ? 'জ্ঞানকোষ ও সহায়তা' : 'Resources & Support'}
              </p>
              <div className="flex flex-col space-y-0.5">
                {EXPLORE_ITEMS.filter((item) => item.route !== 'policy').map((item) => {
                  const isActive = currentRoute === item.route;
                  const isEmergency = item.route === 'emergency';
                  return (
                    <a
                      key={item.route}
                      href={`#/${item.route}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.route);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EFF6F2] dark:bg-[#1C3328] text-[#0E4D37] dark:text-white'
                          : isEmergency
                            ? 'text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30'
                            : 'text-[#1E2421] dark:text-[#DCE8E0] hover:bg-[#F7FAF8] dark:hover:bg-[#182921]'
                      }`}
                    >
                      {item.label[lang]}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
