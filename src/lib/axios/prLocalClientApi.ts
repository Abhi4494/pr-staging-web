import { createServiceClient, resolveAdminApiBaseURL } from "./apiClient";

if(!process.env.NEXT_PUBLIC_LOCAL_BASE_URL){
    throw new Error("NEXT_PUBLIC_BASE_URI is not defined");
}

// OLD (preserved per memory rule): createServiceClient(process.env.NEXT_PUBLIC_LOCAL_BASE_URL)
// Was always the PUBLIC admin domain, even for server-side calls — see the
// 2026-09-08 outage-fix note in apiClient.ts. resolveAdminApiBaseURL() keeps
// this exact public URL for any browser call (this module is also used
// client-side, e.g. UpdateCenter.tsx) and only swaps to the internal
// localhost shortcut for server-side execution.
const prLocalClientApi = createServiceClient(resolveAdminApiBaseURL());

export default prLocalClientApi;