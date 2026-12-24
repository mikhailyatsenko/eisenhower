import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PUBLIC = join(process.cwd(), 'public');

interface Manifest {
  name: string;
  icons: { src: string; sizes: string }[];
}

const manifest: Manifest = JSON.parse(
  readFileSync(join(PUBLIC, 'manifest.json'), 'utf8'),
);

// Width and height are the first fields of a PNG
const pngSize = (file: string) => {
  const png = readFileSync(file);
  return `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
};

describe('manifest.json', () => {
  it('names the app', () => {
    expect(manifest.name).toBe('Eisenhower Matrix');
  });

  it('lists only icons that exist, in their real size', () => {
    expect(manifest.icons.length).toBeGreaterThan(0);
    const missing = manifest.icons.filter(
      ({ src }) => !existsSync(join(PUBLIC, src)),
    );
    expect(missing).toEqual([]);
    manifest.icons.forEach(({ src, sizes }) =>
      expect(pngSize(join(PUBLIC, src))).toBe(sizes),
    );
  });
});
