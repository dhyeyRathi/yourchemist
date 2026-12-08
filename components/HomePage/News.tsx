import React from 'react'
import Heading, { HeadingHighlight } from '../ui/Heading'
import NewsCard from '../ui/NewsCard'

export interface BlogPost {
    id: number
    image: string
    title: string
    category: string
    author: string
    imageStyle: string
    date: {
        day: string
        month: string
        year: string
    }
    href: string
}


const News = () => {
    const blogPosts: BlogPost[] = [
        {
            id: 1,
            image: "/Images/nurse-oldwomen.png",
            title: "Managing Seasonal Allergies: Simple Steps for Relief",
            category: "Lifestyle & Wellness",
            author: "Admin",
            imageStyle: "object-cover object-[30%_30%]",
            date: {
                day: "16",
                month: "Jan",
                year: "2025",
            },
            href: "/blog/managing-seasonal-allergies",
        },
        {
            id: 2,
            image: "/Images/cough.png",
            title: "When to See a Doctor About a Persistent Cough",
            category: "Lifestyle & Wellness",
            author: "Admin",
            imageStyle: "object-cover object-[60%_30%]",
            date: {
                day: "28",
                month: "May",
                year: "2025",
            },
            href: "/blog/persistent-cough",
        },
        {
            id: 3,
            image: "/Images/nurse.png",
            title: "Tips for Safe Online Prescriptions in the UK",
            category: "Lifestyle & Wellness",
            author: "Admin",
            imageStyle: 'object-cover object-[80%_30%]',
            date: {
                day: "13",
                month: "June",
                year: "2025",
            },
            href: "/blog/safe-online-prescriptions",
        },
    ]

    return (
        <section className='w-full items-center flex flex-col gap-6 sm:gap-8 xl:gap-[36px] overflow-y-clip relative py-8 sm:py-12 xl:py-16 pb-16 sm:pb-20 xl:pb-28'>
            <div className='h-[800px] w-[350px] bg-[#FAAE43]/90 rotate-[104deg] blur-[250px] absolute top-[-547px] left-1/2 -translate-x-1/2 xl:translate-x-0 xl:left-[450px] z-[-10] pointer-events-none' />
            <div className='h-[800px] w-[350px] bg-[#B2D236]/30 rotate-[-75deg] blur-[250px] absolute top-[-547px] left-[-600px] z-[-20] pointer-events-none' />
            <div className='h-[800px] w-[350px] bg-[#B2D236]/30 rotate-[-75deg] blur-[250px] absolute top-[-547px] left-[1200px] z-[-20] pointer-events-none' />
            <div className='w-full flex justify-between items-end'>
                <Heading className=''>
                    Stay Informed, Stay Healthy
                </Heading>

            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:flex w-full gap-[24px]'>
                {
                    blogPosts.map((blog) =>
                        <NewsCard news={blog} key={blog.id} />)
                }
                {/* <div className='relative  w-[425px] bg-[#F6FAE7] h-[540px] rounded-[20px] overflow-hidden
                flex flex-col'>


                </div> */}
            </div>

        </section >
    )
}

export default News