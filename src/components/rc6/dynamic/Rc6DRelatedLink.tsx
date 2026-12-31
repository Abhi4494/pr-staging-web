"use client";

import useAuth from "@/hooks/useAuth";

/** Related-commodity name link. Anonymous -> the resource-center page (`href`); logged in -> the price-trend dashboard, like every other
 * product list on the site (ProductList, PriceTrendList, CommodityDashboard ...). SSR renders the anonymous link, the hook swaps it after /api/auth answers. */
export default function Rc6DRelatedLink({ href, dashboardHref, children }: { href: string; dashboardHref: string; children: React.ReactNode }) {
  const isUserLoggedIn = useAuth();
  return <a href={isUserLoggedIn ? dashboardHref : href}>{children}</a>;
}
