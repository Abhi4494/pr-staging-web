"use client";
import Banner from '@/components/ui/sections/supplier-compass/Banner';
import SupplierBanchmark from '@/components/ui/sections/supplier-compass/SupplierBanchmark';
import SupplierRisk from '@/components/ui/sections/supplier-compass/SupplierRisk';
import SupplierScouting from '@/components/ui/sections/supplier-compass/SupplierScouting';
import React from 'react'

const SupplierCompass = () => {
  return (
    <div>
      <Banner/>
      <SupplierScouting/>
      <SupplierRisk/>
      <SupplierBanchmark/>
    </div>
  );
};

export default SupplierCompass;