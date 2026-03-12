"use client";
import React from "react";
import Banner from "./Banner";
import FaqAccordion from "./FaqAccordion";
import { fetchFAQs } from "@/lib/faqs/api";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";

interface Props {
  h1Text?: string;
  breadCrumb?: string;
}

const PageContainer = ({ h1Text, breadCrumb }: Props) => {
  const [faqs, setFaqs] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadFaqs = async () => {
      setLoading(true);
      try {
        const response = await fetchFAQs();
        if (response && Array.isArray(response.data)) {
          setFaqs(response.data);
        }
      } catch (err) {
        console.error("Error loading FAQs:", err);
        setFaqs([]);
      } finally {
        setLoading(false);
      }
    };
    loadFaqs();
  }, []);

  return (
    <div>
      <Banner h1Text={h1Text || "Frequently Asked Question"} breadCrumb={breadCrumb} />
      {loading && !isArrayValidAndNotEmpty(faqs) ? (
        <div className="flex justify-center items-center py-20">
          <CustomLoader />
        </div>
      ) : (
        <FaqAccordion apiFaqs={faqs} />
      )}
    </div>
  );
};

export default PageContainer;
