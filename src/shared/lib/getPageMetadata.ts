import type { Metadata } from 'next';
import { SITE_NAME } from '../consts';

/** The filled matrix, for the pages without a picture of their own */
const MATRIX_IMAGE = {
  src: '/link-preview.png',
  alt: 'The Eisenhower Matrix app with tasks in Do First, Schedule, Delegate and Eliminate',
};

interface PageMetadata {
  title: string;
  description: string;
  /** The address from the root of the site: `/help` */
  path: string;
  /** A 1200×630 file in public/ */
  image?: { src: string; alt: string };
}

/**
 * What search and a link preview show of a page. The site's name is here and
 * not in the root layout: a page's openGraph replaces the root's one whole.
 */
export const getPageMetadata = ({
  title,
  description,
  path,
  image: { src: url, alt } = MATRIX_IMAGE,
}: PageMetadata) =>
  ({
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [{ url, alt, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url, alt }],
    },
  }) satisfies Metadata;
