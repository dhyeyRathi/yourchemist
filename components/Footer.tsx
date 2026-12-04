import Link from 'next/link';
import React from 'react'
import { ArrowRight } from './Icons/Arrows';
import { Email, LocationGreen, Telephone } from './Icons/Information';
import { LinkSquare } from './Icons/Link';
import { Facebook, Instagram, LinkedIn, Twitter } from './Icons/Social';
import { RegisteredPharmacy, NHS, SecuritySSL } from './Icons/Registrations';
import { WaterMark } from './Icons/WaterMark';

const Footer = () => {
    const footerData = [
        {
            id: 1,
            title: "Legal & Safety",
            links: [
                { text: "Terms & Conditions", href: "/terms-and-conditions", icon: <ArrowRight /> },
                { text: "Privacy Policy", href: "/privacy-policy", icon: <ArrowRight /> },
                { text: "Cookie Policy", href: "/cookie-policy", icon: <ArrowRight /> },
                { text: "Complaints Procedure", href: "/complaints", icon: <ArrowRight /> },
                { text: "Accessibility Statement", href: "/accessibility", icon: <ArrowRight /> },
                { text: "About Us", href: "/about", icon: <ArrowRight /> },
            ],
        },
        {
            id: 2,
            title: "Information",
            links: [
                {
                    icon: <LocationGreen />,
                    text: "10 High Street, London, UK",
                    href: "https://maps.google.com/?q=10+High+Street+London+UK",
                },
                {
                    icon: <Telephone />,
                    text: "+44 1234 567 890",
                    href: "tel:+441234567890",
                },
                {
                    icon: <Email />,
                    text: "contact@yourpharmacy.co.uk",
                    href: "mailto:contact@yourpharmacy.co.uk",
                },
            ],
        },
        {
            id: 3,
            title: "Regulatory Information",
            details: [
                {
                    label: "GPhC Registration:",
                    value: "Pharmacy: 1234567",
                },
                {
                    label: "Registration Status:",
                    link: "Verify Registration",
                    href: "https://www.pharmacyregulation.org/",
                },
                {
                    label: "Superintendent Pharmacist:",
                    value: "Dr. Sarah Johnson",
                    additional: "GPhC Reg: 2345678",
                },
                {
                    label: "Pharmacy Owner:",
                    value: "Digital Health Pharmacy Ltd",
                    additional: "Company No: 12345678",
                },
            ],
        },
        {
            id: 4,
            title: "Opening Hours",
            hours: [
                {
                    day: "Monday - Friday",
                    time: "09:00AM to 06:00PM",
                },
                {
                    day: "Saturday",
                    time: "11:00AM to 03:00PM",
                },
                {
                    day: "Sunday",
                    time: "Emergency Only",
                },
            ],
        },

    ];

    //  {
    //         title: "Social & Safety",
    //         description:
    //             "",
    //         socials: [
    //             { name: "Facebook", icon: "facebook", href: "#" },
    //             { name: "Twitter", icon: "twitter", href: "#" },
    //             { name: "Instagram", icon: "instagram", href: "#" },
    //             { name: "LinkedIn", icon: "linkedin", href: "#" },
    //         ],
    //         badges: [
    //             { name: "Registered Pharmacy", image: "/Images/registered-pharmacy.png" },
    //             { name: "NHS Services", image: "/Images/nhs-services.png" },
    //             { name: "Secure Website", image: "/Images/secure-website.png" },
    //         ],
    //         emergency: {
    //             title: "Medical Emergency?",
    //             description: "Call 999 or visit A&E",
    //         },
    //     },

    const links = [
        { name: "GPhC Website", href: "https://www.pharmacyregulation.org/" },
        { name: "NHS Website", href: "https://www.nhs.uk/" },
    ]

    return (
        <section className='w-full flex flex-col items-center'>
            <WaterMark className='w-full max-w-[1053px] h-auto px-4 xl:px-0' />

            <div className='w-full bg-secondary flex flex-col py-[34px] items-center'>
                <div className='w-full max-w-[1440px] px-[20px] sm:px-[40px] xl:px-[60px] flex flex-col gap-[12px]'>
                    <div className='w-full flex flex-col xl:flex-row gap-10 xl:gap-[64px]'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:flex gap-8 sm:gap-10 xl:gap-[52px] text-white'>
                            {footerData.map((data) =>
                                <div key={data.id} className='flex flex-col gap-[20px]'>
                                    <span className='text-20'>
                                        {data.title}
                                    </span>
                                    <ul className={`flex flex-col gap-[12px] text-14 leading-tight`}>
                                        {data.links?.map((item) => (
                                            <li key={item.text} className='flex items-center gap-[8px]'>
                                                <span className='mt-[-3px] '>{item?.icon}</span>
                                                <Link href={item?.href || ''}>
                                                    {item.text}
                                                </Link>
                                            </li>
                                        ))}
                                        {data.details?.map((item) => (
                                            <li key={item.label} className=''>
                                                <h3 className='pointer-events-none text-[#FAAD45]'>{item.label}</h3>
                                                {item.value && <h4 className='pointer-events-none'>{item.value}</h4>}
                                                {item.additional &&
                                                    <p>{item.additional}</p>}
                                                {item.link && <Link href={item?.href || ''} className='text-primary flex gap-[2px] items-center '>
                                                    {item?.link} <LinkSquare className='fill-primary mt-[-3px]' />
                                                </Link>}
                                            </li>
                                        ))}
                                        {data.hours?.map((item) => (
                                            <li key={item.day} className='pointer-events-none'>
                                                <h3 className='text-[#FAAD45]'>{item.day}</h3>
                                                <p>
                                                    {item.time}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>


                                </div>)}
                        </div>
                        <div className='flex flex-col text-14 gap-[24px] max-w-full xl:max-w-[285px] text-white'>
                            <p className=''>
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
                            </p>
                            <div className='flex gap-[15px]'>
                                <Link href={`https://www.facebook.com/`}><Facebook />
                                    <span className='sr-only'>Facebook button</span></Link>
                                <Link href={`https://x.com/`}> <Twitter />
                                    <span className='sr-only'>Twitter button</span></Link>
                                <Link href={`https://www.instagram.com/`}> <Instagram />
                                    <span className='sr-only'>Instagram button</span></Link>
                                <Link href={`https://in.linkedin.com/`}><LinkedIn />
                                    <span className='sr-only'>LinkedIn button</span></Link>
                            </div>
                            <div className='flex gap-[10px] flex-wrap'>
                                <span><RegisteredPharmacy /></span>
                                <span><NHS /></span>
                                <span><SecuritySSL /></span>
                            </div>
                            <div className='pointer-events-none font-semibold leading-tight text-16 tracking-0'>
                                <p className='text-[#72CBDC]'>Medical Emergency?</p>
                                <p>Call 999 or visit A&E</p>
                            </div>

                        </div>
                    </div>

                    <div className='w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-[28px] border-y border-[#23588F]/50'>
                        <span className='text-white text-14'>
                            © 2024 Digital Health Pharmacy Ltd. All rights reserved.
                            <br />Registered in England & Wales. Company No: 12345678
                        </span>
                        <div className='flex flex-wrap gap-[24px]'>
                            {links.map((link, index: number) =>
                                <Link href={link.href} key={link.name} className='text-white flex gap-2 items-center text-14'>
                                    {link.name} <span><LinkSquare className='mt-[-1px] fill-white' /></span>
                                </Link>)}
                        </div>


                    </div>
                    <div className='w-full flex items-center mt-[14px] justify-center text-white text-14'>
                        <span>Powered by healthya | ConX</span>
                    </div>
                </div>
            </div>

        </section >
    )
}

export default Footer