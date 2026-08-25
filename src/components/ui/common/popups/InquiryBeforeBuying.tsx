// 2026-06-09 — Logic moved to shared PopupForm component.
// Config-specific values (icon, gradients, title, etc.) live here as a thin wrapper.
//
// 2026-08-25 — MIGRATED TO THE v2 (EMR-parity) POPUP. See the note in
// ./RequestCustomisation.tsx — same swap, same reason (shared header bar +
// the corporate-email thank-you step). ../PopupForm.tsx is untouched.
import PopupFormV2, { PopupFormV2Props } from "./v2/PopupFormV2";
import { inquiryBeforeBuyingConfigV2 } from "./v2/configs";

// OLD (pre-2026-08-25, preserved per repo rule "never delete old code") —
// restore by re-enabling this block and dropping the v2 body below:
//   import { MessageSquare, ShoppingCart } from "lucide-react";
//   import PopupForm, { PopupFormConfig, PopupFormProps } from "./PopupForm";
//
//   const config: PopupFormConfig = {
//     formIdPrefix: "inquiry-before-buying",
//     headerIcon: <ShoppingCart className="text-white" size={26} />,
//     headerGradient:
//       "linear-gradient(135deg, #AD46FF 0%, #8E51FF 50%, #615FFF 100%)",
//     title: "Inquiry Before Buying",
//     subtitle:
//       "Have questions before making a purchase? We're here to help you make the right decision",
//     messageIcon: <MessageSquare className="text-purple-1" size={16} />,
//     accentGradient:
//       "linear-gradient(135deg, #AD46FF 0%, #8E51FF 50%, #615FFF 100%)",
//     queryTypePrefix: "Inquiry Before Buying",
//   };
//
//   type Props = Omit<PopupFormProps, "config">;
//   function InquiryBeforeBuying(props: Props) {
//     return <PopupForm {...props} config={config} />;
//   }

type Props = Omit<PopupFormV2Props, "config"> & {
  /** Trailing words after the report/product name in the header heading. */
  titleSuffix?: string;
};

function InquiryBeforeBuying({ titleSuffix, ...props }: Props) {
  return (
    <PopupFormV2
      {...props}
      config={inquiryBeforeBuyingConfigV2(props.resourceName, titleSuffix)}
    />
  );
}

export default InquiryBeforeBuying;
