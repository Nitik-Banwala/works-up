"use client";
import React, { useRef } from "react";
import Icons from './common/Icons'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from 'next/image'
import { SLIDER } from '@/utils/helper'

const Explore = () => {
    const swiperRef = useRef(null);

    return (
        <div className='px-4 sm:px-6 Outfit lg:px-4 mt-26.25 mb-34.25'>

            <div className='absolute sm:flex hidden right-0 z-[-1] -mt-10'>
                <Image
                    src={'/assets/images/elipsone.png'}
                    width={192.15}
                    height={237.62}
                    alt='elipsone'
                    className="w-[130.1px] h-[250.1px] pointer-events-none"
                />
            </div>

            <div className='flex flex-col z-10 items-center justify-center'>
                <Icons icon={'line'} />
                <h2 className='font-medium text-40 leading-120 mt-2.5 text-dark text-center'>
                    Explore Our Features
                </h2>

                <div className="relative mt-17.5 z-10 flex items-center justify-center gap-4 sm:gap-6 lg:gap-8 w-full">

                    <button
                        className="swiper-button-prev-custom w-10 h-10 bg-white group hover:bg-[linear-gradient(223.49deg,#FBC524_-75.58%,#E939D9_2.42%,#2ABAE9_74.42%)] hover:text-white duration-500 hover:border-none border rounded-full min-[413px]:flex hidden items-center justify-center text-lg font-bold transition-all shrink-0"
                    >
                        <Icons icon={'prev'} />
                    </button>

                    <div className="flex-1 min-w-0 max-w-285">
                        <Swiper
                            ref={swiperRef}
                            modules={[Navigation, Autoplay]}
                            loop={true}
                            slidesPerView={"auto"}
                            spaceBetween={24}
                            navigation={{
                                nextEl: ".swiper-button-next-custom",
                                prevEl: ".swiper-button-prev-custom",
                            }}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                            }}
                            speed={800}
                            breakpoints={{
                                0: { spaceBetween: 12 },
                                640: { spaceBetween: 16 },
                                1024: { spaceBetween: 24 },
                            }}
                        >
                            {SLIDER.map((item, index) => (
                                <SwiperSlide key={index} className="w-[267.1px]! bg-white">
                                    <div className="w-[267.1px] cursor-pointer flex flex-col items-center text-center justify-center hover:border-white duration-500 hover:shadow-[0px_1px_30px_0px_#0000001A] rounded-lg min-h-[249.1px] border border-black/10">
                                        <Icons icon={item.icon} />
                                        <p className="mt-8.25 mb-4 text-xl text-dark font-medium leading-110">
                                            {item.heading}
                                        </p>
                                        <p className="max-w-[196.1px] Inter whitespace-pre-line text-black/70 font-normal text-base leading-120">
                                            {item.para}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    <button
                        className="swiper-button-next-custom w-10 h-10 bg-white group hover:bg-[linear-gradient(223.49deg,#FBC524_-75.58%,#E939D9_2.42%,#2ABAE9_74.42%)] hover:text-white duration-500 hover:border-none border rounded-full min-[413px]:flex hidden items-center justify-center text-lg font-bold transition-all shrink-0"
                    >
                        <Icons icon={'next'} />
                    </button>

                </div>
            </div>
        </div>
    )
}

export default Explore