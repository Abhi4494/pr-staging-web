"use client";
import React from "react";
import Banner from "@/components/ui/sections/faqs/Banner";
import FaqAccordion from "@/components/ui/sections/faqs/FaqAccordion";
import { fetchFAQs } from "@/lib/faqs/api";
import CustomLoader from "@/components/ui/common/loader/LoaderV5";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";
import { useStaticPageData } from "@/hooks/useStaticPageData";

const Faqs = () => {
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

  const apiBody = {
    slug: "faqs",
  };

  const defaultH1Text = "Frequently Asked Question";
  const defaultBreadCrumb = "FAQs";

  const { h1Text, breadCrumb } = useStaticPageData(
    apiBody,
    defaultH1Text,
    defaultBreadCrumb,
  );

  return (
    <div>
      <Banner h1Text={h1Text || defaultH1Text} breadCrumb={breadCrumb}/>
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

export default Faqs;

// const faqs: API_FAQs[] = [];
// const response = await fetchFAQs();
// if (response && Array.isArray(response.data)) {
//   faqs.push(...response.data);
// }
