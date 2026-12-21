import FAQs from '@/components/FAQs'
import Hero from '@/components/HomePage/Hero'
import Treatments from '@/components/HomePage/Treatments'
import Newsletter from '@/components/Newsletter'
import Statistics from '@/components/Statistics'
import News from '@/components/HomePage/News'
import React from 'react'
import Testimonials from '@/components/Testimonials'
import TopProducts from '@/components/HomePage/TopProducts'
import { createMetadata } from '@/components/GetMetaData'
import Banner from '@/components/Banner'
export const generateMetadata = createMetadata("Homepage", true);
const page = () => {
    return (
        <div className='w-full pt-24 sm:pt-28 xl:pt-36 flex flex-col items-center gap-12 sm:gap-16 xl:gap-[80px]'>
            <Hero></Hero>
            <Treatments />
            <TopProducts />
            <Testimonials />
            <Statistics />
            <Banner></Banner>
            <FAQs />
            <News />
            <Newsletter />
        </div>
    )
}

export default page