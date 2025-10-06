import type { RuleOptions } from './typegen'
import type { ParserOptions as TsParserOptions } from '@typescript-eslint/parser'
import type { Linter } from 'eslint'

export type Rules = RuleOptions

type EslintFields = 'ecmaVersion' | 'sourceType'

export type ParserOptions = Pick<Linter.ParserOptions, EslintFields> &
  Omit<TsParserOptions, EslintFields>

export type FlatConfigRecord = Omit<
  Linter.Config<Linter.RulesRecord & Rules>,
  'plugins'
> & {
  plugins?: Record<string, any>
}

export type Awaitable<T> = T | Promise<T>
