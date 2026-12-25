import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  formatInquiryMessage,
  isValidPhoneInput,
  validateInquiryForm,
} from './inquiry';

test('phone validation accepts valid Bangladesh numbers and rejects too-short strings', () => {
  assert.equal(isValidPhoneInput('01762925095'), true);
  assert.equal(isValidPhoneInput('+8801762925095'), true);
  assert.equal(isValidPhoneInput('017 6292 5095'), true);
  assert.equal(isValidPhoneInput('12345'), false);
  assert.equal(isValidPhoneInput(''), false);
});

test('validateInquiryForm returns localized errors and accepts preferredDate without message', () => {
  const emptyBn = validateInquiryForm(
    {
      fullName: '',
      phone: '',
      email: 'invalid-email',
      location: '',
      mode: 'chamber',
      preferredDate: '',
      preferredTime: '',
      message: '',
    },
    'bn',
  );
  assert.ok(emptyBn.fullName);
  assert.ok(emptyBn.phone);
  assert.ok(emptyBn.email);
  assert.ok(emptyBn.message);

  const validWithDateOnly = validateInquiryForm(
    {
      fullName: 'Karim Uddin',
      phone: '01762925095',
      email: '',
      location: 'Chapainawabganj',
      mode: 'online',
      preferredDate: '2026-12-28',
      preferredTime: 'Evening Session (6:30 PM – 10:00 PM)',
      message: '',
    },
    'en',
  );
  assert.deepEqual(validWithDateOnly, {});
});

test('formatInquiryMessage includes date/time, non-guarantee note, and encodes official/doctor recipients', () => {
  const msg = formatInquiryMessage(
    {
      fullName: 'Ayesha',
      phone: '+8801700000000',
      email: 'ayesha@example.com',
      location: 'Rajshahi',
      mode: 'online',
      preferredDate: '2026-12-30',
      preferredTime: 'Afternoon Session (4:00 PM – 6:30 PM)',
      message: 'Requesting follow-up consultation info.',
    },
    'en',
  );

  assert.match(msg, /Bela Homeo Hall/);
  assert.match(msg, /Online Consultation/);
  assert.match(msg, /2026-12-30/);
  assert.match(msg, /does not guarantee an appointment/);

  const waHref = buildWhatsAppHref(msg);
  assert.ok(waHref.startsWith('https://wa.me/8801762925095?text='));

  const clinicMailHref = buildMailtoHref(msg, 'en');
  assert.ok(clinicMailHref.startsWith('mailto:belahomeohall@gmail.com?subject='));

  const doctorMailHref = buildMailtoHref(msg, 'en', 'tyasir3666@gmail.com');
  assert.ok(doctorMailHref.startsWith('mailto:tyasir3666@gmail.com?subject='));
});
