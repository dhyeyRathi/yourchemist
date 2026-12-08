import React from 'react'
import { BlogPost } from '../HomePage/News'
import Image from 'next/image'
import { FolderIcon } from '../Icons/Folder'
import { UserIcon } from '../Icons/User'
import { LongArrowRight } from '../Icons/Arrows'

interface NewsCardProps {
    news: BlogPost
}

const NewsCard = ({ news }: NewsCardProps) => {
    return (
        <div className='relative w-full xl:w-[425px] drop-shadow-[0px_0px_60px_rgba(0,0,0,0.2)] h-[420px] sm:h-[480px] xl:h-[540px] rounded-[20px] overflow-hidden 
        hover:border border-primary transition-all duration-300'>
            <Image src={news.image} alt={news.title} width={1000} height={1000} className={`${news.imageStyle} w-full h-full`} />
            <div className='absolute z-50 w-[60px] flex flex-col items-center 
            top-0 right-[20px] sm:right-[30px] xl:right-[40px] bg-white py-[15px] px-[5px] border-t border-primary
            rounded-b-[10px]'>
                <span className='font-[700] text-[24px]'>
                    {news.date.day}
                </span>
                <span className='text-[16px] leading-[18px]'>
                    {news.date.month}

                </span>
                <span className='text-[16px] leading-[18px]'>

                    {news.date.year}
                </span>
            </div>
            <div className='absolute right-0 left-0 bottom-0 top-[40%] bg-gradient-to-t from-white via-white/90 to-transparent z-10' />
            <div className='absolute left-[20px] bottom-[20px] right-[20px] sm:right-[40px] xl:right-[80px] z-50 flex flex-col gap-[12px]'>
                <div className='w-full flex gap-[24px] text-[14px] text-[#282828]'>
                    <div className='flex gap-[8px] items-center'>
                        <FolderIcon />
                        <span>
                            {news.category}
                        </span>
                    </div>
                    <div className='flex gap-[8px] items-center'>
                        <UserIcon />
                        <span>
                            {news.author}
                        </span>

                    </div>
                </div>

                <div className='flex flex-col gap-[8px]'>
                    <h3 className='text-[20px] font-[600] leading-[30px]'>
                        {news.title}
                    </h3>
                    <button className='text-primary flex text-[16px] font-[600] gap-[10px] items-center hover:gap-[14px] transition-all duration-300'>
                        Read More <LongArrowRight classNamePath='stroke-primary' />
                    </button>
                </div>

            </div>

        </div>
    )
}

export default NewsCard
