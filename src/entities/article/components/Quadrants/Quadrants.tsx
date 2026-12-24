/** The four quadrants as cards, with a Quadrant for each inside */
export const Quadrants = ({ children }: { children: React.ReactNode }) => (
  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</ul>
);
