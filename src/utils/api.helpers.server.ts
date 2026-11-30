
import { headers } from "next/headers";

export async function getRootUrl() {
  const h = await headers();

  const protocol =
    h.get("x-forwarded-proto") ?? "https";
  const host =
    h.get("x-forwarded-host") ?? h.get("host");

  return `${protocol}://${host}`;
}