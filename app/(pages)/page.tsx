import FAQs from '@/components/FAQs'
import Hero from '@/components/HomePage/Hero'
import Treatments from '@/components/HomePage/Treatments'
import Newsletter from '@/components/Newsletter'
import Statistics from '@/components/Statistics'
import News from '@/components/HomePage/News'
import React from 'react'
import Testimonials from '@/components/Testimonials'

const page = () => {
    return (
        <div className='w-full pt-36 flex flex-col items-center gap-[80px]'>
            <Hero></Hero>
            <Treatments />
            <Testimonials />
            <Statistics />
            <FAQs />
            <News />
            <Newsletter />
        </div>
    )
}

export default page