import { JSX } from "react";

export type DeferredScriptStrategy = "afterInteractive" | "lazyOnload";

export type DeferredScript = {
  key: string;
  attrs: Record<string, string | boolean>;
  content: string;
  strategy: DeferredScriptStrategy;
};

export function parseHeadHTML(html: string = "") {
  const headScripts: JSX.Element[] = [];
  const deferredScripts: DeferredScript[] = [];
  const metaTags: JSX.Element[] = [];
  const linkTags: JSX.Element[] = [];

  const scriptRegex = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  let index = 0;
  const scriptEntries: { attrs: Record<string, string | boolean>; content: string }[] =
    [];

  while ((match = scriptRegex.exec(html))) {
    const attrs = extractAttributes(match[1]);
    const scriptInner = match[2];
    scriptEntries.push({ attrs, content: scriptInner });
  }

  const nextExternalStrategy = (startIndex: number): DeferredScriptStrategy => {
    for (let i = startIndex + 1; i < scriptEntries.length; i += 1) {
      const src = scriptEntries[i].attrs.src;
      if (typeof src === "string" && src.length > 0) {
        return getStrategyForSrc(src);
      }
    }
    return "afterInteractive";
  };

  scriptEntries.forEach((entry, scriptIndex) => {
    const attrs = entry.attrs;
    const content = entry.content;
    const typeAttr = attrs.type;
    const type =
      typeof typeAttr === "string" ? typeAttr.toLowerCase() : undefined;

    // Keep structured data in <head> to avoid SEO regressions.
    if (type === "application/ld+json") {
      headScripts.push(
        <script
          key={`dyn-script-head-${index++}`}
          {...attrs}
          dangerouslySetInnerHTML={{ __html: content }}
        />,
      );
      return;
    }

    const src = attrs.src;
    const strategy =
      typeof src === "string" && src.length > 0
        ? getStrategyForSrc(src)
        : nextExternalStrategy(scriptIndex);

    deferredScripts.push({
      key: `dyn-script-deferred-${index++}`,
      attrs,
      content,
      strategy,
    });
  });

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

  return { headScripts, deferredScripts, metaTags, linkTags };
}

function getStrategyForSrc(src: string): DeferredScriptStrategy {
  if (/^https?:\/\/in\.fw-cdn\.com\//i.test(src)) {
    return "lazyOnload";
  }
  return "afterInteractive";
}

function extractAttributes(str: string) {
  const attrs: Record<string, string | boolean> = {};
  const attrRegex =
    /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

  const booleanAttrs = new Set([
    "async",
    "defer",
    "nomodule",
    "crossorigin",
    "disabled",
    "checked",
    "readonly",
    "multiple",
    "selected",
    "autoplay",
    "muted",
    "loop",
  ]);

  let m;
  while ((m = attrRegex.exec(str))) {
    const rawName = m[1];
    const rawValue = m[2] ?? m[3] ?? m[4];
    const name = normalizeAttrName(rawName);
    let value: string | boolean;

    if (rawValue === undefined) {
      value = true;
    } else if (rawValue === "" && booleanAttrs.has(rawName.toLowerCase())) {
      value = true;
    } else {
      value = rawValue;
    }

    if (name === "crossOrigin" && value === true) {
      value = "anonymous";
    }

    attrs[name] = value;
  }

  return attrs;
}

function normalizeAttrName(name: string) {
  const lower = name.toLowerCase();
  if (lower.startsWith("data-") || lower.startsWith("aria-")) {
    return lower;
  }

  switch (lower) {
    case "class":
      return "className";
    case "http-equiv":
      return "httpEquiv";
    case "charset":
      return "charSet";
    case "crossorigin":
      return "crossOrigin";
    case "referrerpolicy":
      return "referrerPolicy";
    case "fetchpriority":
      return "fetchPriority";
    case "nomodule":
      return "noModule";
    default:
      return name;
  }
}
