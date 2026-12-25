import assert from 'node:assert/strict';
import test from 'node:test';
import {
  findSlotById,
  formatAppointmentSlipText,
  generateAppointmentRef,
  getWeekdaySessions,
  isPastIsoDate,
  sanitizeAppointmentRecords,
  validateAppointmentForm,
} from './appointment';

test('getWeekdaySessions returns real chamber schedules for weekdays vs weekends', () => {
  // 2026-12-28 is Monday (weekday) -> Afternoon & Evening only
  const mondaySessions = getWeekdaySessions('2026-12-28');
  assert.deepEqual(
    mondaySessions.map((g) => g.id),
    ['afternoon', 'evening'],
  );

  // 2026-12-25 is Friday (weekend) -> Morning + Afternoon + Evening
  const fridaySessions = getWeekdaySessions('2026-12-25');
  assert.deepEqual(
    fridaySessions.map((g) => g.id),
    ['morning', 'afternoon', 'evening'],
  );

  // Invalid date returns empty
  assert.deepEqual(getWeekdaySessions('2026-02-31'), []);
  assert.ok(findSlotById('2026-12-25', '08:00'));
  assert.equal(findSlotById('2026-12-28', '08:00'), undefined);
});

test('isPastIsoDate and validateAppointmentForm enforce valid dates, slots, and patient inputs', () => {
  assert.equal(isPastIsoDate('2026-12-24', '2026-12-25'), true);
  assert.equal(isPastIsoDate('2026-12-25', '2026-12-25'), false);

  const errors = validateAppointmentForm(
    {
      mode: 'online',
      visitType: 'first',
      date: '2026-12-24',
      slotId: '08:00',
      fullName: 'A',
      phone: '123',
      age: '150',
      email: 'bad-email',
      location: '',
      note: '',
    },
    'en',
    '2026-12-25',
  );

  assert.ok(errors.date);
  assert.ok(errors.slotId);
  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.age);
  assert.ok(errors.email);

  const valid = validateAppointmentForm(
    {
      mode: 'online',
      visitType: 'followup',
      date: '2026-12-26', // Saturday
      slotId: '09:30',
      fullName: 'Sadia Islam',
      phone: '01762925095',
      age: '28',
      email: 'sadia@example.com',
      location: 'Chapainawabganj',
      note: 'Online follow-up request',
    },
    'en',
    '2026-12-25',
  );
  assert.deepEqual(valid, {});
});

test('generateAppointmentRef, formatAppointmentSlipText, and sanitizeAppointmentRecords behave safely', () => {
  const ref = generateAppointmentRef('2026-12-26', 'AB12');
  assert.equal(ref, 'BHH-20261226-AB12');

  const slipBn = formatAppointmentSlipText(
    {
      refCode: ref,
      createdAtIso: '2026-12-25T12:00:00Z',
      mode: 'online',
      visitType: 'first',
      date: '2026-12-26',
      slotId: '09:30',
      slotLabel: { bn: 'সকাল ৯:৩০', en: '9:30 AM' },
      fullName: 'সাদিয়া ইসলাম',
      phone: '01762925095',
      age: '28',
      email: '',
      location: 'চাঁপাইনবাবগঞ্জ',
      note: '',
      status: 'ready',
    },
    'bn',
  );
  assert.match(slipBn, /BHH-20261226-AB12/);
  assert.match(slipBn, /অনলাইন পরামর্শ/);
  assert.match(slipBn, /বিনামূল্যে/);
  assert.match(slipBn, /চূড়ান্ত নয়/);

  const cleaned = sanitizeAppointmentRecords([
    null,
    { bad: true },
    {
      refCode: ref,
      date: '2026-12-26',
      slotId: '09:30',
      slotLabel: { bn: 'সকাল ৯:৩০', en: '9:30 AM' },
      fullName: 'Sadia',
      phone: '01762925095',
      status: 'sent',
    },
  ]);
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].status, 'sent');
  assert.equal(cleaned[0].mode, 'chamber');
});
