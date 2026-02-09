import { JSX } from "react";

export function parseHeadHTML(html: string = "") {
  const scriptTags: JSX.Element[] = [];
  const metaTags: JSX.Element[] = [];
  const linkTags: JSX.Element[] = [];

  const scriptRegex = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  let index = 0;

  while ((match = scriptRegex.exec(html))) {
    const attrs = extractAttributes(match[1]);
    const scriptInner = match[2];

    scriptTags.push(
      <script
        key={`dyn-script-${index++}`}
        {...attrs}
        dangerouslySetInnerHTML={{ __html: scriptInner }}
      />,
    );
  }

  html = html.replace(scriptRegex, "");

  const metaRegex = /<meta([^>]*)>/gi;
  while ((match = metaRegex.exec(html))) {
    const attrs = extractAttributes(match[1]);
    metaTags.push(<meta key={`dyn-meta-${index++}`} {...attrs} />);
  }

  const linkRegex = /<link([^>]*)>/gi;
  while ((match = linkRegex.exec(html))) {
    const attrs = extractAttributes(match[1]);
    linkTags.push(<link key={`dyn-link-${index++}`} {...attrs} />);
  }

  return { scriptTags, metaTags, linkTags };
}

function extractAttributes(str: string) {
  const attrs: Record<string, string> = {};
  const attrRegex = /(\w+)=(["'])(.*?)\2/g;

  let m;
  while ((m = attrRegex.exec(str))) {
    attrs[m[1]] = m[3];
  }
  return attrs;
}
