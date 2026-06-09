// 2026-06-09 — Logic moved to shared PopupForm component.
// Config-specific values (icon, gradients, title, etc.) live here as a thin wrapper.
import { MessageSquare, ShoppingCart } from "lucide-react";
import PopupForm, { PopupFormConfig, PopupFormProps } from "./PopupForm";

const config: PopupFormConfig = {
  formIdPrefix: "inquiry-before-buying",
  headerIcon: <ShoppingCart className="text-white" size={26} />,
  headerGradient:
    "linear-gradient(135deg, #AD46FF 0%, #8E51FF 50%, #615FFF 100%)",
  title: "Inquiry Before Buying",
  subtitle:
    "Have questions before making a purchase? We're here to help you make the right decision",
  messageIcon: <MessageSquare className="text-purple-1" size={16} />,
  accentGradient:
    "linear-gradient(135deg, #AD46FF 0%, #8E51FF 50%, #615FFF 100%)",
  queryTypePrefix: "Inquiry Before Buying",
};

type Props = Omit<PopupFormProps, "config">;

function InquiryBeforeBuying(props: Props) {
  return <PopupForm {...props} config={config} />;
}

export default InquiryBeforeBuying;
