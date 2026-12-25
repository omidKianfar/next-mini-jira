const ALLOWED_TAGS = [
  'p',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'strong',
  'em',
  'u',
  'code',
  'ul',
  'ol',
  'li',
  'br',
  'span',
];

const ALLOWED_STYLE_PROPERTIES = new Set([
  'color',
  'background-color',
  'font-family',
  'text-align',
]);

const ALLOWED_TEXT_ALIGN = new Set(['left', 'center', 'right', 'justify']);

const UNSAFE_CSS_VALUE_PATTERN =
  /url\s*\(|expression\s*\(|javascript:|[{}\\;<>]/i;

export {
  ALLOWED_TAGS,
  ALLOWED_STYLE_PROPERTIES,
  ALLOWED_TEXT_ALIGN,
  UNSAFE_CSS_VALUE_PATTERN,
};
