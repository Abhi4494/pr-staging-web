// common types
export type OnChangeValue = (value: string) => void;







// types.ts
export type ProductDetailsData = {
  productName: string;
  scope: {
    manufacturingProcess: string;
    variableCost: string;
    rawMaterialSpec: string;
    fixedCost: string;
    landSiteCost: string;
    financialCost: string;
    otherCost: string;
  };
  meta: {
    currency: string;
    customizationScope: string;
    postSaleSupport: string;
    deliveryFormat: string;
  };
};


export type ManufacturingInfo = {
  rawMaterialIntro: string;
  processIntro: string;
  processes: {
    title: string;
    description: string;
  }[];
  productDescription: string;
};

// types.ts
export type Report = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  details: string;
  price: {
    old: string;
    current: string;
  };
  tag: string;
};
