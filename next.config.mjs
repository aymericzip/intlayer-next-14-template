import { withIntlayer } from 'next-intlayer/server';

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['intlayer', '@intlayer/types'],
  experimental: {
    optimizePackageImports: ['intlayer', '@intlayer/types'],
    // The page reads the source files it displays when it renders: they have to
    // be deployed with the server function
    outputFileTracingIncludes: {
      '/[locale]': [
        './app/**/*',
        './components/**/*',
        './features/**/*',
        './locales/**/*',
        './*.{ts,mjs}',
      ],
    },
  },
};

export default withIntlayer(nextConfig);
