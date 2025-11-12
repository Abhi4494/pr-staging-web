"use client";

import Packaging from '@/components/ui/sections/industry-details/Packaging';
import PoupupOne from '@/components/ui/sections/test-component/PoupupOne';
import { IS_ENV_LOCAL } from '@/utils/helpers';
import { notFound } from 'next/navigation';
import React from 'react'
const TestComponents = () => {

  // if(!IS_ENV_LOCAL){
  //   notFound();
  // }

  return (
    <div>
     {/* <PoupupOne/> */}
     <Packaging/>
    </div>
  );
};

export default TestComponents;