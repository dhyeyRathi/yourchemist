'use client'
import { useState, useEffect } from 'react'
import Heading from './ui/Heading';
import { faqType } from '@/actions/faqs'
import { getFaqs } from '@/actions/faqs'

const FAQs = () => {
    const [faqs, setFaqs] = useState<faqType[]>([])
    const [activeQuestion, setActiveQuestion] = useState<number | string>()

    const handleActive = (id: number | string) => {
        setActiveQuestion(prev => prev = id);
    };
    useEffect(() => {
        async function getData() {
            const data = await getFaqs();
            setFaqs(data ?? [])
            handleActive(data[0]._id)
        }


        getData()

    }, [])

    return (
        <section className='flex flex-col gap-6 sm:gap-8 lg:gap-[46px] items-center w-full'>
            <Heading>
                Got Questions?  We&apos;ve Got Answers

            </Heading>
            <div className='w-full flex flex-col gap-3 sm:gap-4 lg:gap-[16px]'>
                {faqs.map((question) => {
                    const isActive = activeQuestion === question._id;
                    return (
                        <div
                            key={question._id}
                            className='w-full rounded-[8px] overflow-hidden bg-[#F4F4F4]'
                        >
                            <button
                                type="button"
                                onClick={() => handleActive(question._id)}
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