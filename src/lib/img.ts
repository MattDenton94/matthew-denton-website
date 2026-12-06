import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { imageSize } from 'image-size';

/** Width and height of an image in /public, read at build time. Returns {} if it can't be read. */
export function dims(src: string): { width?: number; height?: number } {
  try {
    const { width, height } = imageSize(readFileSync(join(process.cwd(), 'public', src.split('?')[0])));
    return width && height ? { width, height } : {};
  } catch {
    return {};
  }
}
