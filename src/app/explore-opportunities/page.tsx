"use client";
import PartofourTeam from '@/components/ui/sections/career/PartofourTeam';
import Contact from '@/components/ui/sections/contact-us/Contact';
import Banner from '@/components/ui/sections/explore-opportunities/Banner';
import Jobfilter from '@/components/ui/sections/explore-opportunities/Jobfilter';
import React from 'react'

const ExploreOpportunities = () => {
  return (
    <div>
      <Banner/>
      <Jobfilter/>
      <PartofourTeam/>
      <Contact/>
    </div>
  );
};

export default ExploreOpportunities;