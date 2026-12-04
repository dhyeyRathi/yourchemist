import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react'


const layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <Header />
            <main className='max-w-[1440px] sm:pt-[50px] lg:pt-35 pb-12 sm:pb-16 xl:pb-20 px-[20px] sm:px-[40px] xl:px-[60px] 
                            self-center w-full flex flex-col items-center '>
                {children}
            </main>
            <Footer />
        </>
    )
}

export default layout