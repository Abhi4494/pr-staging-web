"use client"
import Banner from '@/components/ui/sections/industries/Banner';
import IndusGint from '@/components/ui/sections/industries/IndusGint';
import IndustriesGrid from '@/components/ui/sections/industries/IndustriesGrid';
import React from 'react'

const Industries = () => {
  return (
    <>
      <Banner />
      <IndustriesGrid />
      <IndusGint />
    </>
  );
};

export default Industries;