// utils/parseScripts.ts

export type ParsedScript = {
  type: "inline" | "external" | "meta";
  content?: string;    // for inline scripts
  src?: string;        // for external scripts
  attrs?: Record<string, string>; // for meta tags or extra attributes
};

export function parseHTMLString(html: string): ParsedScript[] {
  const parsed: ParsedScript[] = [];

  // Match external scripts: <script src="..."></script>
  const externalScriptRegex = /<script([^>]*)src=['"]([^'"]+)['"]([^>]*)>/gi;
  let match;
  while ((match = externalScriptRegex.exec(html)) !== null) {
    const attrsString = match[1] + match[3];
    const attrs = parseAttrs(attrsString);
    parsed.push({
      type: "external",
      src: match[2],
      attrs,
    });
  }

  // Match inline scripts: <script>...</script>
  const inlineScriptRegex = /<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/gi;
  while ((match = inlineScriptRegex.exec(html)) !== null) {
    const content = match[1].trim();
    if (content) {
      parsed.push({
        type: "inline",
        content,
      });
    }
  }

  // Match meta tags: <meta ... />
  const metaRegex = /<meta([^>]+)>/gi;
  while ((match = metaRegex.exec(html)) !== null) {
    const attrs = parseAttrs(match[1]);
    parsed.push({
      type: "meta",
      attrs,
    });
  }

  return parsed;
}

// Helper to parse attribute string into key-value object
function parseAttrs(attrsString: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRegex = /(\w[\w-]*)(?:=['"]([^'"]*)'"|(?=\s|$))/g;
  let match;
  while ((match = attrRegex.exec(attrsString)) !== null) {
    attrs[match[1]] = match[2] || "";
  }
  return attrs;
}