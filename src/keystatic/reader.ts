// src/keystatic/reader.ts
import { createReader } from '@keystatic/core/reader';

// Dynamically import the keystatic.config to ensure the default export is resolved
// correctly during Astro's build runtime (avoids ESM/CJS interop issues).
const imported = await import('../../keystatic.config.ts');
const keystaticConfig = imported?.default ?? imported;

export const reader = createReader(process.cwd(), keystaticConfig);
