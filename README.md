# Creos website - Astro, Tailwind CSS, Keystatic

A strictly SSG website built with Astro, using Tailwind CSS for responsive styling, React for dynamic components, Markdoc for rich content, and Keystatic as a lightweight CMS. Ideal for blogs or informational sites.

## Basic installation

```sh
npm create astro@latest -- --template minimal
npm run dev     

npx astro add react markdoc   
npm install tailwindcss @tailwindcss/vite
```
Add the @tailwindcss/vite plugin to your Vite plugins in your Astro config file.
```js
// astro.config.mjs
// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});

// Create a ./src/styles/global.css file and add an @import for Tailwind CSS.

// global.css
@import "tailwindcss";

```
Start using Tailwind's utility classes to style your content while making sure to import the newly created CSS file.
```js
// index.astro
---
import "../styles/global.css";
---
// some tailwind classes

```

You will also need two Keystatic packages:
```sh
npm install @keystatic/core @keystatic/astro

```
Add the keystatic integration in your astro.config.mjs file:
```js
// astro.config.mjs
import { defineConfig } from 'astro/config'

import react from '@astrojs/react'
import markdoc from '@astrojs/markdoc'
  import keystatic from '@keystatic/astro'

// https://astro.build/config
export default defineConfig({
   integrations: [react(), markdoc()],
   integrations: [react(), markdoc(), keystatic()],
})

```

Totaly agressive switching between dev and build
dev is integrated with keystatic
build has just raw ssg output, no adapters

```js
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
  output: 'static',
});
```

Create a file called keystatic.config.ts in the root of the project and add the following code to define both your storage
 type (local) and a single content collection (posts):                                                                    
```js
// keystatic.config.ts
import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  collections: {
    posts: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),
  },
});
```

You can now launch the Keystatic Admin UI. Start the Astro dev server:
```sh
npm run dev     
```

Visit http://127.0.0.1:4321/keystatic to see the Keystatic Admin UI running.

Git

Initialise git a push na GitHub:
* In VSCode terminal (or git bash):
    * git init
    * git add .
    * git commit -m "Initial commit with Tailwind and articles"
* Create repo on GitHub (for ex. my-web).
* git remote add origin https://github.com/username/my-web.git
* git push -u origin main


## 🛠 Developer notes

If you see a Vite warning about a missing chunk under `node_modules/.vite/deps` (for example: "The file does not exist at \".../node_modules/.vite/deps/chunk-XXXX.js\""), it usually means Vite's optimizer cache is stale.

Quick fix:

1. Stop the dev server.
2. Remove Vite's cache folder:

```sh
rm -rf node_modules/.vite
```

3. Restart the dev server:

```sh
npm run dev
```

Optional: if the problem keeps recurring you can tell Vite not to pre-bundle a package by adding it to `optimizeDeps.exclude` in `astro.config.mjs`:

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';

export default defineConfig({
	vite: {
		optimizeDeps: {
			exclude: ['@keystatic/astro', '@keystatic/core']
		}
	}
});
```

This is rarely necessary, but it's a helpful workaround for packages that conflict with Vite's dep optimizer.
