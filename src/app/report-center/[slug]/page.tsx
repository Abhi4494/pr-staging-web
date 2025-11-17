"Use client";
import McrCards from '@/components/ui/sections/report-center/McrCards';
import PcrCards from '@/components/ui/sections/report-center/PcrCards';
import { UrlParams } from '@/types';
import React, { use } from 'react'


const ReportCenter = ({params}:UrlParams) => {

const {slug}= use(params);

console.log("slug",slug);

  return (
    <div>
        <McrCards/>
        <PcrCards/>
    </div>
  );
};

export default ReportCenter;