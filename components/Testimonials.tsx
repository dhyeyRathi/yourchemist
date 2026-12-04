"use client"
import Heading from './ui/Heading'
import { ArrowButtons } from './Button'
import { TestimonialBgLeft, TestimonialBgRight } from './Icons/TestimonialBg'
import TestimonialCard from './ui/TestimonialCard'
import "swiper/css";
import { Swiper, SwiperSlide } from 'swiper/react'
import { useRef } from 'react'
import { Swiper as SwiperType } from 'swiper';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et",
            author: "Peter Parker",
            avatar: "/Images/avatar.png",
            rating: 4,
            post: "HR",
            company: "Tech Master Ltd."
        },
        {
            id: 2,
            body: "Uniquely strategize 2.0 portals after fully researched vortals. Quickly repurpose front-end metrics through",
            author: "Moris Jonson",
            avatar: "/Images/avatar2.png",
            rating: 5,
            post: "CEO",
            company: "Hosak Int. Ltd."
        },
        {
            id: 3,
            body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et",
            author: "Peter Parker",
            avatar: "/Images/avatar.png",
            rating: 4,
            post: "HR",
            company: "Tech Master Ltd."
        },
        {
            id: 4,
            body: "Uniquely strategize 2.0 portals after fully researched vortals. Quickly repurpose front-end metrics through",
            author: "Moris Jonson",
            avatar: "/Images/avatar2.png",
            rating: 5,
            post: "CEO",
            company: "Hosak Int. Ltd."
        }

    ]
    const swiperRef = useRef<SwiperType | null>(null);
    return (
        <section className='bg-[#70B916]/15 w-[100vw] flex justify-center px-[20px] py-12 sm:px-[40px] sm:py-14 xl:p-[60px] relative overflow-x-clip overflow-y-clip'>
            <TestimonialBgLeft className='absolute left-0 top-0 z-[0] pointer-events-none' />
            <TestimonialBgRight className='absolute right-0 top-0 z-[0] pointer-events-none' />
            <div className='h-[725.49px] w-[228.48px] bg-[#FAAE43] rotate-[77deg] blur-[150px] absolute top-[-150px] left-[55%] z-[-20] pointer-events-none' />
            <div className='h-[740px] w-[345px] bg-[#B2D236]/30 rotate-[-77deg] blur-[150px] absolute top-[-120px] left-[10%] z-[-20] pointer-events-none' />
            <div className='h-[425px] w-[200px] bg-[#B2D236]/30 rotate-[-77deg] blur-[80px] absolute top-[125px] right-[-5%] z-[-20] pointer-events-none' />


            <div className='max-w-[1320px] w-full flex relative z-10'>
                <div className='w-full flex flex-col lg:flex-row gap-8 lg:gap-[60px] justify-start'>
                    <div className='w-full lg:w-[30%] xl:w-[25%] flex flex-col gap-4 sm:gap-[24px] shrink-0'>
                        <Heading className='text-start '>
                            Hear From<br /> Our Patients
                        </Heading>
                        <p className='text-[15px] sm:text-[16px]'>
                            Discover patient experiences that highlight our commitment to trusted care and professional guidance.
                        </p>
                        <ArrowButtons className='mt-2'
                            onClickLeft={() => swiperRef.current?.slidePrev()}
                            onClickRight={() => swiperRef.current?.slideNext()} />
                    </div>


                    <Swiper
                        className='mySwiper h-full flex gap-[12px] w-full xl:!w-[1440px] shrink-0 min-w-0'
                        slidesPerView={1}
                        spaceBetween={20}
                        loop={true}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 20,
                                allowTouchMove: true,
                            },
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 24,
                                allowTouchMove: true,
                            },
                            1280: {
                                slidesPerView: 3,
                                spaceBetween: 100,
                                allowTouchMove: false,
                            },
                        }}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                    >
                        {
                            testimonials.map((item) =>
                                <SwiperSlide key={item.id} className=''>
                                    <TestimonialCard
                                        id={item.id}
                                        avatar={item.avatar}
                                        rating={item.rating}
                                        post={item.post}
                                        company={item.company}
                                        author={item.author}
                                        body={item.body} />
                                </SwiperSlide>)
                        }
                    </Swiper>
                </div>
            </div>

        </section>
    )
}

export default Testimonials