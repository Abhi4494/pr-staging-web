type Props = {
  title?: string;
  // paragraphs — legacy prop, still supported for the static dummy at
  // src/app/author/page.tsx and any consumer that wants per-paragraph
  // string control. New consumers should prefer `html` (below).
  paragraphs?: string[];
  // html — full bio markup straight from the rich-text editor / backend.
  // When provided, takes precedence over `paragraphs`. The HTML is
  // injected via dangerouslySetInnerHTML so that <p>, <br>, <strong>,
  // <em>, <a>, and HTML entities (&mdash;, &nbsp;, etc.) all render
  // correctly without the lossy <p>-extraction we used in v1.
  //
  // Why drop the paragraphs[] array (D-7c failure on 2026-04-28):
  //   The split-on-</p> approach merged <br>-separated lines, ate <strong>
  //   tags, and left HTML entities as literal text ("&mdash;" instead of
  //   an em dash). Switching to dangerouslySetInnerHTML aligns with the
  //   ~10 existing usages elsewhere in the codebase (trust-backend
  //   convention — see CLAUDE.md and TC-C1 in the backend test cases).
  //   <script> tags are still safe via innerHTML (not executed by HTML5).
  html?: string | null;
};

function AuthorIntroduction({
  title = "Introduction",
  paragraphs = [
    "With over two decades of experience across market research, sales management, and business strategy, Vishal Ranjan is a dynamic professional combining analytical excellence with customer-centric innovation that drives organizational growth.",
    "Vishal's leadership journey spans multiple industries, including processed food, chemicals, retail, and international business, where he has consistently leveraged supply chain insights to enhance efficiency and customer satisfaction. His tenure includes anchoring a 45% CAGR in his highest business line for two successive years and driving cross-functional alignment through actionable market insights.",
    "He is passionate about bridging traditional business models with cutting-edge technology—inspiring supply chain, e-commerce, and believing customer-centric innovations that align with evolving market trends—all while upholding quality standards.",
  ],
  html,
}: Props) {
  return (
    <section className="stn-pad-x pt-[40px] md:pt-[60px] pb-0">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Left — Title with accent bar */}
        <div className="md:col-span-4 lg:col-span-3">
          <div className="w-[80px] h-[4px] bg-[#9810FA] mb-2" />
          <h2 className="font-heading text-[36px] font-medium leading-[40px] text-[#101828]">
            {title}
          </h2>
        </div>

        {/* Right — Paragraphs */}
        {/*
          Two render branches share the same column class so the visual
          rhythm is identical:
            - HTML branch (preferred): inject the backend's rendered HTML
              and apply paragraph + inline-element styles via Tailwind
              descendant selectors. `space-y-6` handles vertical rhythm
              between top-level <p> children just like the array branch.
            - Array branch (legacy): kept for the static dummy and any
              consumer that wants per-paragraph control. Old behaviour
              fully preserved (per the "never delete old code" repo rule).
        */}
        {html ? (
          <div
            className="md:col-span-8 lg:col-span-9 space-y-6 [&_p]:text-base [&_p]:text-[#364153] [&_p]:leading-[26px] [&_strong]:font-semibold [&_em]:italic [&_a]:text-[#6B46C1] [&_a]:underline [&_a:hover]:text-[#5B3AA8] [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:text-base [&_li]:text-[#364153] [&_li]:leading-[26px]"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          // Legacy paragraphs[] branch — used by the dummy at /author and
          // any caller that hasn't migrated to `html`. Untouched so the
          // dummy continues to render verbatim.
          <div className="md:col-span-8 lg:col-span-9 space-y-6">
            {paragraphs.map((text, idx) => (
              <p key={idx} className="text-base text-[#364153] leading-[26px]">
                {text}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Bottom divider */}
      <hr className="mt-[40px] md:mt-[60px] border-gray-4" />
    </section>
  );
}

export default AuthorIntroduction;
