import React from 'react'
import Heading, { HeadingHighlight } from '../ui/Heading'
import Button, { ArrowButtons } from '../Button'
import TreatmentCard from '../ui/TreatmentCard'
import { MobileBanner } from '../Icons/Mobile'
import { AppleStore, GooglePlay } from '../Icons/DownloadsStore'

const Treatments = () => {
    const treatmentCards = [
        {
            image: "/Images/man.png",
            alt: "Men's Health",
            text: {
                heading: "Men's Health",
                pages: [
                    { href: "/erectile-dysfunction", label: "Erectile Dysfunction" },
                    { href: "/hair-loss", label: "Hair Loss" },
                    { href: "/premature-ejaculation", label: "Premature Ejaculation" },
                    { href: "/testosterone", label: "Testosterone" },
                ],
            },
        },
        {
            image: "/Images/women.png",
            alt: "Women's Health",
            text: {
                heading: "Women's Health",
                pages: [
                    { href: "/morning-after-pill", label: "Morning After Pill" },
                    { href: "/contraceptive-pill", label: "Contraceptive Pill" },
                    { href: "/cystitis", label: "Cystitis" },
                    { href: "/bacterial-vaginosis", label: "Bacterial Vaginosis" },
                ],
            },
        },
    ]
    return (
        <section className='w-full items-center flex flex-col gap-6 sm:gap-8 xl:gap-[36px]'>
            <div className='w-full flex justify-between items-end gap-3 sm:gap-4'>
                <Heading className='flex-1 min-w-0 xl:flex-none xl:max-w-[70%] text-start'>
                    Looking for Better Health? Browse Our
                    <HeadingHighlight> Treatments </HeadingHighlight> or Refill Your
                    <HeadingHighlight> Prescriptions </HeadingHighlight> Today
                </Heading>
                <ArrowButtons className='mb-1 sm:mb-2 shrink-0' />
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 xl:flex w-full gap-[24px]'>
                {treatmentCards.map((card) =>
                    <TreatmentCard image={card.image} key={card.image} alt={card.alt} text={card.text} />)}
                <div className='relative w-full md:col-span-2 xl:col-span-1 xl:w-[425px] bg-[#F6FAE7] min-h-[420px] md:min-h-[300px] xl:h-[540px] rounded-[20px] overflow-hidden
                flex flex-col md:flex-row xl:flex-col'>
                    <div className='flex flex-1 flex-col p-[20px] gap-4 sm:gap-[20px] justify-center xl:justify-start'>
                        <h3 className='text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] xl:text-[32px] font-agenda font-[600] text-[#282828] xl:leading-[40px] pointer-events-none'>Order your prescriptions anytime using our mobile app.</h3>
                        <p className='font-[300] text-[#727272] text-[15px] sm:text-[16px] pointer-events-none'>
                            Upload your prescription, track your order, and get medicines delivered to your door.
                        </p>
                        <div className='flex flex-wrap gap-[16px]'>
                            <button>
                                <GooglePlay />
                                <span className='sr-only'>Download from google play</span>
                            </button>
                            <button>
                                <AppleStore />
                                <span className='sr-only'>Download from apple store</span>
                            </button>

                        </div>
                    </div>
                    <div className='self-center md:self-end flex items-end pr-0 md:pr-6 xl:pr-10 shrink-0'>
                        <MobileBanner className='max-w-full h-auto' />
                    </div>

                </div>
            </div>
            <Button className='xl:mt-[-8px]'>View All Treatments</Button>

        </section >
    )
}

export default Treatments