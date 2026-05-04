import Banner from '@/components/ui/sections/newsletter-listings/Banner';
import NewsletterCards from '@/components/ui/sections/newsletter-listings/NewsletterCards';
import React from 'react'

const NewsletterListings = () => {

  return (
    <div>
      <Banner breadCrumb={"Commodity"}/>
      <NewsletterCards breadCrumb={"Commodity"}/>
    </div>
  );
};

export default NewsletterListings;