/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { BackToTopButton } from './components/BackToTopButton';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AboutPage } from './pages/AboutPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { CalendarPage } from './pages/CalendarPage';
import { ContactPage } from './pages/ContactPage';
import { DoctorPage } from './pages/DoctorPage';
import { EducationPage } from './pages/EducationPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { FaqPage } from './pages/FaqPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HomePage } from './pages/HomePage';
import { HoursPage } from './pages/HoursPage';
import { NewsPage } from './pages/NewsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PolicyPage } from './pages/PolicyPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServicesPage } from './pages/ServicesPage';
import type { AccessibilityPreferences, Language, PageRoute } from './types/site';
import {
  ACCESSIBILITY_STORAGE_KEY,
  DEFAULT_PREFERENCES,
  pushRecentArticleSlug,
  RECENT_ARTICLES_STORAGE_KEY,
  resolveEffectiveDarkMode,
  sanitizePreferences,
} from './utils/preferences';
import {
  buildHashForRoute,
  getPageMeta,
  parseRouteDetails,
  type ParsedRoute,
} from './utils/routing';

const LANGUAGE_STORAGE_KEY = 'bela-homeo-lang';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'bn') {
      return saved;
    }
  } catch {
    // Ignore storage access issues
  }
  return 'bn';
}

function readInitialPreferences(): AccessibilityPreferences {
  try {
    const raw = window.localStorage.getItem(ACCESSIBILITY_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    return sanitizePreferences(JSON.parse(raw));
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function readInitialRecentSlugs(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_ARTICLES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string').slice(0, 4)
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(readInitialLanguage);
  const [parsedRoute, setParsedRoute] = useState<ParsedRoute>(() =>
    parseRouteDetails(window.location.hash),
  );
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(
    readInitialPreferences,
  );
  const [recentSlugs, setRecentSlugs] = useState<string[]>(readInitialRecentSlugs);
  const [searchOpen, setSearchOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);

  const route = parsedRoute.route;
  const articleSlug = parsedRoute.articleSlug;

  // Hash navigation listener
  useEffect(() => {
    const onHashChange = () => {
      setParsedRoute(parseRouteDetails(window.location.hash));
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setA11yOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Persist language
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write issues
    }
  }, [lang]);

  // Apply theme & accessibility preferences on <html>
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyClasses = () => {
      const root = document.documentElement;
      const isDark = resolveEffectiveDarkMode(preferences.themeMode, mediaQuery.matches);
      root.classList.toggle('dark', isDark);
      root.classList.toggle('high-contrast', preferences.highContrast);
      root.classList.toggle('easy-reading', preferences.easyReading);
      root.classList.toggle('reduce-motion', preferences.reduceMotion);
      root.style.fontSize = `${preferences.fontScale}%`;
    };

    applyClasses();

    if (preferences.themeMode === 'system') {
      mediaQuery.addEventListener('change', applyClasses);
    }

    try {
      window.localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage write issues
    }

    return () => {
      mediaQuery.removeEventListener('change', applyClasses);
    };
  }, [preferences]);

  // Sync page title & OpenGraph/meta description
  useEffect(() => {
    const meta = getPageMeta(route, lang, articleSlug);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [route, lang, articleSlug]);

  const handleNavigate = useCallback((nextRoute: PageRoute, nextArticleSlug?: string) => {
    const nextHash = buildHashForRoute(nextRoute, nextArticleSlug);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setParsedRoute({ route: nextRoute, articleSlug: nextArticleSlug });
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));
  };

  const handleUpdatePreferences = (next: Partial<AccessibilityPreferences>) => {
    setPreferences((prev) => sanitizePreferences({ ...prev, ...next }));
  };

  const handleResetPreferences = () => {
    setPreferences(DEFAULT_PREFERENCES);
  };

  const handleRecordRecent = useCallback((slug: string) => {
    setRecentSlugs((prev) => {
      const next = pushRecentArticleSlug(prev, slug, 4);
      try {
        window.localStorage.setItem(RECENT_ARTICLES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write issues
      }
      return next;
    });
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'about':
        return <AboutPage lang={lang} onNavigate={handleNavigate} />;
      case 'doctor':
        return <DoctorPage lang={lang} onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage lang={lang} onNavigate={handleNavigate} />;
      case 'policy':
        return <PolicyPage lang={lang} onNavigate={handleNavigate} />;
      case 'hours':
        return <HoursPage lang={lang} onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage lang={lang} onNavigate={handleNavigate} />;
      case 'faq':
        return <FaqPage lang={lang} onNavigate={handleNavigate} />;
      case 'education':
        return (
          <EducationPage
            lang={lang}
            articleSlug={articleSlug}
            recentSlugs={recentSlugs}
            onRecordRecent={handleRecordRecent}
            onNavigate={handleNavigate}
          />
        );
      case 'resources':
        return <ResourcesPage lang={lang} onNavigate={handleNavigate} />;
      case 'news':
        return <NewsPage lang={lang} onNavigate={handleNavigate} />;
      case 'calendar':
        return <CalendarPage lang={lang} onNavigate={handleNavigate} />;
      case 'feedback':
        return <FeedbackPage lang={lang} onNavigate={handleNavigate} />;
      case 'emergency':
        return <EmergencyPage lang={lang} onNavigate={handleNavigate} />;
      case 'appointment':
        return <AppointmentPage lang={lang} onNavigate={handleNavigate} />;
      case 'not-found':
        return <NotFoundPage lang={lang} onNavigate={handleNavigate} />;
      case 'home':
      default:
        return <HomePage lang={lang} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0D1713] text-[#1E2421] dark:text-[#EEF4F0] transition-colors duration-150">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#0E4D37] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        {lang === 'bn' ? 'মূল বিষয়বস্তুতে যান' : 'Skip to main content'}
      </a>

      <SiteHeader
        lang={lang}
        currentRoute={route}
        onNavigate={handleNavigate}
        onToggleLanguage={handleToggleLanguage}
        onOpenSearch={() => {
          setA11yOpen(false);
          setSearchOpen(true);
        }}
        onOpenAccessibility={() => {
          setSearchOpen(false);
          setA11yOpen(true);
        }}
      />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <SiteFooter lang={lang} onNavigate={handleNavigate} />
      <BackToTopButton lang={lang} />

      <GlobalSearchModal
        open={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onSelect={handleNavigate}
      />

      <AccessibilityPanel
        open={a11yOpen}
        lang={lang}
        preferences={preferences}
        onUpdate={handleUpdatePreferences}
        onReset={handleResetPreferences}
        onClose={() => setA11yOpen(false)}
      />
    </div>
  );
}
