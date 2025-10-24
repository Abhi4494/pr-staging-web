import React from 'react'
import { useAboutUsProps } from './AboutUsContainer';

const WhyChoose = () => {
  const {whyChooseRef} = useAboutUsProps();
  return (
    <section ref={whyChooseRef} className="stn-pad-x py-6 md:py-12 mb-0" id="why-choose-sec">

    </section>
  );
};

export default WhyChoose;