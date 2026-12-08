import Image from 'next/image';
import React from 'react'
import { GreyStar, HalfYellowStar, YellowStar } from '../Icons/Stars'
import Button, { ButtonVar2 } from '../Button';
import Badge from './Badge';


interface Product {
    id: string;
    name: string;
    description: string;
    image: string;
    prescriptionOnly?: boolean;
    saveAmount?: string;
    rating: number;
    reviewCount: number;
    price: number;
    originalPrice?: number;
    unitInfo: string;
}


const ProductCard = ({
    id,
    name,
    description,
    image,
    prescriptionOnly,
    saveAmount,
    rating,
    reviewCount,
    price,
    originalPrice,
    unitInfo
}: Product) => {
    const fullCount = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    const emptyCount = 5 - fullCount - (hasHalf ? 1 : 0);
    return (
        <div className='flex flex-col w-full xl:w-[310px] p-[20px] h-[560px] rounded-[20px] overflow-hidden border border-[#E8E8E8]
        shadow-[0px_0px_8px_rgb(0,0,0,0.1)] gap-[20px]'>
            <div className='flex-1 rounded-[16px] h-[40%] bg-[#CFCFCF]/30 flex relative justify-center items-center p-2'>
                <Image src={image} alt={name} width={1000} height={1000} className='h-full w-auto object-stretch' />
                <div className='absolute z-10 top-2  flex right-2 gap-[4px]'>
                    {prescriptionOnly && <div className='
                text-[14px] text-white bg-[#4A5C6D] px-[8px] rounded-full'>Prescription Only</div>}
                    {saveAmount && <div className='
                text-[14px] text-white bg-[#C50000] px-[8px] rounded-full'>{saveAmount}</div>}
                </div>
            </div>
            <div className='flex-1 flex flex-col gap-[4px] w-full'>
                <h3 className='text-[20px] font-[600]'>
                    {name}
                </h3>
                <p className='text-[#727272] text-[14px]'>
                    {description}
                </p>
                <div className='flex gap-[8px] items-center'>
                    <div className='flex h-[6px] gap-[4px] items-center'>
                        {Array.from({ length: fullCount }).map((_, index) => (
                            <YellowStar key={`full-${id}-${index}`} />
                        ))}
                        {hasHalf && <HalfYellowStar />}
                        {Array.from({ length: emptyCount }).map((_, index) => (
                            <GreyStar key={`empty-${id}-${index}`} />
                        ))}
                    </div>
                    <span>
                        ({reviewCount})
                    </span>
                </div>
                <div className='flex items-baseline gap-[4px]'>
                    <h4 className='text-[20px] font-[600]'>
                        £{price}/pack
                    </h4>
                    <span className='text-[14px] text-[#727272]'>
                        was<s> £{originalPrice}</s>
                    </span>
                </div>
                <span className='text-[14px] text-[#727272]'>
                    {unitInfo}
                </span>
                <div className='w-full mt-auto'>
                    <ButtonVar2 className='w-full'>Add to Cart</ButtonVar2>
                </div>
            </div>
        </div>
    )
}

export default ProductCard