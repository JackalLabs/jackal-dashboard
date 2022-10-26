module.exports = {
  root: true,
  env: {
    node: true
  },
  extends: [
    // 'eslint:recommended',
    'plugin:vue/vue3-essential',
    // 'plugin:@typescript-eslint/recommended',
    '@vue/standard',
    '@vue/typescript/recommended'
  ],
  parserOptions: {
    ecmaVersion: 2020
  },
  // plugins: ['@typescript-eslint'],
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    '@typescript-eslint/ban-ts-comment': 'off',
    'space-before-function-paren': 'off'
  }
}
