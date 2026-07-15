import path from 'path';
import fs from 'fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { MOCK_JOBS } from './constants';

const SITE_URL = 'https://elektrikerstellenangebote.de';

function sitemapPlugin() {
  return {
    name: 'generate-sitemap',
    apply: 'build' as const,
    closeBundle() {
      const staticRoutes = ['/', '/jobs', '/arbeitgeber', '/karriere-ratgeber', '/impressum'];
      const jobRoutes = MOCK_JOBS.map(job => `/jobs/${job.id}`);
      const today = new Date().toISOString().split('T')[0];
      const urls = [...staticRoutes, ...jobRoutes]
        .map(route => `  <url><loc>${SITE_URL}${route}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n');
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
      const outDir = path.resolve(__dirname, 'dist');
      if (fs.existsSync(outDir)) {
        fs.writeFileSync(path.join(outDir, 'sitemap.xml'), xml);
      }
    },
  };
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), sitemapPlugin()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      ssgOptions: {
        dirStyle: 'nested',
        includedRoutes: (paths) => [
          ...paths,
          ...MOCK_JOBS.map(job => `/jobs/${job.id}`),
        ],
      },
    };
});
