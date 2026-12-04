
import { Stat1, Stat2, Stat3, Stat4 } from './Icons/Statistics'

const Statistics = () => {
    return (
        <section className='grid grid-cols-2 lg:grid-cols-4 xl:flex w-full justify-between justify-items-center gap-6 sm:gap-8 px-4 sm:px-[32px] py-6 sm:py-8'>
            <div className='flex flex-col items-center gap-4 sm:gap-[24px] max-w-[190px] w-full'>
                <Stat1 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[30px] sm:text-[36px] xl:text-[40px] font-[600] text-center '>
                        50,000+
                    </h3>
                    <p className='text-center text-14 sm:text-16 text-[#727272] font-[300]'>
                        Prescriptions Delivered
                        Safely
                    </p>
                </div>

            </div>
            <div className='flex flex-col items-center gap-4 sm:gap-[24px] max-w-[190px] w-full'>
                <Stat2 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[30px] sm:text-[36px] xl:text-[40px] font-[600] text-center '>
                        20,000+
                    </h3>
                    <p className='text-center text-14 sm:text-16 text-[#727272] font-[300]'>
                        Patients Supported Nationwide
                    </p>
                </div>
            </div>
            <div className='flex flex-col items-center gap-4 sm:gap-[24px] max-w-[190px] w-full'>
                <Stat3 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[30px] sm:text-[36px] xl:text-[40px] font-[600] text-center '>
                        95%
                    </h3>
                    <p className='text-center text-14 sm:text-16 text-[#727272] font-[300]'>
                        Patient Satisfaction <br />Rate
                    </p>
                </div>
            </div>
            <div className='flex flex-col items-center gap-4 sm:gap-[24px] max-w-[190px] w-full'>
                <Stat4 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[30px] sm:text-[36px] xl:text-[40px] font-[600] text-center '>
                        24/7
                    </h3>
                    <p className='text-center text-14 sm:text-16 text-[#727272] font-[300]'>
                        Expert Online<br /> Support
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Statistics