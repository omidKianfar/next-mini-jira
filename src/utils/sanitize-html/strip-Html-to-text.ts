import DOMPurify from 'dompurify';

export const stripHtmlToText = (html: string): string => {
  if (!html || typeof window === 'undefined') return '';

  const stripped = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [],
    KEEP_CONTENT: true,
  });

  const doc = new DOMParser().parseFromString(stripped, 'text/html');

  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
};
