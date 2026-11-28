const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAG_REGEX = /<\/?[^>]+(>|$)/g;

/**
 * Normalizes single-line text input by removing control characters, HTML tags, and extra whitespace.
 */
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(CONTROL_CHARS_REGEX, '')
    .replace(HTML_TAG_REGEX, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalizes multi-line text input while preserving intentional line breaks.
 */
export function sanitizeMultiline(value: string): string {
  return value
    .replace(CONTROL_CHARS_REGEX, '')
    .replace(HTML_TAG_REGEX, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Normalizes email addresses without altering valid local-part characters.
 */
export function sanitizeEmail(value: string): string {
  return value.replace(CONTROL_CHARS_REGEX, '').trim().toLowerCase();
}

/**
 * Escapes HTML special characters before interpolating user values into email templates.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
