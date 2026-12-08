"use client"
import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import Heading, { HeadingHighlight } from '../ui/Heading'
import Button, { ArrowButtons } from '../Button'
import ProductCard from '../ui/ProductCard'
import { getProducts } from '@/actions/products'
import { ProductType } from '@/actions/products'


const TopProducts = () => {
    // const products = [
    //     {
    //         id: "nurofen-ibuprofen",
    //         name: "Nurofen Ibuprofen 200mg Tablets, 16 Tablets",
    //         description: "For Headache, Migraine, Back Pain, Cold & Flu Relief",
    //         image: "/Images/nurofen.png",
    //         prescriptionOnly: true,
    //         saveAmount: "£5.13",
    //         rating: 4.5,
    //         reviewCount: 9403,
    //         price: 6,
    //         originalPrice: 11.13,
    //         unitInfo: "16 Tablets | £18 per 100g",
    //     },
    //     {
    //         id: "anadin-extra",
    //         name: "Anadin Extra 500mg",
    //         description: "Helps relieve headaches, migraines, and muscle pain",
    //         image: "/Images/anadin.png",
    //         prescriptionOnly: true,
    //         saveAmount: "£9.64",
    //         rating: 4.5,
    //         reviewCount: 9403,
    //         price: 9,
    //         originalPrice: 18.64,
    //         unitInfo: "10 Tablets | £14 per pack",
    //     },
    //     {
    //         id: "solpadeine-max",
    //         name: "Solpadeine Max 500mg/8mg Tablets",
    //         description: "Quick pain and fever relief for everyday aches",
    //         image: "/Images/solpadeine.png",
    //         prescriptionOnly: true,
    //         saveAmount: "£5.83",
    //         rating: 4.5,
    //         reviewCount: 9403,
    //         price: 11,
    //         originalPrice: 16.83,
    //         unitInfo: "20g | £15 per 100g",
    //     },
    //     {
    //         id: "panadol-extra",
    //         name: "Panadol 50g",
    //         description: "Fast relief for headaches, fever, and mild pain",
    //         image: "/Images/panadol.png",
    //         prescriptionOnly: true,
    //         saveAmount: "£8.53",
    //         rating: 4.5,
    //         reviewCount: 9403,
    //         price: 10,
    //         originalPrice: 18.53,
    //         unitInfo: "20g | £15 per 100g",
    //     },
    // ];
    const [products, setProducts] = useState<ProductType[] | []>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [totalSlides, setTotalSlides] = useState(0);
    const swiperRef = useRef<SwiperType | null>(null);

    useEffect(() => {
        async function getData() {
            const data = await getProducts();
            setProducts(data ?? [])
        }

        getData()
    }, [])
    return (
        <section className='w-full items-center flex flex-col gap-6 sm:gap-8 xl:gap-[36px]'>
            <div className='w-full flex justify-between items-end gap-3 sm:gap-4'>
                <Heading className='flex-1 min-w-0 xl:flex-none xl:max-w-[70%] text-start'>
                    From Everyday Relief to Ongoing Wellbeing, Discover Trusted Medicines &
                    <HeadingHighlight> Pharmacy Essentials </HeadingHighlight>
                </Heading>
                <ArrowButtons
                    className='mb-1 sm:mb-2 shrink-0'
                    reverse={true}
                    onClickLeft={() => swiperRef.current?.slidePrev()}
                    onClickRight={() => swiperRef.current?.slideNext()}
                />
            </div>
            <Swiper
                className='w-full !py-2'
                slidesPerView={1}
                spaceBetween={20}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                    1280: { slidesPerView: 4 },
                }}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                    setTotalSlides(swiper.snapGrid.length);
                }}
                onSnapGridLengthChange={(swiper) => setTotalSlides(swiper.snapGrid.length)}
                onSlideChange={(swiper) => setActiveIndex(swiper.snapIndex)}
            >
                {
                    products.map((prod: ProductType) => (
                        <SwiperSlide key={prod.id}>
                            <ProductCard
                                id={prod.id}
                                name={prod.name}
                                description={prod.description}
                                image={prod.image}
                                prescriptionOnly={prod.prescriptionsOnly}
                                saveAmount={prod.discount}
                                rating={prod.rating}
                                reviewCount={prod.reviews}
                                price={prod.price}
                                originalPrice={prod.oldPrice}
                                unitInfo={prod.pricePerUnit} />
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <div className='flex items-center justify-center gap-1.5'>
                {Array.from({ length: Math.max(totalSlides, 1) }).map((_, index) => (
                    <div
                        key={index}
                        className={`h-[6px] rounded-full transition-all duration-300 ${
                            activeIndex === index ? 'w-[20px] bg-primary' : 'w-[6px] bg-[#D9D9D9]'
                        }`}
                    />
                ))}
            </div>
            <Button className='xl:mt-[-8px]'>Shop Pharmacy Essentials</Button>

        </section >
    )
}

export default TopProducts