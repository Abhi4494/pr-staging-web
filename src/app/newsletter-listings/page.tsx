"use client";
import Banner from '@/components/ui/sections/newsletter-listings/Banner';
import NewsletterCards from '@/components/ui/sections/newsletter-listings/NewsletterCards';
import { notFound } from 'next/navigation';
import React from 'react'

const NewsletterListings = () => {

      if(true){
          return notFound();
      }

  return (
    <div>
      <Banner breadCrumb=' Newsletter listing'/>
      <NewsletterCards/>
    </div>
  );
};

export default NewsletterListings;