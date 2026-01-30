"use client";
import Banner from '@/components/ui/sections/career/Banner';
import GrowwithUs from '@/components/ui/sections/career/GrowwithUs';
import Overview from '@/components/ui/sections/career/Overview';
import PartofourTeam from '@/components/ui/sections/career/PartofourTeam';
import { notFound } from 'next/navigation';
import React from 'react'

const Career = () => {

  if(false){
    notFound();
  }

  return (
    <div>
      <Banner />
      <Overview />

      <section className="w-full md:pb-[30px] pb-[20px]">
        <div className="text-center pt-10 pb-6">
          <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1">Grow With Us</h2>
        </div>
        <GrowwithUs />
      </section>

      <PartofourTeam/>

    </div>
  );
};

export default Career;