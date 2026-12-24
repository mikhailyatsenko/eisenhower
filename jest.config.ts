import type { Config } from 'jest';
import nextJest from 'next/jest';

//config edited for handling svg as react component (ref: https://github.com/vercel/next.js/discussions/42535)

export const createJestConfig = nextJest({
  dir: './',
});

export const customJestConfig: Config = {
  testEnvironment: 'jest-environment-jsdom',
  verbose: true,
  // 8 GB RAM: seven jsdom workers push the machine into swap
  maxWorkers: '50%',
  // Workers grow file after file; restart one that holds too much
  workerIdleMemoryLimit: '512MB',
};

// MDX and everything it is made of come only as ES modules, and so does yaml
// for browsers (jsdom). Jest can't load them as they are. Matched by family:
// the full list has almost a hundred names.
const ESM_PACKAGES = [
  '@mdx-js',
  '@ungap/structured-clone',
  '(character|comma|space|collapse|property|decode-named|parse|stringify|trim|markdown|longest)-[^/]+',
  '(esast|estree|hast|mdast|micromark|recma|rehype|remark|unist|vfile)(-[^/]+)?',
  'is-(alphabetical|alphanumerical|decimal|hexadecimal|plain-obj)',
  'bail|ccount|devlop|trough|unified|yaml|zwitch',
].join('|');

const jestConfig = async () => {
  const nextJestConfig = await createJestConfig(customJestConfig)();
  return {
    ...nextJestConfig,
    moduleNameMapper: {
      '\\.svg$': '<rootDir>/jest/__mocks__/svg.tsx',
      '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
      // Its package.json has no entry for require()
      '^estree-walker$': '<rootDir>/node_modules/estree-walker/src/index.js',
      '^@/(.*)$': '<rootDir>/src/$1',
      ...nextJestConfig.moduleNameMapper,
    },
    transformIgnorePatterns: [
      `/node_modules/(?!(${ESM_PACKAGES})/)`,
      '^.+\\.module\\.(css|sass|scss)$',
    ],
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  };
};

export default jestConfig;
