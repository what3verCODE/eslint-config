import { NAMESPACE_PREFIX } from '../common'
import { interopDefault } from '../utils'

import type { OptionsOverrides } from '../options'
import type { FlatConfigRecord } from '../types'

const NAMESPACE = `${NAMESPACE_PREFIX}/prettier`;

export interface OptionsPrettier extends OptionsOverrides {
  type?: 'config' | 'plugin'
}

export async function prettier({
  type = 'config',
  overrides = {},
}: OptionsPrettier = {}): Promise<FlatConfigRecord[]> {
  if (type === 'plugin') {
    const pluginPrettier = await interopDefault(
      import('eslint-plugin-prettier/recommended'),
    )

    return [
      {
        ...pluginPrettier,
        name: `${NAMESPACE}/plugin/setup`,
        rules: {
          ...pluginPrettier.rules,
          ...overrides,
        },
      },
    ]
  }

  const configPrettier = await interopDefault(import('eslint-config-prettier'))

  return [
    {
      name: `${NAMESPACE}/config/rules`,
      rules: configPrettier.rules,
    },
  ]
}
