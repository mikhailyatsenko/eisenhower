import { Subheading } from '@/shared/ui/textSection';
import { toAnchor } from '../../lib';

interface HeadingProps {
  children?: React.ReactNode;
}

/** `## Title` of a section. Its anchor comes from the text. */
export const SectionHeading = ({ children }: HeadingProps) => (
  <h2
    id={toAnchor(children)}
    className="text-foreground mt-10 mb-4 text-2xl font-semibold first:mt-0"
  >
    {children}
  </h2>
);

/** `### Title` of a part of a section */
export const PartHeading = ({ children }: HeadingProps) => (
  <Subheading id={toAnchor(children)}>{children}</Subheading>
);
