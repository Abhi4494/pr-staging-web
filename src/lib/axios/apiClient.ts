import axios from "axios";


if (!process.env.NEXT_PUBLIC_LOCAL_BASE_URL) {
  throw new Error("NEXT_PUBLIC_LOCAL_BASE_URL is not defined");
}

if (!process.env.NEXT_PUBLIC_API_KEY) {
  throw new Error("NEXT_PUBLIC_API_KEY is not defined");
}


const baseURL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
const apiKey = process.env.NEXT_PUBLIC_API_KEY;

export function getServiceUrl(servicePath: string) {
  if (servicePath.startsWith("http://") || servicePath.startsWith("https://")) {
    return servicePath;
  }

  return `${baseURL}${servicePath}`;
}

export function createServiceClient(servicePath: string) {
  return axios.create({
    baseURL: getServiceUrl(servicePath),
    timeout: 30000,
    headers: {
      "x-auth-token": `${apiKey}`,  // Send the x-auth-token in the header
      "Content-Type": "application/json",   // Optional: ensure the correct content type
    },
  });
}

export function createServiceClientWithoutSettingContent(servicePath: string) {
  return axios.create({
    baseURL: getServiceUrl(servicePath),
    timeout: 30000,
    headers: {
      "x-auth-token": `${apiKey}`,  // Send the x-auth-token in the header
      // "Content-Type": "application/json",   // Optional: ensure the correct content type
    },
  });
}
// http://localhost:3000/industrial-products-list