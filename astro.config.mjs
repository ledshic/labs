import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ledshic.github.io',
  base: '/labs',
  output: 'static',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'zh-CN', locales: ['zh-CN', 'en'], routing: { prefixDefaultLocale: false } },
  devToolbar: { enabled: false },
});
