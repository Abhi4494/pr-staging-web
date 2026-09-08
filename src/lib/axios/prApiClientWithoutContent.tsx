import { createServiceClientWithoutSettingContent, resolveAdminApiBaseURL } from "./apiClient";

if(!process.env.NEXT_PUBLIC_LOCAL_BASE_URL){
    throw new Error("NEXT_PUBLIC_BASE_URI is not defined");
}

// OLD (preserved per memory rule): createServiceClientWithoutSettingContent(process.env.NEXT_PUBLIC_LOCAL_BASE_URL)
// See the 2026-09-08 outage-fix note in apiClient.ts — resolveAdminApiBaseURL()
// keeps the public URL for any browser call and only swaps to the internal
// localhost shortcut for server-side execution.
const prClientApiV2 = createServiceClientWithoutSettingContent(resolveAdminApiBaseURL());

export default prClientApiV2;