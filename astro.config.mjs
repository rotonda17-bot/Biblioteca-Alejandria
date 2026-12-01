import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  integrations: [
    starlight({
      title: 'Biblioteca de Alejandría',
      customCss: [
        'katex/dist/katex.min.css',
        './src/styles/custom.css',
      ],
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Español',
          lang: 'es',
        },
      },
      sidebar: [
        {
          label: 'Inicio',
          items: [{ label: 'Bienvenida', slug: 'index' }],
        },
        {
          label: 'Primer Año',
          items: [{ autogenerate: { directory: 'primer-ano' } }],
        },
        {
          label: 'Segundo Año',
          items: [{ autogenerate: { directory: 'segundo-ano' } }],
        },
      ],
    }),
  ],
});