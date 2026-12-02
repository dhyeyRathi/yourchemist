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
        <section className='w-full items-center flex flex-col gap-[36px]'>
            <div className='w-full flex justify-between items-end'>
                <Heading className='max-w-[70%] text-start'>
                    Looking for Better Health? Browse Our
                    <HeadingHighlight> Treatments </HeadingHighlight> or Refill Your
                    <HeadingHighlight> Prescriptions </HeadingHighlight> Today
                </Heading>
                <ArrowButtons className='mb-2' />
            </div>
            <div className='flex w-full gap-[24px]'>
                {treatmentCards.map((card) =>
                    <TreatmentCard image={card.image} key={card.image} alt={card.alt} text={card.text} />)}
                <div className='relative  w-[425px] bg-[#F6FAE7] h-[540px] rounded-[20px] overflow-hidden
                flex flex-col'>
                    <div className='flex flex-1 flex-col p-[20px] gap-[20px]'>
                        <h3 className='text-[32px] font-agenda font-[600] text-[#282828] leading-[40px] pointer-events-none'>Order your prescriptions anytime using our mobile app.</h3>
                        <p className='font-[300] text-[#727272] text-[16px] pointer-events-none'>
                            Upload your prescription, track your order, and get medicines delivered to your door.
                        </p>
                        <div className='flex gap-[16px]'>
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
                    <div className='self-end flex items-end pr-10 '>
                        <MobileBanner className='' />
                    </div>

                </div>
            </div>
            <Button className='mt-[-8px]'>View All Treatments</Button>

        </section >
    )
}

export default Treatments