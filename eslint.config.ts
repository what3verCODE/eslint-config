import defineConfig from './src'

export default defineConfig({
  type: 'app',
  typescript: {
    overrides: {
      'ts/no-non-null-assertion': 'off',
      'ts/no-explicit-any': 'off',
    },
  },
  react: true,
  vue: true,
  test: true,
  markdown: true,
  jsonc: true,
  yaml: true,
  toml: true,
  graphql: true,
  formatter: {
    type: 'plugin',
  },
  ignores: ['**/*.d.ts'],
})
