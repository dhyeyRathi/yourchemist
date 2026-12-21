import Image from 'next/image'
import { BannerArt } from './Icons/BannerArt'
import { NHSnoBG } from './Icons/Registrations'
import { YellowStar } from './Icons/Stars'
import { GooglePlay, AppleStore } from './Icons/DownloadsStore'

const Banner = () => {
    return (
        <section
            aria-labelledby="app-banner-title"
            className="relative isolate w-full overflow-hidden rounded-2xl bg-[#4A5C6D] text-white lg:min-h-[320px] xl:min-h-[340px]"
        >
            <div className="relative z-10 flex flex-col gap-6 px-5 pt-6 sm:px-8 sm:pt-8 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[58%] lg:justify-center lg:gap-6 lg:py-8 xl:w-[56%] xl:px-12">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <NHSnoBG className="h-6 w-auto" />
                    <span className="inline-flex h-6 items-center gap-2 text-sm font-medium">
                        <YellowStar className="h-5 w-5" />
                        4.8 App Rating
                    </span>
                </div>

                <h2 id="app-banner-title" className="max-w-[590px] font-acumin text-[25px] font-medium leading-[1.16] sm:text-[30px] sm:leading-[1.2] xl:text-[34px]">
                    Join <strong className="font-semibold">50,000+</strong> happy patients who order their prescriptions anytime with our mobile app.
                </h2>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <div className="rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white">
                        <GooglePlay className="h-10 w-[120px]" aria-hidden="true" />
                        <span className="sr-only">Download from Google Play</span>
                    </div>
                    <div className="rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white">
                        <AppleStore className="h-10 w-[120px]" aria-hidden="true" />
                        <span className="sr-only">Download from the App Store</span>
                    </div>
                </div>
            </div>

            <div className="relative mt-1 h-[clamp(150px,42vw,270px)] overflow-hidden sm:mt-0  lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[53%]">
                <Image
                    src="/Images/mobile.png"
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 100vw, 53vw"
                    className="absolute md:z-10 opacity-20 md:opacity-100"
                />
                <BannerArt className="pointer-events-none absolute top-0 right-0 z-0 " />
            </div>
        </section>
    )
}

export default Banner
