import { defineConfig } from 'astro/config';

// GitHub Pages project site:
// https://USERNAME.github.io/REPOSITORY/
// For a username.github.io repository, set site to that URL and remove base.
export default defineConfig({
  site: 'https://arthurchevalley.github.io',
  base: '/personal-site',
  trailingSlash: 'always',
});
