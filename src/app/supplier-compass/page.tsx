"use client";
import Banner from '@/components/ui/sections/supplier-compass/Banner';
import SupplierRisk from '@/components/ui/sections/supplier-compass/SupplierRisk';
import SupplierScouting from '@/components/ui/sections/supplier-compass/SupplierScouting';
import React from 'react'

const SupplierCompass = () => {
  return (
    <div>
      <Banner/>
      <SupplierScouting/>
      <SupplierRisk/>
    </div>
  );
};

export default SupplierCompass;