"use client";
import Banner from '@/components/ui/sections/data-analytics-automation/Banner';
import DataCards from '@/components/ui/sections/data-analytics-automation/DataCards';
import SupplierDashboard from '@/components/ui/sections/data-analytics-automation/SupplierDashboard';
import React from 'react'

const DataAnalyticsAutomation = () => {
  return (
    <div>
      <Banner/>
      <DataCards/>
      <SupplierDashboard/>
    </div>
  );
};

export default DataAnalyticsAutomation;