/** The live site. Not `next dev` and not a Vercel preview. */
export const isProduction = () =>
  process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview';
