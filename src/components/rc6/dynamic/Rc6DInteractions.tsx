"use client";

import { useEffect } from "react";
import initRc6d from "./rc6d-interactions";

/** Dynamic-page copy of Rc6Interactions (separate so the static /resource-center/v6 is never affected). */
export default function Rc6DInteractions() {
  useEffect(() => initRc6d(), []);
  return null;
}
