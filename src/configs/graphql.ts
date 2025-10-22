import {NAMESPACE_PREFIX} from '../common';
import {GLOB_GRAPHQL, GLOB_JS, GLOB_JSX, GLOB_TS, GLOB_TSX} from '../filepaths';
import {interopDefault} from '../utils';

import type {FlatConfigRecord} from '../types';

const NAMESPACE = `${NAMESPACE_PREFIX}/graphql`;

export async function graphql(): Promise<FlatConfigRecord[]> {
    const graphqlPlugin = await interopDefault(import('@graphql-eslint/eslint-plugin'));

    const rules = {
        ...graphqlPlugin.configs['flat/operations-recommended'].rules,
        ...graphqlPlugin.configs['flat/schema-recommended'].rules,
    };

    return [
        {
            name: `${NAMESPACE}/setup`,
            files: [GLOB_JS, GLOB_JSX, GLOB_TS, GLOB_TSX],
            processor: graphqlPlugin.processor,
        },
        {
            name: `${NAMESPACE}/rules`,
            files: [GLOB_GRAPHQL],
            languageOptions: {
                parser: graphqlPlugin.parser,
            },
            plugins: {
                '@graphql-eslint': graphqlPlugin,
            },
            // @ts-expect-error weird rule types in gql plugin
            rules,
        },
    ];
}
