import Image from 'next/image'
import React from 'react'
import Icons from './common/Icons'
import { CARDS_DATA } from '@/utils/helper'

const Cards = () => {
    return (
        <div className='px-4'>
            <div className='flex gap-y-12.25 flex-col mt-32.5'>
                {CARDS_DATA.map((card) => {
                    if (card.layout === 'text-left') {
                        return (
                            <div
                                key={card.id}
                                className={`max-w-[1061.1px] sm:px-0 px-4 group mx-auto bg-white/12 border border-black/10 duration-500 ${card.hoverShadow} justify-between items-center w-full min-h-[292.1px] rounded-xl flex flex-row`}
                            >
                                <div className={`${card.hoverBg} duration-500 min-h-[292.1px] ${card.accentWidth} ${card.accentRounded}`}>
                                </div>
                                <div className='flex md:flex-row flex-col md:pt-0 pt-4 text-center md:text-start items-center w-full justify-between'>
                                    <div className='md:ml-7'>
                                        <p className='Outfit text-ultra text-2xl font-semibold leading-100 '>{card.heading}</p>
                                        <p className='Inter mt-3 max-w-[473.1px] text-base leading-154 '>{card.para}</p>
                                    </div>
                                    <div className='flex flex-row '>
                                        <Image
                                            src={card.image}
                                            width={292}
                                            height={240}
                                            alt='dashboard'
                                            className={card.imageClass}
                                        />
                                        <div className={`${card.dotsClass} md:mr-[-12.1px] mr-0 `}>
                                            <Icons icon={'dots'} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    }
                    return (
                        <div
                            key={card.id}
                            className={`max-w-[1061.1px] sm:px-0 px-4 md:pb-0 pb-4 group mx-auto bg-white/12 border border-black/10 duration-500 ${card.hoverShadow} justify-between items-center w-full min-h-[292.1px] rounded-xl flex flex-row`}
                        >
                            <div className='flex md:flex-row flex-col md:pt-0 pt-4 text-center md:text-start items-center w-full justify-between'>
                                <Image
                                    src={card.image}
                                    width={292}
                                    height={240}
                                    alt='dashboard'
                                    className={card.imageClass}
                                />
                                <div className='md:mr-12.25'>
                                    <p className='Outfit text-ultra text-2xl font-semibold leading-100 '>{card.heading}</p>
                                    <p className='Inter mt-3 max-w-[473.1px] text-base leading-154 '>{card.para}</p>
                                </div>
                            </div>

                        </div>
                    )
                })}
            </div>
            <div className=' absolute right-0 -mt-120'>
                <Icons icon={'elipsthree'} />
            </div>
            <div className='max-w-[761.1px] px-4 sm:px-0 mx-auto w-full flex flex-col items-center min-h-[198.1px] pt-7.25 bg-[linear-gradient(90.79deg,#2ABAE9_0.27%,#1B77CC_98.57%)] mt-25.25 rounded-2xl'>
                <h2 className='text-40 text-white text-center font-medium leading-100 Outfit '>Join our waitlist</h2>
                <div className="p-px rounded-[100px] mt-7.75 max-w-[464.1px] w-full bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%)]">
                    <div className="rounded-[100px] shadow-[0px_4px_4px_0px_#00000040] bg-white max-w-[464.1px] flex flex-row w-full pr-2 py-2">
                        <input
                            type="text"
                            placeholder='Enter email to join waitlist'
                            className="rounded-[100px] pl-5.5 w-full bg-white outline-none text-sm"
                        />
                        <div className='w-17.5 h-9 flex items-center Inter justify-center rounded-4xl cursor-pointer bg-[linear-gradient(90.79deg,#2ABAE9_0.27%,#1B77CC_98.57%)] shrink-0'>
                            <Icons icon={'arrow'} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cards