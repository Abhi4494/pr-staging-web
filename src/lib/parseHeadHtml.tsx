import { JSX } from "react";

export function parseHeadHTML(html: string = "") {
  const deferredScriptTags: JSX.Element[] = [];
  const metaTags: JSX.Element[] = [];
  const linkTags: JSX.Element[] = [];

  const scriptRegex = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  let index = 0;

  while ((match = scriptRegex.exec(html))) {
    const attrs = extractAttributes(match[1]);
    const scriptInner = match[2].trim();
    const hasExternalSrc = !!attrs.src;

    if (hasExternalSrc) {
      // External scripts: add defer so they don't block parsing
      deferredScriptTags.push(
        <script
          key={`dyn-script-${index++}`}
          {...attrs}
          defer
          dangerouslySetInnerHTML={
            scriptInner ? { __html: scriptInner } : undefined
          }
        />,
      );
    } else if (scriptInner) {
      // Inline scripts (GTM, Clarity loaders): defer using requestIdleCallback
      // This moves ~600ms of main thread work (GTM 316ms + Clarity 285ms) to idle time
      const deferredWrapper = `
(function() {
  function runScript() {
    ${scriptInner}
  }
  if (document.readyState === 'complete') {
    // Page already loaded - use requestIdleCallback or setTimeout fallback
    if (typeof requestIdleCallback !== 'undefined') {
      requestIdleCallback(runScript, { timeout: 3000 });
    } else {
      setTimeout(runScript, 1);
    }
  } else {
    // Wait for load, then defer to idle
    window.addEventListener('load', function() {
      if (typeof requestIdleCallback !== 'undefined') {
        requestIdleCallback(runScript, { timeout: 3000 });
      } else {
        setTimeout(runScript, 1);
      }
    }, { once: true });
  }
})();`;

      deferredScriptTags.push(
        <script
          key={`dyn-script-${index++}`}
          dangerouslySetInnerHTML={{ __html: deferredWrapper }}
        />,
      );
    }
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

  return { scriptTags: deferredScriptTags, metaTags, linkTags };
}

function extractAttributes(str: string) {
  const attrs: Record<string, string> = {};
  const attrRegex = /(\w[\w-]*)=(["'])(.*?)\2/g;
  let m;
  while ((m = attrRegex.exec(str))) {
    attrs[m[1]] = m[3];
  }
  return attrs;
}
