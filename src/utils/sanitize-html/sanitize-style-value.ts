import {
  ALLOWED_STYLE_PROPERTIES,
  ALLOWED_TEXT_ALIGN,
  UNSAFE_CSS_VALUE_PATTERN,
} from './data';

export const sanitizeStyleValue = (rawStyle: string): string => {
  return rawStyle
    .split(';')
    .map((declaration) => {
      const colonIndex = declaration.indexOf(':');

      if (colonIndex === -1) return null;

      const property = declaration.slice(0, colonIndex).trim().toLowerCase();

      const value = declaration.slice(colonIndex + 1).trim();

      if (!ALLOWED_STYLE_PROPERTIES.has(property) || !value) return null;

      if (UNSAFE_CSS_VALUE_PATTERN.test(value)) return null;

      if (
        property === 'text-align' &&
        !ALLOWED_TEXT_ALIGN.has(value.toLowerCase())
      ) {
        return null;
      }

      return `${property}: ${value}`;
    })
    .filter((entry): entry is string => entry !== null)
    .join('; ');
};
