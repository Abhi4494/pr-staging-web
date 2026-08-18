"use client";

/**
 * DpwAutoContactModal — mounts the Contact Us modal OPEN on every page
 * load/refresh (2026-08-18 brief: like napes, /dpw is the QR-code landing
 * page, and the contact modal must greet the visitor each time the page
 * opens or is refreshed — deliberately NOT session/localStorage-gated).
 *
 * Flow: modal (open on mount) → successful submit → modal closes +
 * DpwThankYouPopup opens → visitor closes it and continues to the page.
 */
import { useState } from "react";
import ContactModal from "./ContactModal";
import DpwThankYouPopup from "./DpwThankYouPopup";

export default function DpwAutoContactModal() {
  // open=true on mount = auto-open on every load/refresh.
  const [modalOpen, setModalOpen] = useState(true);
  const [thanksOpen, setThanksOpen] = useState(false);

  return (
    <>
      <ContactModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={() => {
          // API confirmed — swap the form for the thank-you popup.
          setModalOpen(false);
          setThanksOpen(true);
        }}
      />
      <DpwThankYouPopup open={thanksOpen} onClose={() => setThanksOpen(false)} />
    </>
  );
}
