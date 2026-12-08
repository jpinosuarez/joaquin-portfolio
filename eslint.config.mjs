// ESLint flat config, see https://eslint.org/docs/latest/use/configure/configuration-files
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintPluginAstro from 'eslint-plugin-astro';

export default defineConfig(
  {
    ignores: ['node_modules/', 'dist/', '.astro/'],
  },

  js.configs.recommended,
  tseslint.configs.recommended,

  // Astro components: base rules, error prevention and accessibility rules.
  // The `astro/jsx-a11y/*` rules are backed by `eslint-plugin-jsx-a11y-x`.
  eslintPluginAstro.configs.recommended,

  {
    // Astro frontmatter and script blocks are linted as virtual `*.astro/*.ts`
    // files, which cannot run type-aware rules without a dedicated TS project.
    files: ['**/*.astro/*.ts'],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: {
      parserOptions: {
        project: null,
      },
    },
  },

  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
);
