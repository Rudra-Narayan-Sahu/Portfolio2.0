import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const distDir = fileURLToPath(new URL('./dist', import.meta.url));

function seoSiteUrlPlugin(siteUrl) {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  return {
    name: 'seo-site-url-replace',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', cleanUrl);
    },
    closeBundle() {
      for (const file of ['robots.txt', 'sitemap.xml']) {
        const filePath = path.join(distDir, file);
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, 'utf8');
          fs.writeFileSync(
            filePath,
            content.replaceAll('https://your-portfolio-domain.vercel.app', cleanUrl),
            'utf8'
          );
        }
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL || 'https://your-portfolio-domain.vercel.app';

  return {
    plugins: [react(), tailwindcss(), seoSiteUrlPlugin(siteUrl)],
  };
});
