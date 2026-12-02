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
        <section className='w-full h-30 flex flex-col items-center min-h-screen'>
            <SkinGradient className="h-[360px] w-[360px] left-[-175px] top-[-120px] opacity-80" />
            <SkinGradient className="h-[360px] w-[360px] right-[-175px] top-[-120px] opacity-80" />
            <WhiteLine className="absolute left-[-60px] top-[-180px] rotate-[57deg]" />
            <WhiteLine className="absolute right-[-60px] top-[-180px] rotate-[180deg]" />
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


            <div className='h-full w-full flex flex-col items-center gap-[140px]'>
                <div className='flex flex-col items-center w-[50%] gap-[30px]'>
                    <h1 className='text-[90px] text-center font-agenda font-[600] leading-[110px]'>
                        Manage Your <span className='text-primary'>Health </span> with Ease.
                    </h1>
                    <p className='text-center font-agenda text-[18px]'>
                        From common ailments to daily medications, our pharmacists provide professional guidance and prescriptions delivered safely to you.
                    </p>
                    <div className='w-full bg-white rounded-100 flex justify-between px-[5px] py-[5px] items-center rounded-[100px]'>
                        <label className='sr-only' htmlFor='hero-search'>Search Conditions</label>
                        <input
                            id='hero-search'
                            className='bg-white ml-[20px] w-full h-full text-16 pl-6 font-acumin text-secondary outline-none flex items-center'
                            placeholder='What Conditions are you looking for?'
                        />
                        <Button>
                            Search
                        </Button>
                    </div>
                </div>

                <div className='w-full flex flex-col gap-[20px] text-white items-center'>
                    <div className='flex w-full gap-[20px] h-[216px] '>
                        <div className='flex-1 bg-primary relative h-full rounded-[20px] p-[20px]'>
                            <CardOne className='absolute right-0 top-0' />

                            <div className='flex flex-col items-start gap-[20px] h-full justify-start'>
                                <div className='flex flex-col gap-[8px] w-[60%]'>
                                    <Badge>Starting from £99.00</Badge>
                                    <h2 className='text-24 font-agenda'>Travel Vaccination</h2>
                                    <p className='text-16 font-[200]'>
                                        Protect your trip with fast vaccinations for safe stress-free travel abroad anytime.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    view all conditions <LongArrowRight className='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>


                        <div className='flex-1 bg-dark-purple relative h-full rounded-[20px] p-[20px]' >
                            <CardTwo className='absolute right-0 top-0' />
                            <div className='flex flex-col items-start gap-[20px] h-full justify-start'>
                                <div className='flex flex-col gap-[8px] w-[60%]'>
                                    <Badge>Starting from £30.00</Badge>
                                    <h2 className='text-24 font-agenda'>Ear Microsuction</h2>
                                    <p className='text-16 font-[200]'>
                                        Safe gentle ear cleaning for better hearing and lasting comfort you deserve.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    Explore <LongArrowRight className='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>
                    </div>


                    <div className='w-full flex gap-[20px]  h-[216px] '>
                        <div className='w-[777px] bg-dark-purple relative h-full rounded-[20px] p-[20px]'>
                            <CardThree className='absolute right-0 top-0' />
                            <NHSnoBG className='absolute right-[20px] bottom-[20px]' />
                            <div className='flex flex-col items-start gap-[20px] h-full justify-start'>
                                <div className='flex flex-col gap-[8px] w-[50%]'>
                                    <Badge>Free for eligible patients</Badge>
                                    <h2 className='text-24 font-agenda'>Pharmacy First</h2>
                                    <p className='text-16 font-[200]'>
                                        Get quick care from trusted pharmacists without long GP waits today.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    Explore <LongArrowRight className='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>



                        <div className='flex-1  bg-primary relative h-full rounded-[20px] p-[20px]' >
                            <CardFour className='absolute right-0 top-0' />
                            <div className='flex flex-col items-start gap-[20px] h-full justify-start'>
                                <div className='flex flex-col gap-[8px] w-[60%]'>
                                    <Badge>Starting from £99.00</Badge>
                                    <h2 className='text-24 font-agenda'>Weight Management</h2>
                                    <p className='text-16 font-[200]'>
                                        Support your goals with expert guidance for healthier long-term results.
                                    </p>
                                </div>
                                <button className='font-[500] text-16 group flex gap-[4px] items-center hover:gap-[8px] hover:text-[#56841E] transition-all duration-300'>
                                    view all conditions <LongArrowRight className='group-hover:stroke-[#56841E] stroke-white transition-all duration-300' />
                                </button>
                            </div>
                        </div>
                    </div>

                    <Button className='mt-[26px]'>View All Services</Button>
                </div>
            </div>

        </section>
    )
}

export default Hero