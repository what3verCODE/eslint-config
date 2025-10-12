import type { Options } from 'prettier'

export default {
  useTabs: false,
  singleQuote: true,
  quoteProps: 'consistent',
  trailingComma: 'all',
  arrowParens: 'avoid',
  semi: false,
  printWidth: 90,
  bracketSpacing: true,
  endOfLine: 'lf',
} satisfies Options
