import { createServiceClientWithoutSettingContent } from "./apiClient";

if(!process.env.NEXT_PUBLIC_LOCAL_BASE_URL){
    throw new Error("NEXT_PUBLIC_BASE_URI is not defined");
}

const prClientApiV2 = createServiceClientWithoutSettingContent(process.env.NEXT_PUBLIC_LOCAL_BASE_URL);

export default prClientApiV2;