import React from 'react'
import Icons from './common/Icons'
import { SOLUTIONS } from '@/utils/helper'
import Counter from './common/Counter'

const Waitlist = () => {
    return (
        <div className='px-4'>
            <div className='max-w-[761.1px] px-4 sm:px-0 mx-auto w-full flex flex-col items-center min-h-[198.1px] pt-7.25 bg-[linear-gradient(90.79deg,#2ABAE9_0.27%,#1B77CC_98.57%)] mt-22.25 rounded-2xl'>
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
            <div className='max-w-285 mx-auto flex mt-34.25 flex-col items-center'>
                <Icons icon={'line'} />
                <h2 className='text-40 mt-2.5 text-black/80 text-center Outfit font-medium leading-100 '>Problem We are solving</h2>
                <div className='flex flex-row flex-wrap gap-5 justify-center mt-19'>
                    {SOLUTIONS.map((item, index) => {
                        return (
                            <div key={index}
                                className='w-[364.1px] min-h-[245.1px] border px-7.5 hover:border-white duration-500 hover:shadow-[0px_6px_13px_0px_#0000001A] pt-12 border-black/10 bg-white rounded-xl'>
                                <Icons icon={item.icon} />
                                <p className='mt-4 text-black text-xl font-medium leading-160 Outfit'>{item.heading}</p>
                                <p className='mt-3.25 leading-160 text-base font-normal text-black/70 Inter'>{item.para}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div className=' absolute left-0'>
                <Icons icon={'elipstwo'}/>
            </div>
            <Counter/>
        </div>
    )
}

export default Waitlist
