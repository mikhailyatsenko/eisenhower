interface ListProps {
  children?: React.ReactNode;
}

/** `- item` */
export const BulletList = ({ children }: ListProps) => (
  <ul className="list-disc space-y-2 pl-5">{children}</ul>
);

/** `1. item` */
export const NumberedList = ({ children }: ListProps) => (
  <ol className="list-decimal space-y-2 pl-5">{children}</ol>
);
