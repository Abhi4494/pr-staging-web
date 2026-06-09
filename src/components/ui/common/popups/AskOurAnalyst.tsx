// 2026-06-09 — Logic moved to shared PopupForm component.
// Config-specific values (icon, gradients, title, etc.) live here as a thin wrapper.
import { ChartColumn, CircleHelp } from "lucide-react";
import PopupForm, { PopupFormConfig, PopupFormProps } from "./PopupForm";

const config: PopupFormConfig = {
  formIdPrefix: "ask-an-analyst",
  headerIcon: <ChartColumn className="text-white" size={26} />,
  headerGradient:
    "linear-gradient(135deg, #615FFF 0%, #AD46FF 50%, #F6339A 100%)",
  title: "Ask Our Analyst",
  subtitle:
    "Get expert insights and personalized recommendations from our data analysts",
  messageIcon: <CircleHelp className="text-purple-1" size={16} />,
  accentGradient:
    "linear-gradient(135deg, #615FFF 0%, #AD46FF 50%, #F6339A 100%)",
  queryTypePrefix: "Ask Our Analyst",
};

type Props = Omit<PopupFormProps, "config">;

function AskOurAnalyst(props: Props) {
  return <PopupForm {...props} config={config} />;
}

export default AskOurAnalyst;
