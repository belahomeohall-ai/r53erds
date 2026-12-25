import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEMO_ANNOUNCEMENTS,
  EMERGENCY_INFO,
  HEALTH_ARTICLES,
  HEALTH_AWARENESS_DAYS,
  PATIENT_RESOURCES,
} from '../data/expansionContent';
import {
  DOCTOR_PROFILE,
  FAQ_ITEMS,
  INSTITUTION_INFO,
  SERVICES_LIST,
} from '../data/siteContent';
import {
  buildHashForRoute,
  getPageMeta,
  parseRouteDetails,
  parseRouteFromHash,
} from './routing';

test('parseRouteFromHash and parseRouteDetails resolve valid routes, articles, and 404', () => {
  assert.equal(parseRouteFromHash(''), 'home');
  assert.equal(parseRouteFromHash('#/'), 'home');
  assert.equal(parseRouteFromHash('#/doctor'), 'doctor');
  assert.equal(parseRouteFromHash('#/SERVICES'), 'services');
  assert.equal(parseRouteFromHash('#/education'), 'education');
  assert.equal(parseRouteFromHash('#/emergency'), 'emergency');
  assert.equal(parseRouteFromHash('#/unknown-page'), 'not-found');

  const firstSlug = HEALTH_ARTICLES[0].slug;
  assert.deepEqual(parseRouteDetails(`#/education/${firstSlug}`), {
    route: 'education',
    articleSlug: firstSlug,
  });
  assert.deepEqual(parseRouteDetails('#/education/does-not-exist'), {
    route: 'not-found',
  });
});

test('buildHashForRoute creates canonical hashes including article slugs', () => {
  assert.equal(buildHashForRoute('home'), '#/');
  assert.equal(buildHashForRoute('policy'), '#/policy');
  assert.equal(buildHashForRoute('contact'), '#/contact');
  assert.equal(
    buildHashForRoute('education', HEALTH_ARTICLES[0].slug),
    `#/education/${HEALTH_ARTICLES[0].slug}`,
  );
  assert.equal(buildHashForRoute('not-found'), '#/');
});

test('getPageMeta returns bilingual titles and descriptions including articles and new pages', () => {
  const bnMeta = getPageMeta('doctor', 'bn');
  const enMeta = getPageMeta('doctor', 'en');
  assert.match(bnMeta.title, /তওসীফ ইয়াসির/);
  assert.match(enMeta.title, /Dr\. Tousif Yasir/);
  assert.ok(bnMeta.description.length > 10);
  assert.ok(enMeta.description.length > 10);

  const emergencyMeta = getPageMeta('emergency', 'en');
  assert.match(emergencyMeta.title, /999/);

  const article = HEALTH_ARTICLES[0];
  const articleMeta = getPageMeta('education', 'en', article.slug);
  assert.ok(articleMeta.title.includes(article.title.en));
});

test('institutional and expansion data preserve exact geography and transparency without banned spellings', () => {
  assert.equal(INSTITUTION_INFO.address.village.bn, 'চকবহরম');
  assert.equal(INSTITUTION_INFO.address.village.en, 'Chakbohorom');
  assert.equal(SERVICES_LIST.length, 8);
  assert.equal(FAQ_ITEMS.length, 6);
  assert.equal(DOCTOR_PROFILE.qualifications.length, 3);
  assert.ok(DEMO_ANNOUNCEMENTS.every((item) => item.isDemo === true));
  assert.equal(EMERGENCY_INFO.hotline, '999');

  const serialized = JSON.stringify({
    INSTITUTION_INFO,
    DOCTOR_PROFILE,
    SERVICES_LIST,
    FAQ_ITEMS,
    HEALTH_ARTICLES,
    PATIENT_RESOURCES,
    DEMO_ANNOUNCEMENTS,
    HEALTH_AWARENESS_DAYS,
    EMERGENCY_INFO,
  });

  assert.equal(serialized.includes('চকবাহরাম'), false);
  assert.equal(serialized.includes('Chalkbahram'), false);
  assert.equal(serialized.includes('Chattogram'), false);
  assert.equal(serialized.includes('Savar'), false);
});
