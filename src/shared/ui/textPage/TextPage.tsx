interface TextPageProps {
  /** 'article' for an Article, which makes sense on its own */
  as?: 'div' | 'article';
  children: React.ReactNode;
}

/** The column of a text page, inside the site layout's <main> */
export const TextPage = ({ as: Tag = 'div', children }: TextPageProps) => (
  <Tag className="relative z-[1] mx-auto w-[calc(100%-48px)] py-12 lg:w-2/3">
    {children}
  </Tag>
);
