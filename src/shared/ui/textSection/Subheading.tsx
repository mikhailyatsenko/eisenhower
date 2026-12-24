interface SubheadingProps {
  /** An anchor for links to this part */
  id?: string;
  children?: React.ReactNode;
}

/** A title of a part of a TextSection */
export const Subheading = ({ id, children }: SubheadingProps) => (
  <h3 id={id} className="pt-2 font-semibold text-gray-900 dark:text-gray-100">
    {children}
  </h3>
);
