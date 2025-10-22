// @ts-expect-error -- no types
import plugin from '@eslint-community/eslint-plugin-eslint-comments';

import {NAMESPACE_PREFIX} from '../common';

import type {FlatConfigRecord} from '../types';

const NAMESPACE = `${NAMESPACE_PREFIX}/comments`;

export async function comments(): Promise<FlatConfigRecord[]> {
    return [
        {
            name: `${NAMESPACE}/setup`,
            plugins: {
                comments: plugin,
            },
            rules: {
                'comments/no-aggregating-enable': ['error'],
                'comments/no-duplicate-disable': ['error'],
                'comments/no-unlimited-disable': ['error'],
                'comments/no-unused-enable': ['error'],
                'comments/no-unused-disable': ['error'],
                'comments/require-description': ['warn'],
            },
        },
    ];
}
