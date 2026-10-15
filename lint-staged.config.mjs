/** @type {import('lint-staged').Configuration} */
const config = {
  '*.{ts,tsx}': ['eslint --fix --max-warnings=0', 'prettier --write'],
  '*.{js,mjs,cjs,json,md,css,yml,yaml}': 'prettier --write',
  // Type errors can surface in files that weren't staged, so check the whole project once.
  '**/*.{ts,tsx}': () => 'tsc --noEmit',
};

export default config;
