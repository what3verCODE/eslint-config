import {defineConfig} from './src';

export default defineConfig({
    markdown: true,
    jsonc: true,
    react: true,
    vue: true,
    yaml: true,
    typescript: {
        overrides: {
            'ts/no-non-null-assertion': 'off',
            'ts/no-explicit-any': 'off',
        },
    },
    toml: true,
    test: true,
    graphql: true,
    formatter: {
        type: 'plugin',
    },
    type: 'app',
    ignores: ['**/*.d.ts', '**/fixtures'],
});
