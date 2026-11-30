import { Price_Trend_Product_TYPE } from "@/types";
import CustomLoader from "../../common/loader/LoaderV5";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import useAuth from "@/hooks/useAuth";
import Btn from "../../common/Btn";
// 2026-07-10 — pilot-slug guard retired with the /price-trends/[slug] clean-room
// EXPERIMENT (backed up to dummy/old-code/2026-07-10/price-trends-slug-experiment).
// OLD (preserved per never-delete-old-code rule):
//   import { isPriceTrendPilotSlug } from "@/lib/price-trends/pilotProducts";

type Product = Price_Trend_Product_TYPE;

type Props = {
  productList: Product[];
  isLoading?: boolean;
};

function ProductList({ productList, isLoading }: Props) {
  const GRADIENT = {
    background: "linear-gradient(67deg, #E5EFF8 0%, #EBE1FF 100%)",
  };

  const isUserLoggedIn = useAuth();

  return (
    <>
      {/* Was `p-8` (32px each side) — tapered to `p-4 md:p-8` on 2026-05-05.
          On a 320px viewport the section's 64px horizontal padding combined
          with the inner grid wrapper's `p-4` (32px more) ate ~96px / 30% of
          the available width, making the product cards visibly cramped. The
          tapered version restores 16px on mobile and keeps the original 32px
          at md+ so desktop layout is unchanged. CWV-neutral (no LCP/INP/CLS
          impact — purely a horizontal-spacing change inside an existing
          flow-laid-out section). */}
      <section className="p-4 md:p-8">
        <div>
          {/* Typo fix on 2026-05-05: `grid-col-1` → `grid-cols-1`. The previous
              string was not a real Tailwind class, so below `sm` the grid had
              no `grid-template-columns` set and items fell back to a single
              auto-sized column by accident — the layout looked right but only
              incidentally. Restoring the intended `grid-cols-1` makes the
              mobile single-column layout explicit and prevents the next
              well-meaning refactor from "fixing" what looked broken. */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 p-4 rounded-lg"
            style={GRADIENT}
          >
            {!isLoading ? (
              productList && productList.length > 0 ? (
                productList.map((product) => {
                  const { id, name, link } = product;
                  // 2026-07-10 — /price-trends/[slug] experiment removed. Pilot
                  // branch dropped; all anonymous visitors fall through to the
                  // canonical /resource-center detail. Dashboard link unchanged.
                  // OLD (preserved per never-delete-old-code rule):
                  //   const url = isUserLoggedIn
                  //     ? `price-trend-dashboard${link}`
                  //     : isPriceTrendPilotSlug(link)
                  //       ? `/price-trends${link}-price-trends`
                  //       : `/resource-center${link}-price-trends`;
                  const url = isUserLoggedIn
                    ? `price-trend-dashboard${link}`
                    : `/resource-center${link}-price-trends`;
                  return (
                    <div
                      key={id}
                      className="text-center bg-white rounded border border-gray-4 industrial-product-card"
                    >
                      <Btn href={url} pressScale={0.98} className="p-2 block">
                        {name}
                      </Btn>
                    </div>
                  );
                })
              ) : (
                <div className="p-2 col-span-full flex items-center justify-center text-center">
                  <NoSearchResults placeholder="No Products found for given criteria." />
                </div>
              )
            ) : (
              <div className="p-6 col-span-full text-center flex justify-center">
                <CustomLoader />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductList;
