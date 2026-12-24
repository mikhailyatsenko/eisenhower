import type { z } from 'zod';
import type { frontmatterSchema } from '../lib/frontmatterSchema';

export interface Article extends z.infer<typeof frontmatterSchema> {
  slug: string;
  /** The path of its file, for error messages */
  file: string;
  /** MDX, not compiled; its lines have the numbers they have in the file */
  body: string;
}
