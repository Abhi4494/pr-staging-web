"use client";
// Client boundary for the reused lead-capture form.
//
// `ContactForm` (common/schedule-demo/ContactForm) is itself NOT marked
// "use client" — it relied on its only original parent (ScheduleADemo) being a
// client component. Imported straight into our SERVER section tree it pulls in
// FormProviderV2 → createContext/useState/useRouter and Next throws
// "needs `createContext` ... mark as use client". This one-line boundary gives
// the form (and its captcha) a proper client island without touching the
// shared ContactForm file. Layout is fixed → CLS-safe.
import ContactForm from "../../common/schedule-demo/ContactForm";

export default function DemoForm() {
  return <ContactForm />;
}
