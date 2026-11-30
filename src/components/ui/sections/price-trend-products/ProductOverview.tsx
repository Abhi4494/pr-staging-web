// import { extractPlainTextMultipleTags } from "@/utils/helpers";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { cleanCmsHtml } from "@/utils/cleanCmsHtml";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";

type Props = {
  ref?: React.Ref<HTMLDivElement>;
};

function ProductOverview({ ref }: Props) {
  const { productName, otherDescription, priceTrendProductDetail, staticWords } =
    usePriceTrendProduct();

  if (!otherDescription) {
    return null;
  }

  let upperContent = cleanCmsHtml(
    (otherDescription as string).split("{{PRICE_TREND_PRODUCT_DETAIL}}")[0],
  );
  let lowerContent = cleanCmsHtml(
    (otherDescription as string).split("{{PRICE_TREND_PRODUCT_DETAIL}}")[1],
  );
  // W3C: some CMS entries wrap the placeholder itself in a heading
  // (`<h3>{{PRICE_TREND_PRODUCT_DETAIL}}</h3>`). The split then leaves an
  // unclosed `<h3>` at the end of the upper half and a stray `</h3>` at the
  // start of the lower half — the browser auto-closes the h3 at our wrapper
  // `</div>` and drops the orphan end tag ("Unclosed element h3", "End tag div
  // seen but there were open elements", "Stray end tag h3"). Drop BOTH halves
  // of the pair, and only when the tag names match, so no real markup is lost.
  // `<p>` is covered too (`<p>{{PRICE_TREND_PRODUCT_DETAIL}}</p>` → "No p
  // element in scope but a p end tag seen", seen on acetone-price-trends).
  const danglingOpen = upperContent.match(/<(h[1-6]|p)(?:\s[^>]*)?>\s*$/i);
  if (danglingOpen) {
    const closeTag = `</${danglingOpen[1].toLowerCase()}>`;
    const trimmedLower = lowerContent.trimStart();
    if (trimmedLower.toLowerCase().startsWith(closeTag)) {
      upperContent = upperContent.slice(
        0,
        upperContent.length - danglingOpen[0].length,
      );
      lowerContent = trimmedLower.slice(closeTag.length);
    }
  }

  if (!!priceTrendProductDetail) {
    const {
      // product_id: id,
      HSCode,
      ChemicalFormula,
      CASNumber,
      MolecularWeight,
      product_other_info_one: firstTable,
      country_region: regions,
      product_other_info_two: secondTable,
    } = priceTrendProductDetail;

    const showRegions = isArrayValidAndNotEmpty(
      regions as Record<string, string>[],
    );
    const showSecondTable = isArrayValidAndNotEmpty(
      secondTable as Record<string, string>[],
    );

    // ── Product Detail box visibility flags ───────────────────────────────
    // The rounded-2xl white box used to render even when every cell inside
    // it was empty, leaving a hollow padded card under the "Product Detail"
    // heading (see screenshot bug). We now compute presence per-field and
    // hide the whole heading+box when nothing inside has data.
    const showHsCode = !!HSCode;
    const showChemicalFormula = !!ChemicalFormula;
    const showCasNumber = !!CASNumber;
    const showMolecularWeight = !!MolecularWeight;
    // firstTable can also be undefined from the API — using the array helper
    // both gates the .map below and prevents a crash when the field is null.
    const showFirstTable = isArrayValidAndNotEmpty(
      firstTable as Record<string, string>[],
    );
    // Master flag: any of the 4 grid cells OR any row in the first k/v table.
    const showProductDetailBox =
      showHsCode ||
      showChemicalFormula ||
      showCasNumber ||
      showMolecularWeight ||
      showFirstTable;

      const productDetailText = staticWords?.product_detail || "Product Detail";
      const regionalCoverageText = staticWords?.regional_coverage || "Regional Coverage";
      const hsCodeText = staticWords?.hs_code || "Hs Code";
      const chemicalFormulaText = staticWords?.chemical_formula || "Chemical Formula";
      const casNumberText = staticWords?.cas_number || "Cas Number";
      const molecularWeightText = staticWords?.molecular_weight || "Molecular Weight";

    return (
      <>
        <div ref={ref} className="price-trend-product-overview">
          <div
            className="data-container upper-data-container-1"
            dangerouslySetInnerHTML={{ __html: upperContent }}
          ></div>
          <div className="gradient-header-acetoin md:px-[36px] px-4 md:py-12 py-6">
            {/* Heading + white card render only when there's at least one
                field/row to display. Otherwise we end up with a padded empty
                box under "Acetoin Product Detail" (the original bug). */}
            {showProductDetailBox && (
              <div className="w-full mx-auto">
                <h3
                  className="text-center md:text-3xl text-2xl  font-normal text-purple-2 mb-6"
                  //   dangerouslySetInnerHTML={{ __html: h3[1] }}
                >
                  {productName} {productDetailText || "Product Detail"}
                </h3>
                <div className="rounded-2xl  md:p-10 p-6  bg-[rgba(255,255,255,0.5)]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                    {showHsCode && (
                      <div>
                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
                          {hsCodeText || "Hs Code"}
                        </div>
                        <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
                          {/* 29012400 */}
                          {HSCode as string}
                        </div>
                      </div>
                    )}
                    {showChemicalFormula && (
                      <div>
                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
                          {chemicalFormulaText || "Chemical Formula"}
                        </div>
                        <div
                          className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center"
                          dangerouslySetInnerHTML={{
                            __html: ChemicalFormula as TrustedHTML,
                          }}
                        ></div>
                      </div>
                    )}
                    {showCasNumber && (
                      <div>
                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg main-lora  font-normal">
                          { casNumberText || "Cas Number"}
                        </div>
                        <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
                          {/* 513-86-0 */}
                          {CASNumber as string}
                        </div>
                      </div>
                    )}
                    {showMolecularWeight && (
                      <div>
                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
                          {molecularWeightText || "Molecular Weight"}
                        </div>
                        <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
                          {/* 88.104g/mol */}
                          {MolecularWeight as string}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gate the .map on showFirstTable — firstTable can be
                      undefined/null from the API and the unguarded .map
                      would crash the page. */}
                  {showFirstTable &&
                    (firstTable as Record<string, string>[]).map(
                      (row, index: number, arr) => {
                        const { key, value } = row;
                        const isLastIndex = index === arr.length - 1;
                        return (
                          <div
                            key={index}
                            className={`${
                              !isLastIndex ? "mb-2" : ""
                            } bg-white border border-gray-4 rounded-md py-4 px-6 flex items-center flex-wrap md:gap-10`}
                          >
                            <span className="font-medium text-lg text-left block  md:w-[20%]">
                              {key}
                            </span>
                            <p className="text-black-1 leading-[1.8] md:w-[70%] mt-1">
                              {value}
                            </p>
                          </div>
                        );
                      },
                    )}
                </div>
              </div>
            )}

            {(showRegions || showSecondTable) && (
              <div className={`space-y-6 ${showProductDetailBox ? "pt-8 mt-4" : ""}`}>
                {showRegions && (
                  <>
                    <h3 className="md:text-3xl text-2xl font-medium text-purple-1  mb-8">
                      {regionalCoverageText || "Regional Coverage"}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                      {(regions as Record<string, string>[]).map(
                        (region, index) => {
                          const { key, value } = region;
                          return (
                            <div
                              key={index}
                              className="bg-white-50  rounded-lg  hover:shadow-lg transition-shadow duration-300"
                            >
                              <h4 className="text-xl rounded-t-lg  text-center bg-purple-2 text-white p-2 font-medium mb-2">
                                {key}
                              </h4>
                              <div className="list-disc py-2 px-4 leading-[1.8] text-black-1 space-y-1 text-left">
                                {value}
                              </div>
                            </div>
                          );
                        },
                      )}
                    </div>
                  </>
                )}

                {showSecondTable && (
                  <div className=" bg-white-50 p-6  rounded-lg  hover:shadow-lg transition-shadow duration-300">
                    <div className="space-y-2">
                      {(secondTable as Record<string, string>[]).map(
                        (row, index: number) => {
                          const { key, value } = row;
                          return (
                            <p
                              key={index}
                              className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4"
                            >
                              <span className="sm:pr-4 text-left text-black-1 main-lora font-medium text-lg mb-2 sm:mb-0 w-full sm:w-3/10">
                                {key}
                              </span>
                              <span className="text-black-2 w-full sm:w-7/10">
                                {/* {US$ (Data can also be provided in local currency)} */}
                                {value}
                              </span>
                            </p>
                          );
                        },
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div
            className="data-container lower-data-container-1"
            dangerouslySetInnerHTML={{ __html: lowerContent }}
          ></div>
        </div>
      </>
    );
  } else {
    return (
      <>
        <div ref={ref} className="price-trend-product-overview">
          <div
            className="data-container data-container-2"
            dangerouslySetInnerHTML={{ __html: upperContent }}
          ></div>
        </div>
      </>
    );
  }
}

export default ProductOverview;

{
  /* About {productName ?? "Acetoin"} */
}
{
  /* {h3[0]} */
}
{
  /* </h4> */
}
{
  /* Acetoin is a faint yellow compound with high solubility in water, and
  it’s a member of the ketone family. It has a buttery sweet odor and
  thus is extensively used in the flavors and fragrance sector. In food
  and flavoring industries, it is produced by the microbial fermentation
  process to give the food products a creamy, sweet taste. In addition
  to this, it is also a central component of the pharmaceutical and
  chemical synthesis sector. */
}

{
  /* Acetoin Product Detail
    </h5> */
}

{
  /* <div className="bg-white border  border-gray-4 rounded-md py-4 px-6 mb-4 flex items-center flex-wrap gap-10">
  <span className="font-semibold text-lg  block  md:w-[20%]">
  Industrial Uses
  </span>
  <p className="md:text-lg text-base text-black-1 md:w-[70%] mt-1">
  Food Flavoring, Microbial Fermentation, Pharmaceuticals,
  Fragrance and Perfume industries, Beverage Production
  </p>
  </div>
  
  <div className="bg-white border border-gray-4 rounded-md py-4 px-6 flex items-center flex-wrap gap-10">
  <span className="font-semibold text-lg  block md:w-[20%]">
  Supplier Database
  </span>
  <p className="md:text-lg text-base text-black-1  md:w-[70%] mt-1">
  Sinopec, Braskem, Shell Chemical, CNPC, BASF, LyondellBasell,
  Ineos OandP
  </p>
  </div> */
}

{
  /* {region.countries.map((country, countryIndex) => (
        <span key={countryIndex}>
        {country}
        {countryIndex < region.countries.length - 1 && ", "}
        </span>
        ))} */
}

{
  /* <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
  <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
    Currency
  </span>
  <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
    US$ (Data can also be provided in local currency)
    </span>
</p>

<p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
<span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
Supplier Database availability
</span>
<span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
Yes
</span>
</p>

<p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
<span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
Customize Scope
</span>
<span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
The report can be customized as per the requirements of the
customer
</span>
</p>

<p className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
<span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
Post-Sale Analyst Support
</span>
<span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
360-degree analyst support after report delivery
</span>
</p> */
}
// const regions1 = [
//   {
//     name: "Asia Pacific",
//     countries: [
//       "China",
//       "India",
//       "Indonesia",
//       "Pakistan",
//       "Bangladesh",
//       "Japan",
//       "Philippines",
//       "Vietnam",
//       "Iran",
//       "Thailand",
//       "South Korea",
//       "Iraq",
//       "Saudi Arabia",
//       "Malaysia",
//       "Nepal",
//       "Taiwan",
//       "Sri Lanka",
//       "UAE",
//       "Israel",
//       "Hong Kong",
//       "Singapore",
//       "Oman",
//       "Kuwait",
//       "Qatar",
//       "Australia",
//       "New Zealand",
//     ],
//   },
//   {
//     name: "Europe",
//     countries: [
//       "Germany",
//       "France",
//       "United Kingdom",
//       "Italy",
//       "Spain",
//       "Russia",
//       "Turkey",
//       "Netherlands",
//       "Poland",
//       "Sweden",
//       "Belgium",
//       "Austria",
//       "Ireland",
//       "Switzerland",
//       "Norway",
//       "Denmark",
//       "Romania",
//       "Finland",
//       "Czech Republic",
//       "Portugal",
//       "Greece",
//     ],
//   },
//   {
//     name: "North America",
//     countries: ["United States", "Canada"],
//   },
//   {
//     name: "Latin America",
//     countries: [
//       "Brazil",
//       "Mexico",
//       "Argentina",
//       "Colombia",
//       "Chile",
//       "Ecuador",
//       "Peru",
//     ],
//   },
//   {
//     name: "Africa",
//     countries: ["South Africa", "Nigeria", "Egypt", "Algeria", "Morocco"],
//   },
// ];
