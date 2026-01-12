"use client";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import NoSearchResults from "../../common/defaults/NoSearchResults";
import Banner from "./Banner";
import Packaging from "../report-center/Packaging";
import PriceTrendList from "./PriceTrendList";
import { Price_Trend_Product_TYPE } from "@/types";

interface IndustryWiseFilterReportsResponse {
  ok: boolean;
  package: {
    name: string;
    image: string;
    description: string;
    breadcrumb: string;
  };
  body: {
    category_id: string;
    search_text: string;
  };
  productsData: Price_Trend_Product_TYPE[];
}

interface Props {
  slug?: string;
  response: IndustryWiseFilterReportsResponse;
}

function PriceTrendContainer(props: Props) {
  const {
    response: {
      package: { name, image, description, breadcrumb },
      productsData: products = [],
    },
  } = props;

  const isReportsValid = isArrayValidAndNotEmpty(products) ? (
    <>
      <PriceTrendList products = {products} />
    </>
  ) : (
    <>
      <NoSearchResults className="my-[50px] text-center justify-center" />
    </>
  );

  return (
    <>
      <Banner h1Text={name} breadcrumb={breadcrumb} />
      <Packaging h2Text={name} image={image} description={description} />
      {isReportsValid}
    </>
  );
}

export default PriceTrendContainer;
