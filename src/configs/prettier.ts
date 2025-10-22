import {NAMESPACE_PREFIX} from '../common';
import {interopDefault} from '../utils';

import type {OptionsOverrides} from '../options';
import type {FlatConfigRecord, Rules} from '../types';

const NAMESPACE = `${NAMESPACE_PREFIX}/prettier`;

export interface OptionsPrettier extends OptionsOverrides {
    type?: 'config' | 'plugin';
}

export async function prettier({type = 'config', overrides = {}}: OptionsPrettier = {}): Promise<FlatConfigRecord[]> {
    const internalRules: Rules = {
        'yaml/indent': ['off'],
        'jsonc/indent': ['off'],
        'toml/indent': ['off'],
    };

    if (type === 'plugin') {
        const pluginPrettier = await interopDefault(import('eslint-plugin-prettier/recommended'));

        return [
            {
                ...pluginPrettier,
                name: `${NAMESPACE}/plugin/setup`,
                rules: {
                    ...pluginPrettier.rules,
                    ...internalRules,
                    ...overrides,
                },
            },
        ];
    }

    const configPrettier = await interopDefault(import('eslint-config-prettier'));

    return [
        {
            name: `${NAMESPACE}/config/rules`,
            rules: {
                ...configPrettier.rules,
                ...internalRules,
                ...overrides,
            },
        },
    ];
}
