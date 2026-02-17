// components/ScriptInjector.tsx
// "use client";

import { ParsedScript } from "@/utils/parsedScripts";
import Script from "next/script";

type Props = {
  scripts: ParsedScript[];
};

export default function ScriptInjector({ scripts }: Props) {

  return (
    <>
      {scripts.map((script, idx) => {
        if (script.type === "external" && script.src) {
          return (
            <Script
              key={idx}
              id={`external-script-${idx}`}
              src={script.src}
              strategy="lazyOnload" // Loads after page is fully loaded
              {...script.attrs}
            />
          );
        }

        if (script.type === "inline" && script.content) {
          return (
            <Script
              key={idx}
              id={`inline-script-${idx}`}
              strategy="lazyOnload" // Loads after page is fully loaded
              dangerouslySetInnerHTML={{ __html: script.content }}
            />
          );
        }

        // Meta tags
        if (script.type === "meta" && script.attrs) {
          return <meta key={idx} {...script.attrs} />;
        }

        return null;
      })}
    </>
  );
}