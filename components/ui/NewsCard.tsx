import React from 'react'
import { BlogPost } from '../HomePage/News'
import Image from 'next/image'

interface NewsCardProps {
    news: BlogPost
}

const NewsCard = ({ news }: NewsCardProps) => {
    return (
        <div className='relative w-[425px] drop-shadow-[0px_35px_11px_rgba(0,0,0,0.07)] h-[540px] rounded-[20px] overflow-hidden '>
            <Image src={news.image} alt={news.title} width={1000} height={1000} className={`${news.imageStyle}  h-full`} />
            <div className='absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent z-10' />
        </div>
    )
}

export default NewsCard
