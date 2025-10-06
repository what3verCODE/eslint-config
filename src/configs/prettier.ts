import { interopDefault } from '../utils'
import plugin from '../vendor/plugins/eslint-config-prettier'

import type { OptionsOverrides } from '../options'
import type { FlatConfigRecord } from '../types'

export interface OptionsPrettier extends OptionsOverrides {
  type?: 'config' | 'plugin'
}

export async function prettier({
  type = 'config',
  overrides = {},
}: OptionsPrettier): Promise<FlatConfigRecord[]> {
  if (type === 'plugin') {
    const pluginPrettier = await interopDefault(
      import('eslint-plugin-prettier/recommended'),
    )

    return [
      {
        ...pluginPrettier,
        rules: {
          ...plugin.rules,
          ...pluginPrettier.rules,

          ...overrides,
        },
        ignores: ['*.md'],
      },
    ]
  }

  return [plugin]
}
