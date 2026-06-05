import globals from "globals";
import js from "@eslint/js";

export default [
  {
    ignores: ["eslint.config.mjs"]
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    languageOptions: {
      globals: globals.node,
      ecmaVersion: "latest",
      sourceType: "commonjs"
    },
    rules: {
      "indent": ["error", 2],
      "quotes": ["error", "single"],
      "semi": ["error", "always"],
      "no-console": "warn",
      "no-unused-vars": "error",
      "eqeqeq": ["error", "always"],
      "curly": ["error", "all"],
      "space-before-function-paren": ["error", "never"],
      "comma-dangle": ["error", "never"],
      "object-curly-spacing": ["error", "always"],
      "array-bracket-spacing": ["error", "never"]
    }
  },
  js.configs.recommended
];

