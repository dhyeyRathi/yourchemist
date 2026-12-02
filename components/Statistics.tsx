
import { Stat1, Stat2, Stat3, Stat4 } from './Icons/Statistics'

const Statistics = () => {
    return (
        <section className='flex w-full justify-between px-[32px] py-8'>
            <div className='flex flex-col items-center gap-[24px] max-w-[190px]'>
                <Stat1 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[40px] font-[600] text-center '>
                        50,000+
                    </h3>
                    <p className='text-center text-16 text-[#727272] font-[300]'>
                        Prescriptions Delivered
                        Safely
                    </p>
                </div>

            </div>
            <div className='flex flex-col items-center gap-[24px] max-w-[190px]'>
                <Stat2 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[40px] font-[600] text-center '>
                        20,000+
                    </h3>
                    <p className='text-center text-16 text-[#727272] font-[300]'>
                        Patients Supported Nationwide
                    </p>
                </div>
            </div>
            <div className='flex flex-col items-center gap-[24px] max-w-[190px]'>
                <Stat3 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[40px] font-[600] text-center '>
                        95%
                    </h3>
                    <p className='text-center text-16 text-[#727272] font-[300]'>
                        Patient Satisfaction <br />Rate
                    </p>
                </div>
            </div>
            <div className='flex flex-col items-center gap-[24px] max-w-[190px]'>
                <Stat4 />
                <div className='flex flex-col'>
                    <h3 className='font-agenda text-[40px] font-[600] text-center '>
                        24/7
                    </h3>
                    <p className='text-center text-16 text-[#727272] font-[300]'>
                        Expert Online<br /> Support
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Statistics