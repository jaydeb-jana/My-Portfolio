/**
 * Pure validation and mailto: URI generator for the static Contact page.
 * Ensures zero fake server submission while offering a clean email workflow.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(fields) {
  const errors = {};
  const name = (fields?.name || '').trim();
  const email = (fields?.email || '').trim();
  const subject = (fields?.subject || '').trim();
  const message = (fields?.message || '').trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address so Jaydeb can reply.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please enter a brief subject line (at least 3 characters).';
  }
  if (message.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}

export function buildMailtoUrl(recipientEmail, fields) {
  const { name, email, subject, message } = fields;
  const formattedBody = [
    `Hello Jaydeb,`,
    ``,
    message,
    ``,
    `---`,
    `Sender Name: ${name}`,
    `Reply Email: ${email}`,
  ].join('\n');

  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;
  return {
    mailtoHref: `mailto:${recipientEmail}?${query}`,
    formattedBody,
  };
}
