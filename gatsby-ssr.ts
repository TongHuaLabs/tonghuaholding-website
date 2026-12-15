import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { Helmet } from 'react-helmet';
import type { GatsbySSR } from 'gatsby';

// Render each page and read its react-helmet tags in one synchronous step:
// - Gatsby's default renderer, React 18's renderToPipeableStream, writes NUL bytes
//   wherever a multi-byte (Thai) character meets its 2 KB buffer boundary, which
//   breaks links. React 19 fixed the writer.
// - Gatsby renders two pages at once per worker and react-helmet keeps global state,
//   so reading it later in onRenderBody (as gatsby-plugin-react-helmet did) dropped
//   or swapped head tags between pages.
export const replaceRenderer: GatsbySSR['replaceRenderer'] = ({
  bodyComponent,
  replaceBodyHTMLString,
  setHeadComponents,
  setHtmlAttributes,
  setBodyAttributes,
}) => {
  replaceBodyHTMLString(renderToString(bodyComponent));
  const helmet = Helmet.renderStatic();
  setHtmlAttributes(helmet.htmlAttributes.toComponent());
  setBodyAttributes(helmet.bodyAttributes.toComponent());
  setHeadComponents(
    [
      helmet.title,
      helmet.link,
      helmet.meta,
      helmet.noscript,
      helmet.script,
      helmet.style,
      helmet.base,
    ].map(
      // @types/react-helmet types toComponent() as a class instance; it returns elements.
      (tags) => tags.toComponent() as unknown as ReactNode,
    ),
  );
};
