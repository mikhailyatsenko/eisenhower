/** Structured data of a page, for search engines */
export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      // "</script>" in a text would end the element
      __html: JSON.stringify(data).replace(/</g, '\\u003c'),
    }}
  />
);
