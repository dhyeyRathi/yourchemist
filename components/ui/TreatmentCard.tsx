import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LongArrowRight } from '../Icons/Arrows'


interface TreatmentCardProps {
    image: string | StaticImport
    alt: string
    text?: {
        heading: string
        pages: {
            href: string
            label: string
        }[]
    }
}

const TreatmentCard = ({ image, text, alt }: TreatmentCardProps) => {
    return (
        <div className='relative h-[420px] sm:h-[480px] xl:h-auto w-full xl:w-auto xl:max-w-[425px] max-h-[540px] rounded-[20px] overflow-hidden '>
            <Image src={image} alt={alt} width={1000} height={1000} className='w-full h-full object-cover' />
            < div className=' bg-black opacity-20 absolute inset-0 z-2' />
            {
                text &&
                <div className='absolute z-10 bottom-[20px] left-[20px] flex flex-col gap-[16px] right-[20px] p-[20px] bg-white rounded-[20px]'>
                    <h3 className='font-agenda font-[600] text-[20px]'>
                        {text.heading}
                    </h3>
                    <ul className='flex flex-col gap-[4px]'>
                        {
                            text.pages.map((page) =>
                                <Link href={page.href} className='cursor-pointer text-[14px] group text-[#282828] hover:text-primary transition-all duration-300 flex justify-between w-full items-center' key={page.label}>
                                    {page.label}
                                    <span className='mr-[2px] group-hover:mr-[0px] transition-all duration-300'><LongArrowRight classNamePath='stroke-[#282828] group-hover:stroke-primary
                                    transition-all duration-300' /></span>
                                </Link>)
                        }
                    </ul>
                </div>
            }
        </div >
    )
}

export default TreatmentCard