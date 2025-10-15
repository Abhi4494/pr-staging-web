"use client";
import ScheduleaDemo from '@/components/ui/sections/complexity-reduction/ScheduleaDemo';
import Banner from '@/components/ui/sections/supplier-compass/Banner';
import SupplierBanchmark from '@/components/ui/sections/supplier-compass/SupplierBanchmark';
import SupplierRisk from '@/components/ui/sections/supplier-compass/SupplierRisk';
import SupplierScouting from '@/components/ui/sections/supplier-compass/SupplierScouting';
import SupplyChain from '@/components/ui/sections/supplier-compass/SupplyChain';
import React from 'react'

const SupplierCompass = () => {
  return (
    <div>
      <Banner/>
      <SupplierScouting/>
      <SupplierRisk/>
      <SupplierBanchmark/>
      <SupplyChain/>
      <ScheduleaDemo/>
    </div>
  );
};

export default SupplierCompass;