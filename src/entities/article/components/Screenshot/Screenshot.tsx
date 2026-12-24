interface ScreenshotProps {
  /** A file from public/articles/<slug>/ */
  src: string;
  alt: string;
  /** The size of the file, so that the text doesn't jump */
  width: number;
  height: number;
}

/** A picture of the app. The build fails without its alt or size. */
export const Screenshot = ({ src, alt, width, height }: ScreenshotProps) => {
  // Nothing checks the types of the props in MDX
  if (!src || !alt || !width || !height) {
    throw new Error(`Screenshot needs src, alt, width and height: ${src}`);
  }

  return (
    // next/image would add its JS to a page that has none of its own
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="h-auto w-full rounded-xl border border-gray-200 dark:border-gray-700"
    />
  );
};
