import {IS_PRETTIER, IS_TYPESCRIPT} from './common';
import {
    comments,
    disables,
    ignores,
    imports,
    javascript,
    jsdoc,
    jsonc,
    jsx,
    markdown,
    node,
    perfectionist,
    prettier,
    react,
    regexpr,
    test,
    toml,
    typescript,
    unicorn,
    vue,
    yaml,
    graphql,
} from './configs';
import {packageJson} from './configs/package.json';
import {tsconfig} from './configs/tsconfig';
import {STYLE_DEFAULTS} from './defaults';

import type {OptionsConfig} from './options';
import type {Awaitable, FlatConfigRecord} from './types';
import type {Linter} from 'eslint';

type LinterOptions = OptionsConfig;

export async function defineConfig(
    {
        javascript: optionsJavascript,
        ignores: optionsIgnore,
        jsonc: optionsJsonc,
        markdown: optionsMarkdown,
        toml: optionsToml,
        yaml: optionsYaml,
        test: optionsTest,
        formatter: optionsFormatter = IS_PRETTIER,
        typescript: optionsTypescript = IS_TYPESCRIPT,
        style: optionsStyle = STYLE_DEFAULTS,
        react: optionsReact,
        vue: optionsVue,
        graphql: optionsGraphql,
        type = 'app',
    }: LinterOptions,
    ...userConfigs: Awaitable<FlatConfigRecord | FlatConfigRecord[] | Linter.Config[]>[]
): Promise<FlatConfigRecord[]> {
    const configs = [
        perfectionist(),
        unicorn(),
        comments(),
        imports(),
        javascript({...factoryConfig(optionsJavascript), type}),
        jsdoc(),
        jsx(),
        node(),
        regexpr(),
    ];

    if (optionsJsonc) {
        configs.push(
            packageJson(),
            tsconfig(),
            jsonc({
                ...factoryConfig(optionsJsonc),
                ...optionsStyle,
            })
        );
    }

    if (optionsTest) {
        configs.push(test({...factoryConfig(optionsTest)}));
    }

    if (optionsMarkdown) {
        configs.push(markdown({...factoryConfig(optionsMarkdown)}));
    }

    if (optionsGraphql) {
        configs.push(graphql());
    }

    if (optionsReact) {
        configs.push(react({...factoryConfig(optionsReact)}));
    }

    if (optionsToml) {
        configs.push(toml({...factoryConfig(optionsToml)}, optionsStyle));
    }

    if (optionsTypescript) {
        configs.push(typescript({...factoryConfig(optionsTypescript), type}));
    }

    if (optionsVue) {
        configs.push(vue({...factoryConfig(optionsVue), graphql: !!optionsGraphql}, optionsStyle));
    }

    if (optionsYaml) {
        configs.push(yaml({...factoryConfig(optionsYaml)}, optionsStyle));
    }

    if (optionsFormatter) {
        configs.push(prettier({...factoryConfig(optionsFormatter)}));
    }

    configs.push(disables(), ignores(optionsIgnore));

    if (userConfigs.length > 0) {
        const resolved = await Promise.all(userConfigs);
        configs.push(...resolved.map(r => Promise.resolve(Array.isArray(r) ? r : [r])));
    }

    const resolved = await Promise.all(configs);

    return resolved.flat();
}

function factoryConfig<T>(options: T | boolean): T {
    if (!options) return {} as T;
    return (typeof options === 'boolean' ? {} : options) as T;
}
