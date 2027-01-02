import js from "@eslint/js";
import pluginVitest from "@vitest/eslint-plugin";
import prettier from "eslint-config-prettier";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";

export default [
  { ignores: ["dist/", "coverage/"] },
  { languageOptions: { globals: globals.browser } },
  {
    files: ["*.config.js"],
    languageOptions: { globals: globals.node },
  },
  js.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  {
    ...pluginVitest.configs.recommended,
    files: ["src/**/*.spec.js", "src/**/__tests__/*"],
    rules: {
      ...pluginVitest.configs.recommended.rules,
      // Teste sem asserção passa sem testar nada.
      "vitest/expect-expect": "error",
    },
  },
  {
    // `v-html` abre caminho para XSS.
    files: ["**/*.vue"],
    rules: { "vue/no-v-html": "error" },
  },
  prettier,
];
