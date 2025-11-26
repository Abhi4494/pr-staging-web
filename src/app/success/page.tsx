"use client"
// import PaymentFailed from '@/components/ui/sections/success/PaymentFailed';
import PaymentSuccess from '@/components/ui/sections/success/PaymentSuccess';
import React from 'react'

const SuccessPage = () => {
  return (
   <div>
     <PaymentSuccess/>
     {/* <PaymentFailed/> */}
   </div>
  )
}

export default SuccessPage;