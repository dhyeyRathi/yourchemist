"use client"
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Link from 'next/link'
import React from 'react'
import { Url } from 'url'
import Image from 'next/image'
import { LongArrowRight } from '../Icons/Arrows'

export interface link {
    label?: string,
    href: string | Url
    description?: string
}

interface dropdownProps {
    id?: number | string | null
    linksFirstColumn?: link[]
    linksSecondColumn?: link[]
    imageColumn: string | StaticImport
    className?: string
    onMouseEnter?: () => void
    onMouseLeave?: () => void
    onLinkClick?: () => void
}

const Dropdown = ({
    linksFirstColumn,
    linksSecondColumn,
    imageColumn,
    className = '',
    onMouseEnter,
    onMouseLeave,
    onLinkClick
}: dropdownProps) => {
    return (
        <div
            onMouseLeave={onMouseLeave}
            className={`w-full max-w-[1165px] h-auto xl:min-h-[350px] bg-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-3 sm:py-4 drop-shadow-[0px_10px_10px_rgba(0,0,0,0.2)] rounded-[8px] ${className}`}>
            <div className='px-4 sm:px-[24px] pb-4 md:pb-0 border-b md:border-b-0 md:border-r border-[#DFDFDF]'>
                <ul className='w-full space-y-1'>
                    {linksFirstColumn?.map((link) =>
                        <li className='w-full border border-transparent hover:border-[#4A5C6D] hover:bg-[#FAFAFA] group rounded-[4px]
                        flex items-center transition-colors duration-200' key={link.label} >
                            <Link href={link.href}
                                onClick={onLinkClick}
                                className='w-full min-h-[44px] flex items-center justify-between text-[15px] sm:text-[16px] px-[8px] py-[8px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px]'>
                                <span>{link.label}</span>
                                <LongArrowRight classNamePath='stroke-secondary scale-60 '
                                    className='h-5 mt-[-6px] shrink-0 opacity-0 transition-all duration-300 group-hover:opacity-100' />
                            </Link>
                        </li>)}
                    <li className='w-full px-[8px] flex' >
                        <button type='button' className='w-full min-h-[44px] gap-[8px] hover:gap-[10px] py-[8px] text-left flex text-primary text-[15px] sm:text-[16px] items-center hover:text-secondary group
                        duration-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px]'>
                            view all conditions <LongArrowRight classNamePath='stroke-primary group-hover:stroke-secondary transition-all duration-300'
                                className='scale-60 mt-[-6px] shrink-0' />
                        </button>
                    </li>
                </ul>
            </div>

            <div className='px-4 sm:px-[24px] py-4 md:py-0 border-b lg:border-b-0 lg:border-r border-[#DFDFDF]'>
                <ul className='w-full space-y-1'>
                    {linksSecondColumn?.map((link) =>
                        <li className='w-full border-y border-x-4 border-transparent hover:border-y-[1px] hover:bg-[#FAFAFA] hover:border-x-4 rounded-[4px] hover:border-[#4A5C6D]
                        flex flex-col justify-center items-start cursor-pointer transition-colors duration-200' key={link.label} >
                            <Link href={link.href}
                                onClick={onLinkClick}
                                className='w-full p-[10px] flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px]'>
                                <span className='w-full flex items-center text-[15px] sm:text-[16px] font-medium'>
                                    {link.label}
                                </span>
                                <span className='text-[13px] sm:text-[14px] text-[#727272]'>
                                    {link.description}
                                </span>
                            </Link>
                        </li>)}
                    <li className='w-full px-[8px] flex' >
                        <button type='button' className='w-full min-h-[44px] gap-[8px] hover:gap-[10px] py-[12px] text-left flex text-primary text-[15px] sm:text-[16px] items-center hover:text-secondary group
                        duration-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px]'>
                            view all conditions <LongArrowRight classNamePath='stroke-primary group-hover:stroke-secondary transition-all duration-300'
                                className='scale-60 mt-[-6px] shrink-0' />
                        </button>
                    </li>
                </ul>
            </div>

            <div className='px-4 sm:px-[24px] pt-4 lg:pt-0 md:col-span-2 lg:col-span-1 flex flex-col justify-between gap-2'>
                <div className='w-full overflow-hidden rounded-[6px] flex-1'>
                    <Image src={imageColumn} alt="" width={1000} height={1000} className="w-full h-[180px] sm:h-[220px] lg:h-full lg:max-h-[260px] object-cover" />
                </div>
                <button type='button' className='w-full min-h-[44px] justify-center gap-[8px] hover:gap-[10px] py-[12px] text-center flex text-primary text-[15px] sm:text-[16px] items-center hover:text-secondary group
                        duration-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px]'>
                    Get Started
                </button>
            </div>
        </div>
    )
}

export default Dropdown