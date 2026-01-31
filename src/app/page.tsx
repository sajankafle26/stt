import About from '@/components/About'
import Blog from '@/components/Blog'
import ContactForm from '@/components/ContactForm'
import Hero from '@/components/Hero'
import InternshipHub from '@/components/InternshipHub'
import Products from '@/components/Products'
import Programs from '@/components/Programs'
import StartupLab from '@/components/StartupLab'
import Support from '@/components/Support'
import TechStack from '@/components/TechStack'
import Testimonials from '@/components/Testimonials'
import TrustedBy from '@/components/TrustedBy'
import UpcomingBatches from '@/components/UpcomingBatches'
import VideoMarketplace from '@/components/VideoMarketplace'
import WhyJoin from '@/components/WhyJoin'
import React from 'react'

function page() {
  return (
    <>
    <Hero/>
    <UpcomingBatches/>
    <About/>
    <Programs/>
    <WhyJoin/>
    <VideoMarketplace/>
    {/* <TechStack/> */}
    {/* <StartupLab/>   */}
    {/* <Support/> */}
    <Products/>
    
     <Testimonials/>  
   <InternshipHub/>
  
    
    <Blog/>
   <ContactForm/>
    <TrustedBy/>
    
    </>
  )
}

export default page