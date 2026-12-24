import type { NextConfig } from 'next';

interface Hook<T> {
  tap: (name: string, run: (argument: T) => void) => void;
}

// The part of webpack's compiler used below: Next ships webpack without types
interface Compiler {
  hooks: {
    thisCompilation: Hook<{
      entrypoints: Map<string, unknown>;
      hooks: { afterOptimizeChunks: Hook<unknown> };
    }>;
  };
}

/**
 * Keeps Firebase out of the text pages. For every page Next merges the client
 * manifests of all route groups on its path, ignoring the groups' names, and a
 * component used in both groups (Link, the theme button) gets the chunks of
 * the entry that comes last. If that is app/(app), a page of app/(site) loads
 * the whole app. So the entries of (app) go first. The table of `next build`
 * doesn't show the difference: look at the scripts in the page's HTML.
 */
class AppGroupEntriesFirst {
  apply(compiler: Compiler) {
    compiler.hooks.thisCompilation.tap('AppGroupEntriesFirst', (compilation) =>
      compilation.hooks.afterOptimizeChunks.tap('AppGroupEntriesFirst', () => {
        const { entrypoints } = compilation;
        [...entrypoints]
          .filter(([name]) => !name.startsWith('app/(app)/'))
          .forEach(([name, entrypoint]) => {
            // Set again, a key moves to the end of the Map
            entrypoints.delete(name);
            entrypoints.set(name, entrypoint);
          });
      }),
    );
  }
}

const nextConfig: NextConfig = {
  webpack(config, { isServer }) {
    if (!isServer) config.plugins.push(new AppGroupEntriesFirst());

    // Grab the existing rule that handles SVG imports
    const fileLoaderRule = config.module.rules.find(
      (rule: { test: { test: (arg0: string) => unknown } }) =>
        rule.test?.test?.('.svg'),
    );

    config.module.rules.push(
      // Reapply the existing rule, but only for svg imports ending in ?url
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      // Convert all other *.svg imports to React components
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] }, // exclude if *.svg?url
        use: ['@svgr/webpack'],
      },
    );

    // Modify the file loader rule to ignore *.svg, since we have it handled now.
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
  experimental: {
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
};

export default nextConfig;
