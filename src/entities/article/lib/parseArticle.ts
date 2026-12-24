import { parse } from 'yaml';
import type { Article } from '../types';
import { frontmatterSchema } from './frontmatterSchema';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

const parseYaml = (file: string, source: string): unknown => {
  try {
    return parse(source);
  } catch (error) {
    throw new Error(`${file}: the frontmatter is not YAML`, { cause: error });
  }
};

/** Reads the frontmatter; a mistake in it names the file and the field */
export const parseArticle = (
  slug: string,
  file: string,
  source: string,
): Article => {
  const match = source.match(FRONTMATTER);
  if (!match) throw new Error(`${file}: no frontmatter between --- lines`);

  const [head, yaml] = match;
  const { data, error } = frontmatterSchema.safeParse(parseYaml(file, yaml));
  if (error) {
    const problems = error.issues.map(({ path, message }) =>
      path.length ? `"${path.join('.')}": ${message}` : message,
    );
    throw new Error(`${file}: ${problems.join('; ')}`);
  }

  const emptyLines = '\n'.repeat(head.split('\n').length - 1);
  return { ...data, slug, file, body: emptyLines + source.slice(head.length) };
};
