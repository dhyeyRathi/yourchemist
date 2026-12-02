import React from 'react'
import Heading from './ui/Heading'
import Button from './Button'

const Newsletter = () => {
    return (
        <section className='w-full flex flex-col items-center gap-[44px]'>
            <Heading>
                Subscribe to Our Newsletter
            </Heading>
            <span className='text-center text-16 text-[#727272] max-w-[55%] font-[300]'>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the .
                Lorem Ipsum is simply dummy text of the printing and typesetting.
            </span>

            <div className='w-full bg-white max-w-[45%] rounded-100 flex justify-between px-[2px] py-[3px] items-center
             rounded-[100px] border border-primary'>
                <label className='sr-only' htmlFor='ns-search'>Search Conditions</label>
                <input
                    id='ns-search'
                    className='bg-white ml-[20px] w-full h-full text-16 pl-2 font-acumin text-secondary outline-none flex items-center'
                    placeholder='Enter your email address'
                />
                <Button>
                    Submit
                </Button>
            </div>
        </section>
    )
}

export default Newsletter