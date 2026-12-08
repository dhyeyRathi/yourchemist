import React from 'react'
import Image from 'next/image'
import Button from '../Button'
import { SkinGradient } from '../ui/Gradients'
import { WhiteLine } from '../Icons/WhiteLines'
import { CardFour, CardOne, CardThree, CardTwo } from '../Icons/HeroCards'
import { NHSnoBG } from '../Icons/Registrations'
import Badge from '../ui/Badge'
import { LongArrowRight } from '../Icons/Arrows'

const Hero = () => {
    return (
        <section className='w-full flex flex-col items-center'>
            <SkinGradient className="h-[360px] w-[360px] left-[-175px] top-[-120px] opacity-80" />
            <SkinGradient className="h-[360px] w-[360px] right-[-175px] top-[-120px] opacity-80" />
            <WhiteLine className="absolute left-[-60px] top-[-180px] rotate-[57deg] pointer-events-none z-0" />
            <WhiteLine className="absolute right-[-60px] top-[-180px] rotate-[180deg] pointer-events-none z-0" />
            <div className="absolute inset-x-0 top-[180px] z-[-1] overflow-hidden">
                <div className='h-full w-full relative max-h-screen'>


                    <Image
                        src="/Images/hero-bg.webp"
                        alt="Hero background drop"
                        width={2000}
                        height={2000}
                        className="w-full h-auto"
                    />

                    <div className='w-[330px] h-[725px] absolute blur-[250px] bg-[#B2D236] left-[50%] top-[-9%] rotate-[77deg] opacity-80' />

                    <div className='w-[330px] h-[600px] absolute blur-[250px] bg-[#B2D236] right-[0%] top-[10%] rotate-[-77deg] opacity-80' />

                    <div className='w-[330px] h-[725px] absolute blur-[250px] bg-[#B2D236] left-[10%] top-[-12%] rotate-[-77deg] opacity-80' />
                </div>


                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,white_0%,transparent_25%,transparent_50%,white_100%)]" />
            </div>


            <div className='relative z-10 h-full w-full flex flex-col items-center gap-12 sm:gap-20 xl:gap-[140px]'>
                <div className='flex flex-col items-center w-full md:w-[80%] lg:w-[65%] xl:w-[50%] gap-5 sm:gap-[24px] xl:gap-[30px]'>
                    <h1 className='text-[38px] leading-[46px] sm:text-[56px] sm:leading-[68px] md:text-[72px] md:leading-[84px] xl:text-[90px] text-center font-agenda font-[600] xl:leading-[110px]'>
                        Manage Your <span className='text-primary'>Health </span> with Ease.
                    </h1>
                    <p className='text-center font-agenda text-[15px] sm:text-[16px] xl:text-[18px]'>
                        From common ailments to daily medications, our pharmacists provide professional guidance and prescriptions delivered safely to you.
                    </p>
                    <div className='w-full bg-white rounded-100 flex justify-between px-[5px] py-[5px] items-center rounded-[100px] shadow-yc-sm xl:shadow-none'>
                        <label className='sr-only' htmlFor='hero-search'>Search Conditions</label>
                        <input
                            id='hero-search'
                            className='bg-white ml-3 sm:ml-[20px] w-full h-full text-[14px] sm:text-16 pl-2 sm:pl-6 font-acumin text-secondary outline-none flex items-center'
                            placeholder='What Conditions are you looking for?'
                        />
                        <Button className='shrink-0'>
                            Search
                        </Button>
                    </div>
                </div>

                <div className='w-full flex flex-col gap-[20px] text-white items-center'>
                    <div className='flex flex-col md:flex-row w-full gap-[20px] xl:h-[216px]'>
                        <div className='flex-1 bg-primary relative min-h-[196px] xl:h-full rounded-[20px] p-[20px] overflow-hidden'>
                            <CardOne className='absolute right-0 top-0 pointer-events-none' />

                            <div className='relative z-10 flex flex-col items-start gap-[20px] h-full justify-between xl:justify-start'>
                                <div className='flex flex-col gap-[8px] w-full sm:w-[75%] xl:w-[60%]'>
                                    <Badge>Starting from £99.00</Badge>
                                    <h2 className='text-24 font-agenda'>Travel Vaccination</h2>
                                    <p className='text-16 font-[200]'>
                                        Protect your trip with fast vaccinations for safe stress-free travel abroad anytime.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    view all conditions <LongArrowRight classNamePath='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>


                        <div className='flex-1 bg-dark-purple relative min-h-[196px] xl:h-full rounded-[20px] p-[20px] overflow-hidden' >
                            <CardTwo className='absolute right-0 top-0 pointer-events-none' />
                            <div className='relative z-10 flex flex-col items-start gap-[20px] h-full justify-between xl:justify-start'>
                                <div className='flex flex-col gap-[8px] w-full sm:w-[75%] xl:w-[60%]'>
                                    <Badge>Starting from £30.00</Badge>
                                    <h2 className='text-24 font-agenda'>Ear Microsuction</h2>
                                    <p className='text-16 font-[200]'>
                                        Safe gentle ear cleaning for better hearing and lasting comfort you deserve.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    Explore <LongArrowRight classNamePath='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>
                    </div>


                    <div className='w-full flex flex-col md:flex-row gap-[20px] xl:h-[216px]'>
                        <div className='w-full md:w-[58%] xl:w-[777px] bg-dark-purple relative min-h-[196px] xl:h-full rounded-[20px] p-[20px] overflow-hidden'>
                            <CardThree className='absolute right-0 top-0 pointer-events-none' />
                            <NHSnoBG className='absolute right-[16px] bottom-[16px] xl:right-[20px] xl:bottom-[20px] w-[64px] sm:w-auto h-auto pointer-events-none' />
                            <div className='relative z-10 flex flex-col items-start gap-[20px] h-full justify-between xl:justify-start'>
                                <div className='flex flex-col gap-[8px] w-full sm:w-[70%] xl:w-[50%]'>
                                    <Badge>Free for eligible patients</Badge>
                                    <h2 className='text-24 font-agenda'>Pharmacy First</h2>
                                    <p className='text-16 font-[200]'>
                                        Get quick care from trusted pharmacists without long GP waits today.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    Explore <LongArrowRight classNamePath='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>



                        <div className='flex-1 bg-primary relative min-h-[196px] xl:h-full rounded-[20px] p-[20px] overflow-hidden' >
                            <CardFour className='absolute right-0 top-0 pointer-events-none' />
                            <div className='relative z-10 flex flex-col items-start gap-[20px] h-full justify-between xl:justify-start'>
                                <div className='flex flex-col gap-[8px] w-full sm:w-[75%] xl:w-[60%]'>
                                    <Badge>Starting from £99.00</Badge>
                                    <h2 className='text-24 font-agenda'>Weight Management</h2>
                                    <p className='text-16 font-[200]'>
                                        Support your goals with expert guidance for healthier long-term results.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    view all conditions <LongArrowRight classNamePath='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>
                    </div>

                    <Button className='mt-[12px] xl:mt-[26px]'>View All Services</Button>
                </div>
            </div>

        </section>
    )
}

export default Hero