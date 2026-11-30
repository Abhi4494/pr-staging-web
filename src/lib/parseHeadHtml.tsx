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
      // OLD: just added defer — script still executes at DOMContentLoaded during hydration
      // deferredScriptTags.push(
      //   <script key={`dyn-script-${index++}`} {...attrs} defer
      //     dangerouslySetInnerHTML={scriptInner ? { __html: scriptInner } : undefined}
      //   />,
      // );

      // NEW: load external scripts (e.g. Freshworks) after load+3s delay, same as inline
      const src = attrs.src;
      const loadExternalScript = `
(function() {
  function loadScript() {
    var s = document.createElement('script');
    s.src = '${src}';
    ${Object.entries(attrs).filter(([k]) => k !== 'src' && k !== 'type').map(([k, v]) => `s.setAttribute('${k}', '${v}');`).join('\n    ')}
    document.head.appendChild(s);
  }
  if (document.readyState === 'complete') {
    setTimeout(loadScript, 3000);
  } else {
    window.addEventListener('load', function() {
      setTimeout(loadScript, 3000);
    }, { once: true });
  }
})();`;
      deferredScriptTags.push(
        <script
          key={`dyn-script-${index++}`}
          dangerouslySetInnerHTML={{ __html: loadExternalScript }}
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
  // OLD: timeout:3000 forced scripts to run at 3s — right during peak hydration TBT window
  // if (document.readyState === 'complete') {
  //   if (typeof requestIdleCallback !== 'undefined') {
  //     requestIdleCallback(runScript, { timeout: 3000 });
  //   } else { setTimeout(runScript, 1); }
  // } else {
  //   window.addEventListener('load', function() {
  //     if (typeof requestIdleCallback !== 'undefined') {
  //       requestIdleCallback(runScript, { timeout: 3000 });
  //     } else { setTimeout(runScript, 1); }
  //   }, { once: true });
  // }

  // NEW: wait for load event, then delay 3s to avoid hydration long tasks
  if (document.readyState === 'complete') {
    setTimeout(runScript, 3000);
  } else {
    window.addEventListener('load', function() {
      setTimeout(runScript, 3000);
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
