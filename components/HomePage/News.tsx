import React from 'react'
import Heading, { HeadingHighlight } from '../ui/Heading'
import Button, { ArrowButtons } from '../Button'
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
            imageStyle: "object-cover object-[70%_30%] -scale-x-100",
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
        <section className='w-full items-center flex flex-col gap-[36px]'>
            <div className='w-full flex justify-between items-end'>
                <Heading className=''>
                    Stay Informed, Stay Healthy
                </Heading>

            </div>
            <div className='flex w-full gap-[24px]'>
                {
                    blogPosts.map((blog) =>
                        <NewsCard news={blog} key={blog.id} />)
                }
                {/* <div className='relative  w-[425px] bg-[#F6FAE7] h-[540px] rounded-[20px] overflow-hidden
                flex flex-col'>


                </div> */}
            </div>
            <Button className='mt-[-8px]'>View All Treatments</Button>

        </section >
    )
}

export default News