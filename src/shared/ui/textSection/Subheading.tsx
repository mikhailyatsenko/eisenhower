/** A title of a part of a TextSection */
export const Subheading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="pt-2 font-semibold text-gray-900 dark:text-gray-100">
    {children}
  </h3>
);
