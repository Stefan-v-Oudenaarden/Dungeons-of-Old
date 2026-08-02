import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import pluginTailwindcss from 'eslint-plugin-tailwindcss'
import skipFormatting from 'eslint-config-prettier/flat'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  {
    ...pluginTailwindcss.configs.recommended,
    files: ['**/*.{vue,ts,mts,tsx}'],
    settings: {
      tailwindcss: {
        cssConfigPath: './src/assets/styles/tailwind.css',
      },
    },
  },

  {
    // doof-* classes (src/assets/styles/_typography.scss) are hand-authored,
    // not Tailwind utilities — don't flag them as unknown classnames.
    files: ['**/*.{vue,ts,mts,tsx}'],
    rules: {
      'tailwindcss/no-custom-classname': ['warn', { whitelist: ['doof-.*'] }],
    },
  },

  {
    // The engine is framework-free by rule: it must run headless and be usable
    // from a test or a CLI. UI talks to it only via createGame(doof).
    name: 'app/engine-has-no-framework',
    files: ['src/engine/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['vue', 'vue-router', 'pinia', '@nuxt/ui', '@nuxt/ui/*', '@vueuse/*', 'motion-v'],
              message: 'src/engine must stay free of UI framework imports.',
            },
          ],
        },
      ],
    },
  },

  skipFormatting,
)
