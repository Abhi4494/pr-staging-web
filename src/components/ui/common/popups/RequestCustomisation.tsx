// 2026-06-09 — Logic moved to shared PopupForm component.
// Config-specific values (icon, gradients, title, etc.) live here as a thin wrapper.
//
// 2026-08-25 — MIGRATED TO THE v2 (EMR-parity) POPUP.
// The body now renders <PopupFormV2 /> instead of <PopupForm />, so this popup
// picks up the shared gradient header bar, the single-column field stack, the
// split dial-code pill, and — the reason for the migration — the corporate-email
// thank-you step driven by the submit response's `showCorporateStep`.
// ../PopupForm.tsx is untouched and still on disk as the rollback path.
import PopupFormV2, { PopupFormV2Props } from "./v2/PopupFormV2";
import { requestCustomisationConfigV2 } from "./v2/configs";

// OLD (pre-2026-08-25, preserved per repo rule "never delete old code") —
// restore by re-enabling this block and the two lines marked below:
//   import { MessageSquare, Sparkles } from "lucide-react";
//   import PopupForm, { PopupFormConfig, PopupFormProps } from "./PopupForm";
//
//   const config: PopupFormConfig = {
//     formIdPrefix: "request-customization",
//     headerIcon: <Sparkles className="text-white" size={26} />,
//     headerGradient: "linear-gradient(135deg, #2B7FFF 0%, #9810FA 100%)",
//     title: "Request Customisation",
//     subtitle: "Tell us about your specific needs and we'll get back to you",
//     messageIcon: <MessageSquare className="text-purple-1" size={16} />,
//     accentGradient: "linear-gradient(90deg, #2B7FFF 0%, #9810FA 100%)",
//     queryTypePrefix: "Request Customisation",
//   };
//
//   type Props = Omit<PopupFormProps, "config">;
//   function RequestCustomisation(props: Props) {
//     return <PopupForm {...props} config={config} />;
//   }

type Props = Omit<PopupFormV2Props, "config"> & {
  /** Trailing words after the report/product name in the header heading. */
  titleSuffix?: string;
};

function RequestCustomisation({ titleSuffix, ...props }: Props) {
  return (
    <PopupFormV2
      {...props}
      // The header heading is the report/product name (+ its page suffix); the
      // popup's own label moves to the subtitle line inside the preset.
      config={requestCustomisationConfigV2(props.resourceName, titleSuffix)}
    />
  );
}

export default RequestCustomisation;
