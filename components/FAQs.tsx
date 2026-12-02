'use client'
import { useState } from 'react'
import Heading from './ui/Heading';

const FAQs = () => {
    // const [faqsData, setFaqsData] = useState<faqType[]>([]);
    const [activeQuestion, setActiveQuestion] = useState<number | null>(null)

    // useEffect(() => {
    //     async function getData() {
    //         const data = await getFaqs();
    //         setFaqsData(data ?? [])
    //     }

    //     getData()
    // }, [])
    const faqsData = [
        {
            id: 1,
            question: "How can Pharmacy First save time?",
            answer:
                "Pharmacy First will help you get seen by a healthcare professional quickly. Instead of waiting for a GP appointment, going to A&E or attending out-of-hours NHS services, you can walk into your nearest Well Pharmacy and have a private consultation with one of our pharmacists whenever you need to.",
        },
        {
            id: 2,
            question: "How do I place an order for my prescription online?",
            answer:
                "You can place your prescription order online through our website by selecting your required medicines, uploading your prescription if necessary, and completing the checkout process.",
        },
        {
            id: 3,
            question: "Will my personal information and medical details stay private and secure?",
            answer:
                "Yes, your personal information and medical details are handled securely and confidentially in accordance with applicable data protection regulations.",
        },
        {
            id: 4,
            question: "How long does it usually take for my medicines to be delivered?",
            answer:
                "Delivery times depend on the availability of your medicines and your delivery location. Once your order is confirmed, you will receive updates regarding its delivery.",
        },
        {
            id: 5,
            question: "In what ways can Pharmacy First help me save time compared to visiting a GP?",
            answer:
                "Pharmacy First allows you to consult a pharmacist directly for eligible conditions without needing to book or wait for a GP appointment, helping you get advice and treatment more quickly.",
        },
    ];
    return (
        <section className='flex flex-col gap-6 sm:gap-8 lg:gap-[46px] items-center w-full'>
            <Heading>
                Got Questions?  We&apos;ve Got Answers

            </Heading>
            <div className='w-full flex flex-col gap-3 sm:gap-4 lg:gap-[16px]'>
                {faqsData.map((question) => {
                    const isActive = activeQuestion === question.id;
                    return (
                        <div
                            key={question.id}
                            className='w-full rounded-[8px] overflow-hidden bg-[#F4F4F4]'
                        >
                            <button
                                type="button"
                                onClick={() => setActiveQuestion(isActive ? null : question.id)}
                                aria-expanded={isActive}
                                className={`w-full px-[21px] py-[18px] flex items-center justify-between text-left transition-colors duration-300 ease-in-out cursor-pointer ${isActive ? 'bg-primary text-white' : 'bg-[#F4F4F4] text-secondary'
                                    }`}
                            >
                                <h3 className='text-base font-medium leading-snug'>
                                    {question.question}
                                </h3>
                                <span
                                    aria-hidden="true"
                                    className='text-2xl sm:text-3xl leading-none shrink-0 ml-4'
                                >
                                    {isActive ? '−' : '+'}
                                </span>
                            </button>
                            <div
                                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                    }`}
                            >
                                <div className='overflow-hidden'>
                                    <p className='px-[21px] py-[18px] text-xs sm:text-sm lg:text-16 text-secondary-muted max-w-full lg:max-w-[75%] leading-relaxed'>
                                        {question.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    )
}

export default FAQs