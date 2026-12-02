import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm, buildMailtoUrl } from './contactMailto.js';

test('validateContactForm rejects empty fields with clear error messages', () => {
  const result = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid input and trims whitespace', () => {
  const result = validateContactForm({
    name: '  Aarav Sen  ',
    email: ' aarav@example.com ',
    subject: '  Collaboration Inquiry ',
    message: '  Hello Jaydeb, I would like to discuss a web project with Arventa Ventures.  ',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Aarav Sen');
  assert.equal(result.sanitized.email, 'aarav@example.com');
});

test('buildMailtoUrl encodes subject and body accurately for ceo@arventaventures.online', () => {
  const { mailtoHref, formattedBody } = buildMailtoUrl('ceo@arventaventures.online', {
    name: 'Aarav Sen',
    email: 'aarav@example.com',
    subject: 'Web Project & Consultation',
    message: 'Interested in building a fast static web experience.',
  });
  assert.ok(mailtoHref.startsWith('mailto:ceo@arventaventures.online?subject='));
  assert.ok(mailtoHref.includes(encodeURIComponent('Web Project & Consultation')));
  assert.ok(formattedBody.includes('Sender Name: Aarav Sen'));
  assert.ok(formattedBody.includes('Reply Email: aarav@example.com'));
});
