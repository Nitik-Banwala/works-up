import React from 'react'
import Icons from './common/Icons'
import Image from 'next/image'
import { WORKING_DATA } from '@/utils/helper'

const Working = () => {
    return (
        <div className='bg-lime md:mt-30 mt-10 px-4 '>
            <div className=' absolute left-0'>
<Icons icon={'elipsfour'}/>
            </div>
            <div className=' mx-auto max-w-285 w-full py-13 flex flex-col items-center'>
                <Icons icon={'line'} />
                <h2 className='font-medium text-40 leading-120 mt-2.5 text-dark text-center'>
                    How it’s working
                </h2>
                <div className='flex min-[980px]:flex-row items-center flex-col gap-4 lg:justify-between w-full '>
                    <div>
                        <Image
                            src={'/assets/images/working2.png'}
                            width={653}
                            height={529}
                            alt='working' className='lg:translate-x-[-15%] -ml-20 lg:ml-0 md:mt-0 mt-8  w-full md:max-w-[653.1px] md:h-[529.1px]' />
                    </div>
                    <div className='flex flex-row items-center'>
                        <div>
                            <Icons icon={'angels'} />
                        </div>
                        <div className='flex flex-col gap-5'>
                            {WORKING_DATA.map((item, index) => {
                                return (
                                    <div key={index}
                                        className='py-4 px-5.5 rounded-xl border-b-2 border-black/10 hover:outline hover:outline-black/10 flex flex-row gap-5 border-black/10`                                                                                                                                           shadow-[0px_10px_22px_0px_#0000000D]'>
                                        <Icons icon={item.Icons} />
                                        <div>
                                            <p className='text-dark Outfit font-medium text-xl leading-150'>{item.heading}</p>
                                            <p className='mt-1 max-w-[386.1px] Inter text-base font-normal leading-160 text-black/70'>{item.para}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Working
