import React from 'react'
import Logo from './Icons/Logo'
import Link from 'next/link'
import { PharmacyLocator } from './Icons/PharmacyLocator'
import Button from './Button'
import { Search } from './Icons/Search'
import { Cart } from './Icons/Cart'
import { ArrowDropdown } from './Icons/ArrowDropdown'

const Header = () => {
    const navItems = [
        {
            id: 1,
            href: "",
            label: "NHS Care & Support",
            dropdown: true
        },
        {
            id: 2,
            href: "",
            label: "Everyday Ailments",
            dropdown: true
        },
        {
            id: 3,
            href: "",
            label: "Lifestyle Treatments",
            dropdown: true
        },
        {
            id: 4,
            href: "",
            label: "Shop",
            dropdown: false
        },
    ]
    return (
        <nav className='w-[100vw] z-[100] fixed top-[24px] flex flex-col items-center'>
            <div className='flex w-full justify-between max-w-[1320px] px-[24px] py-[12px] items-center'>
                <ul className='flex gap-[20px] text-16 font-acumin items-center'>
                    <li className='hover:underline transition-all duration-300'>
                        <Link href={`/`}>About </Link>
                    </li>
                    <li className='pointer-events-none'>
                        |
                    </li>
                    <li className='hover:underline transition-all duration-300'>
                        <Link href={`/`}>Contact Us</Link>
                    </li>
                    <li className='pointer-events-none'>
                        |
                    </li>
                    <li className='hover:underline transition-all duration-300'>
                        <Link href={`/`}>Account Login</Link>
                    </li>
                </ul>

                <button className='font-acumin text-16 flex gap-[8px] font-semibold hover:underline transition-all duration-300'>
                    <PharmacyLocator />
                    Pharmacy Finder
                </button>

            </div>
            <div className='shadow-yc-header px-[24px] py-[12px]
               rounded-[30px] w-full bg-white
               max-w-[1320px] flex items-center justify-between'>

                <Logo />
                <ul className='flex text-14 font-acumin gap-[24px] items-center'>
                    {navItems.map((item) => (
                        <li key={item.id} className='flex items-center group duration-300 transition-all hover:text-primary'>
                            <Link href={item.href} className='flex gap-[2px] items-center'>{item.label}
                                <span className='mt-[-3px] group-hover:rotate-180  duration-300 transition-all  '>{
                                    item.dropdown && <ArrowDropdown />}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className='flex gap-[12px] items-center'>
                    <button className='w-[44px] h-[44px] rounded-full hover:bg-primary transition-all duration-300'>
                        <Search />
                        <span className='sr-only'>Search button</span>
                    </button>
                    <button className='w-[44px] h-[44px] rounded-full hover:bg-[#3674B5] transition-all duration-300'>
                        <Cart />
                        <span className='sr-only'>My cart button</span>
                    </button>
                    <Button>
                        Order Prescriptions
                    </Button>

                </div>
            </div>

        </nav>
    )
}



export default Header