"use client";

import dynamic from "next/dynamic";
import Toastify from "./toaster/v1/Toast";

const LiveChat = dynamic(() => import("./LiveChatWidget"), {
  ssr: false,
});

const CookiesStrip = dynamic(() => import("./CookiesStrip"), {
  ssr: false,
});

export default function ClientOnlyWidgets() {
  return (
    <>
      <Toastify />
      <LiveChat />
      <CookiesStrip />
    </>
  );
}
