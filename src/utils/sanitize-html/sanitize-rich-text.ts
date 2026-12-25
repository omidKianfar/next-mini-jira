import DOMPurify from 'dompurify';
import { ALLOWED_TAGS } from './data';
import { ensureDomPurifyHooks } from './ensure-domPurify-hooks';

export const sanitizeRichText = (html: string): string => {
  if (!html || typeof window === 'undefined') return '';

  ensureDomPurifyHooks();

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR: ['style'],
  });
};
