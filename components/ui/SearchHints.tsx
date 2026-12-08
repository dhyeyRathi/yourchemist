"use client"
import { useState, useEffect, useMemo } from 'react'
import { getCondition, conditionType } from '@/actions/conditions'
import Button from '../Button'
import { NHSnoBG } from '../Icons/Registrations'
import Link from 'next/link'

const SearchHints = () => {
    const [conditions, setConditions] = useState<conditionType[]>([])
    const [isTyping, setIsTyping] = useState<string>('');
    const [filteredConditions, setFilteredConditions] = useState<conditionType[]>([]);


    useEffect(() => {
        async function getConditions() {
            const data = await getCondition()
            setConditions(data ?? [])
            console.log(data)
        }

        getConditions()
    }, [])

    useEffect(() => {
        const filterCond = () => {
            const filtered = conditions.filter((condition) =>
                condition?.condition?.toLowerCase().includes(isTyping.toLowerCase())
            )

            setFilteredConditions(filtered)
        }

        filterCond()
    }, [isTyping])


    return (
        <div className='w-full bg-white rounded-100 flex justify-between px-[5px] py-[5px] items-center rounded-[100px] shadow-yc-sm xl:shadow-none
                             relative'>
            <label className='sr-only' htmlFor='hero-search'>Search Conditions</label>
            <input
                onChange={(e) => setIsTyping(e.target.value)}
                id='hero-search'
                className='bg-white ml-3 sm:ml-[20px] w-full h-12 text-[14px] sm:text-16 pl-2 sm:pl-6 font-acumin text-secondary
                 outline-none flex items-center'
                placeholder='What Conditions are you looking for?'
            />

            <Button className='shrink-0'>
                Search
            </Button>



            {isTyping && filteredConditions.length > 0 && <div className='absolute bg-white justify-center inset-x-0 top-16 z-50 rounded-[10px] py-[8px] px-[20px] overflow-y-auto
        flex flex-col shadow-[0px_10px_10px_rgb(0_0_0_/_0.15)]' >
                <ul className='w-full h-full'>
                    {filteredConditions.map((con, index) => (
                        <li key={con.slug} className={`w-full py-[12px] text-[14px] flex items-center justify-between   ${index === filteredConditions.length - 1 ?
                            '' : 'border-b border-[#DFDFDF]'
                            }`}>
                            <Link className='flex justify-between w-full items-center h-12' href={`/${con.slug}`}>
                                {con.condition} {con.nhs && <NHSnoBG className='mt-[16px]' />}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            }
        </div>

    )
}

export default SearchHints