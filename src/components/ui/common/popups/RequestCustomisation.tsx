// 2026-06-09 — Logic moved to shared PopupForm component.
// Config-specific values (icon, gradients, title, etc.) live here as a thin wrapper.
import { MessageSquare, Sparkles } from "lucide-react";
import PopupForm, { PopupFormConfig, PopupFormProps } from "./PopupForm";

const config: PopupFormConfig = {
  formIdPrefix: "request-customization",
  headerIcon: <Sparkles className="text-white" size={26} />,
  headerGradient: "linear-gradient(135deg, #2B7FFF 0%, #9810FA 100%)",
  title: "Request Customisation",
  subtitle: "Tell us about your specific needs and we'll get back to you",
  messageIcon: <MessageSquare className="text-purple-1" size={16} />,
  accentGradient: "linear-gradient(90deg, #2B7FFF 0%, #9810FA 100%)",
  queryTypePrefix: "Request Customisation",
};

type Props = Omit<PopupFormProps, "config">;

function RequestCustomisation(props: Props) {
  return <PopupForm {...props} config={config} />;
}

export default RequestCustomisation;
