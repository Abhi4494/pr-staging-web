import { SEO } from "@/data/seoConstants";
import { capitalize } from "@/utils/helpers";

/**
 * Generates a BreadcrumbList schema.
 *
 * @param breadcrumbs - Either:
 *   - Record<string, string>[]: [{ "Label": "url-slug" }]
 *   - string[]: ["url-slug"] — label is derived from the slug
 *
 * "Home" is always position 1, path is position 2.
 * Breadcrumb paths should NOT start with "/".
 */
export function generateBreadcrumbSchema(
  breadcrumbs: Record<string, string>[] | string[],
) {
  const baseUrl = SEO.BASE_URL;

  const items: { name: string; url: string }[] = [];
  let cumulativePath = baseUrl;
  let absolutePath = baseUrl;

  for (const crumb of breadcrumbs) {
    if (typeof crumb === "string") {
      // string — derive label from slug
      const name = capitalize(crumb);
      cumulativePath += `/${crumb}`;
      items.push({ name, url: cumulativePath });
    } else {
      // Record<string, string> — key is label, value is path segment
      const { name, url, href } = crumb;
      if (!!url) {
        cumulativePath += `/${url}`;
        items.push({ name: capitalize(name), url: cumulativePath });
      }
      if (!!href) {
        absolutePath = `${baseUrl}/${href}`;
        items.push({ name: capitalize(name), url: absolutePath });
      }
    }
  }

  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: item.url,
      })),
    ],
  };
}
