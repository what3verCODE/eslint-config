import { NAMESPACE_PREFIX } from '../common'
import plugin from '../vendor/plugins/eslint-config-prettier'

import type { FlatConfigRecord } from '../types'

const NAMESPACE = `${NAMESPACE_PREFIX}/prettier`

export async function prettier(): Promise<FlatConfigRecord[]> {
  return [
    {
      name: `${NAMESPACE}/config/rules`,
      rules: plugin.rules,
    },
  ]
}
