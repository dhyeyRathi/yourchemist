import Image from 'next/image'
import React from 'react'
import { GreyStar, HalfYellowStar, YellowStar } from '../Icons/Stars'

interface TestimonialCardProps {
    id?: number
    className?: string
    body?: string
    author?: string
    avatar?: string
    rating: number
    post?: string
    company?: string
}

const TestimonialCard = ({ id, className, body, author = "Marina Lewis", avatar = "/Images/avatar.png", rating, post, company }: TestimonialCardProps) => {
    const fullCount = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    const emptyCount = 5 - fullCount - (hasHalf ? 1 : 0);
    return (
        <div className='p-[50px] rounded-[30px] shrink-0 w-[500px] h-[265px] flex flex-col bg-white overflow-hidden shadow-[0px_0px_20px_rgb(0_0_0_/_0.15)]'>
            <div className='w-full h-full bg-[#0D1E3A]/3 flex flex-col'>
                <div className='w-full'>
                    <h3 className='text-[16px] max-w-[80%] text-[#727272]'>
                        {body}
                    </h3>
                </div>
                <div className='flex items-center gap-6'>
                    <hr className='w-full h-[2px] border-[2px] ' />
                    <div className='bg-white p-2 items-center justify-center rounded-full shadow-[0px_0px_20px_rgb(0_0_0_/_0.15)] w-auto flex'>
                        <Image src={avatar} alt={author} width={1000} height={1000} className='w-[60px] h-auto' />
                    </div>
                </div>

                <div className='w-full justify-between flex items-center'>
                    <div className='flex flex-col'>
                        <span className='text-[20px] text-[#204F81] font-[500]'>
                            {author}
                        </span>
                        <span className='text-[14px] text-[#4A5C6D]'>
                            {post}, {company}
                        </span>
                    </div>
                    <div className='flex h-[6px] gap-[4px]'>
                        {Array.from({ length: fullCount }).map((_, index) => (
                            <YellowStar key={`full-${id}-${index}`} />
                        ))}
                        {Array.from({ length: emptyCount }).map((_, index) => (
                            <GreyStar key={`empty-${id}-${index}`} />
                        ))}
                    </div>

                </div>
            </div>

        </div>
    )
}

export default TestimonialCard