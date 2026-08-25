// 2026-06-09 — Logic moved to shared PopupForm component.
// Config-specific values (icon, gradients, title, etc.) live here as a thin wrapper.
//
// 2026-08-25 — MIGRATED TO THE v2 (EMR-parity) POPUP. See the note in
// ./RequestCustomisation.tsx — same swap, same reason (shared header bar +
// the corporate-email thank-you step). ../PopupForm.tsx is untouched.
import PopupFormV2, { PopupFormV2Props } from "./v2/PopupFormV2";
import { askOurAnalystConfigV2 } from "./v2/configs";

// OLD (pre-2026-08-25, preserved per repo rule "never delete old code") —
// restore by re-enabling this block and dropping the v2 body below:
//   import { ChartColumn, CircleHelp } from "lucide-react";
//   import PopupForm, { PopupFormConfig, PopupFormProps } from "./PopupForm";
//
//   const config: PopupFormConfig = {
//     formIdPrefix: "ask-an-analyst",
//     headerIcon: <ChartColumn className="text-white" size={26} />,
//     headerGradient:
//       "linear-gradient(135deg, #615FFF 0%, #AD46FF 50%, #F6339A 100%)",
//     title: "Ask Our Analyst",
//     subtitle:
//       "Get expert insights and personalized recommendations from our data analysts",
//     messageIcon: <CircleHelp className="text-purple-1" size={16} />,
//     accentGradient:
//       "linear-gradient(135deg, #615FFF 0%, #AD46FF 50%, #F6339A 100%)",
//     queryTypePrefix: "Ask Our Analyst",
//   };
//
//   type Props = Omit<PopupFormProps, "config">;
//   function AskOurAnalyst(props: Props) {
//     return <PopupForm {...props} config={config} />;
//   }

type Props = Omit<PopupFormV2Props, "config"> & {
  /** Trailing words after the report/product name in the header heading. */
  titleSuffix?: string;
};

function AskOurAnalyst({ titleSuffix, ...props }: Props) {
  return (
    <PopupFormV2
      {...props}
      config={askOurAnalystConfigV2(props.resourceName, titleSuffix)}
    />
  );
}

export default AskOurAnalyst;
