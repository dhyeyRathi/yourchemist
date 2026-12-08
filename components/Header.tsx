"use client"
import React, { useState } from 'react'
import Logo from './Icons/Logo'
import Link from 'next/link'
import { PharmacyLocator } from './Icons/PharmacyLocator'
import Button from './Button'
import { Search } from './Icons/Search'
import { Cart } from './Icons/Cart'
import { ArrowDropdown } from './Icons/ArrowDropdown'
import Dropdown from './ui/Dropdown'

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState<number>(0);
    const [mobileDropdownOpen, setMobileDropdownOpen] = useState<number>(0);

    const navItems = [
        {
            id: 1,
            href: "",
            label: "NHS Care & Support",
            dropdown: {
                dropdown: true,
                linksFirstColumn: [
                    { label: "NHS Pharmacy First", href: "/nhs-pharmacy-first" },
                ],
                linksSecondColumn: [
                    {
                        label: "Acute Sore Throat",
                        href: "/conditions/acute-sore-throat",
                        description: "An earache refers to pain in one or both ears and can range from a dull."
                    },
                    {
                        label: "Acute Sinusitis",
                        href: "/conditions/acute-sinusitis",
                        description: "An earache refers to pain in one or both ears and can range from a dull."
                    },
                    {
                        label: "Acute Otitis Media",
                        href: "/conditions/acute-otitis-media",
                        description: "An earache refers to pain in one or both ears and can range from a dull."
                    }
                ],
                imageColumn: "/Images/throat.png"
            }
        },
        {
            id: 2,
            href: "",
            label: "Everyday Ailments",
            dropdown: {
                dropdown: true,
                linksFirstColumn: [
                    { label: "Vaccinations", href: "/vaccinations" },
                    { label: "Bladder & Intimate Health", href: "/bladder-intimate-health" },
                    { label: "Skin & Scalp Conditions", href: "/skin-scalp-conditions" },
                    { label: "Pain, Sleep & General Wellness", href: "/pain-sleep-wellness" },
                    { label: "Travel & Parasite Prevention", href: "/travel-parasite-prevention" },
                ],
                linksSecondColumn: [
                    {
                        label: "Colic",
                        href: "/conditions/colic",
                        description: "An earache refers to pain in one or both ears and can range from a dull."
                    },
                    {
                        label: "Constipation",
                        href: "/conditions/constipation",
                        description: "An earache refers to pain in one or both ears and can range from a dull."
                    },
                    {
                        label: "Diarrhoea",
                        href: "/conditions/diarrhoea",
                        description: "An earache refers to pain in one or both ears and can range from a dull."
                    }
                ],
                imageColumn: "/Images/baby.png"
            },
        },
        {
            id: 3,
            href: "",
            label: "Lifestyle Treatments",
            dropdown: {
                dropdown: true,
                linksFirstColumn: [
                    { label: "Skin", href: "/skin" },
                    { label: "Women's Health", href: "/womens-health" },
                    { label: "Men's Health", href: "/mens-health" },
                    { label: "Weight Management", href: "/weight-management" },
                    { label: "Sexual Health", href: "/sexual-health" },
                ],
                linksSecondColumn: [
                    {
                        label: "Acne",
                        href: "/conditions/acne",
                        description: "A common skin condition that causes spots, oily skin and sometimes painful skin."
                    },
                    {
                        label: "Eczema & Dermatitis",
                        href: "/conditions/eczema-dermatitis",
                        description: "Skin conditions that cause dry, itchy, inflamed and irritated skin."
                    },
                    {
                        label: "Rosacea",
                        href: "/conditions/rosacea",
                        description: "A long-term skin condition that causes facial redness and visible blood vessels."
                    }
                ],
                imageColumn: "/Images/acne.png"
            }
        },
        {
            id: 4,
            href: "",
            label: "Shop",
            dropdown: {
                dropdown: false,
            }
        },
    ]
    return (
        <nav className='w-full inset-x-0 z-[100] fixed top-[12px] sm:top-[16px] xl:top-[24px] px-4 sm:px-6 xl:px-0 flex flex-col items-center'>
            <div className='hidden xl:flex w-full justify-between max-w-[1320px] px-[24px] py-[12px] items-center'>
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
            <div className='shadow-yc-header px-4 sm:px-[24px] py-2.5 sm:py-[12px]
               rounded-[20px] xl:rounded-[30px] w-full bg-white
               max-w-[1320px] flex items-center justify-between gap-2 relative'>

                <Link href="/" className='shrink-0'>
                    <Logo className='w-[140px] sm:w-[170px] xl:w-auto h-auto' />
                </Link>
                <ul className='hidden xl:flex text-14 font-acumin gap-[24px] items-center'>
                    {navItems.map((item) => (
                        <li
                            key={item.id}
                            className='flex items-center'
                            onMouseEnter={() => setDropdownOpen(item.dropdown.dropdown ? item.id : 0)}
                        >
                            <Link
                                href={item.href || '#'}
                                aria-expanded={item.dropdown.dropdown ? dropdownOpen === item.id : undefined}
                                onClick={(e) => {
                                    if (!item.href && item.dropdown.dropdown) {
                                        e.preventDefault();
                                        setDropdownOpen((prev) => (prev === item.id ? 0 : item.id));
                                    }
                                }}
                                className='flex gap-[2px] items-center duration-300 transition-all group hover:text-primary'
                            >
                                {item.label}
                                <span className={`mt-[-3px] duration-300 transition-all ${dropdownOpen === item.id ? 'rotate-180' : 'group-hover:rotate-180'}`}>
                                    {item.dropdown.dropdown && <ArrowDropdown />}
                                </span>
                            </Link>
                            {dropdownOpen === item.id && item.dropdown.dropdown && (
                                <div className='xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:top-full xl:pt-3 xl:w-[min(1165px,calc(100vw-3rem))] z-50'>
                                    <Dropdown
                                        linksFirstColumn={item.dropdown.linksFirstColumn}
                                        linksSecondColumn={item.dropdown.linksSecondColumn}
                                        imageColumn={`${item.dropdown.imageColumn}`}
                                        onLinkClick={() => setDropdownOpen(0)}
                                        onMouseLeave={() => setDropdownOpen(0)}
                                    />
                                </div>
                            )}

                        </li>
                    ))}
                </ul>

                <div className='flex gap-2 sm:gap-[12px] items-center'>
                    <button className='w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full hover:bg-primary transition-all duration-300 flex items-center justify-center'>
                        <Search />
                        <span className='sr-only'>Search button</span>
                    </button>
                    <button className='w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full hover:bg-[#3674B5] transition-all duration-300 flex items-center justify-center'>
                        <Cart />
                        <span className='sr-only'>My cart button</span>
                    </button>
                    <Button className='hidden sm:flex'>
                        Order Prescriptions
                    </Button>
                    <button
                        type='button'
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-expanded={mobileMenuOpen}
                        aria-label='Toggle navigation menu'
                        className='xl:hidden w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full border border-[#E8E8E8] flex flex-col items-center justify-center gap-[5px] text-secondary hover:border-primary transition-colors duration-300'
                    >
                        <span className={`w-[18px] h-[2px] bg-secondary transition-transform duration-300 ${mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
                        <span className={`w-[18px] h-[2px] bg-secondary transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-[18px] h-[2px] bg-secondary transition-transform duration-300 ${mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className='xl:hidden w-full max-w-[1320px] max-h-[calc(100vh-90px)] overflow-y-auto mt-2 bg-white rounded-[20px] shadow-yc-header border border-[#E8E8E8] p-5 flex flex-col gap-4'>
                    <ul className='flex flex-col gap-3 text-16 font-acumin'>
                        {navItems.map((item) => (
                            <li key={item.id} className='border-b border-[#E8E8E8]/60 pb-2.5 last:border-b-0 last:pb-0'>
                                {item.dropdown.dropdown ? (
                                    <>
                                        <button
                                            type='button'
                                            onClick={() => setMobileDropdownOpen((prev) => (prev === item.id ? 0 : item.id))}
                                            aria-expanded={mobileDropdownOpen === item.id}
                                            className='w-full min-h-[44px] flex items-center justify-between text-secondary hover:text-primary transition-colors duration-300'
                                        >
                                            <span>{item.label}</span>
                                            <span className={`transition-transform duration-300 ${mobileDropdownOpen === item.id ? 'rotate-180' : ''}`}>
                                                <ArrowDropdown />
                                            </span>
                                        </button>
                                        {mobileDropdownOpen === item.id && (
                                            <Dropdown
                                                className='mt-2 drop-shadow-none border border-[#E8E8E8]'
                                                linksFirstColumn={item.dropdown.linksFirstColumn}
                                                linksSecondColumn={item.dropdown.linksSecondColumn}
                                                imageColumn={`${item.dropdown.imageColumn}`}
                                                onLinkClick={() => {
                                                    setMobileMenuOpen(false);
                                                    setMobileDropdownOpen(0);
                                                }}
                                            />
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={item.href || '/'}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className='min-h-[44px] flex items-center justify-between text-secondary hover:text-primary transition-colors duration-300'
                                    >
                                        <span>{item.label}</span>
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>

                    <div className='border-t border-[#E8E8E8] pt-3 flex flex-wrap items-center justify-between gap-3 text-14 font-acumin text-secondary-muted'>
                        <div className='flex flex-wrap items-center gap-3'>
                            <Link href={`/`} onClick={() => setMobileMenuOpen(false)} className='hover:text-primary hover:underline'>About</Link>
                            <span className='text-[#CFCFCF]'>|</span>
                            <Link href={`/`} onClick={() => setMobileMenuOpen(false)} className='hover:text-primary hover:underline'>Contact Us</Link>
                            <span className='text-[#CFCFCF]'>|</span>
                            <Link href={`/`} onClick={() => setMobileMenuOpen(false)} className='hover:text-primary hover:underline'>Account Login</Link>
                        </div>
                        <button className='font-acumin text-14 flex items-center gap-[6px] font-semibold text-secondary hover:underline'>
                            <PharmacyLocator />
                            Pharmacy Finder
                        </button>
                    </div>

                    <div className='sm:hidden pt-1'>
                        <Button className='w-full max-w-full justify-center'>
                            Order Prescriptions
                        </Button>
                    </div>
                </div>
            )}

        </nav>
    )
}



export default Header