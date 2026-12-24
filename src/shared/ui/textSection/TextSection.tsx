interface TextSectionProps {
  /** Id of the title, which names the section */
  id: string;
  title: string;
  children: React.ReactNode;
}

/** A titled section of a text page */
export const TextSection = ({ id, title, children }: TextSectionProps) => (
  <section aria-labelledby={id} className="mb-10">
    <h2 id={id} className="mb-4 text-2xl font-semibold">
      {title}
    </h2>
    <div className="space-y-3 text-gray-700 dark:text-gray-300">{children}</div>
  </section>
);
