import DOMPurify from 'dompurify';
import { sanitizeStyleValue } from './sanitize-style-value';

let hooksConfigured = false;

export const ensureDomPurifyHooks = () => {
  if (hooksConfigured || typeof window === 'undefined') return;

  DOMPurify.addHook('uponSanitizeAttribute', (_node, data) => {
    if (data.attrName !== 'style') return;

    const cleanStyle = sanitizeStyleValue(data.attrValue);
    if (cleanStyle) {
      data.attrValue = cleanStyle;
    } else {
      data.keepAttr = false;
    }
  });

  hooksConfigured = true;
};
