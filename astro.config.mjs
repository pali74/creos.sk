import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import tailwindcss from '@tailwindcss/vite';

let integrations = [react(), markdoc()];

if (process.env.NODE_ENV === 'development') {
  // dynamický import Keystatic len v dev
  const keystatic = await import('@keystatic/astro');
  integrations.push(keystatic.default());
}

export default defineConfig({
  integrations,
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static', // čistý statický build
});
