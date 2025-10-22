import { reader } from '../keystatic/reader';

export async function getSingleton<T>(key: string): Promise<T | null> {
  // typed wrapper around reader.singletons.<key>.read()
  // @ts-ignore dynamic access
  const singleton = reader.singletons[key];
  if (!singleton) return null;
  return await singleton.read();
}

export { reader };
