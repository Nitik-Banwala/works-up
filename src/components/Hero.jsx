import React from 'react'
import Icons from './common/Icons'
import Image from 'next/image'

const Hero = () => {
  return (
    <div>
      <div className="bg-[url('/assets/images/herobg.png')] flex flex-col items-center bg-center bg-cover bg-no-repeat min-h-200 h-full w-full px-4 sm:px-6 lg:px-8">
        <div className='pt-31 flex items-center Outfit flex-col w-full'>

          <div className='w-[271.1px] flex items-center justify-center h-[29.1px] rounded-3xl bg-white/70'>
            <p className='bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%)] bg-clip-text text-transparent text-sm text-center'>
              Empowering Autopilot Automation
            </p>
          </div>
          <h1 className='text-54 sm:text-4xl md:text-54 mt-2 font-semibold text-black leading-120 text-center '>
            Superpower your business finance
          </h1>
          <p className='font-normal text-2xl sm:text-lg md:text-2xl leading-120 mt-2 text-center '>
            Be empowered to completely run your finances on autopilot
          </p>
          <div className="p-px rounded-[100px] mt-7.75 max-w-[464.1px] w-full bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%)]">
            <div className="rounded-[100px] bg-white max-w-[464.1px] flex flex-row w-full pr-2 py-2">
              <input
                type="text"
                placeholder='Enter email to join waitlist'
                className="rounded-[100px] Inter pl-5.5 w-full bg-white outline-none text-sm"
              />
              <div className='w-17.5 h-9 flex items-center cursor-pointer justify-center rounded-4xl bg-[linear-gradient(90.79deg,#2ABAE9_0.27%,#1B77CC_98.57%)] shrink-0'>
                <Icons icon={'arrow'} />
              </div>
            </div>
          </div>
          <Image
            src={'/assets/images/roadmap.png'}
            alt='roadmap'
            width={1100}
            height={600}
            className='mt-5 w-full max-w-[1100.1px] h-auto'
          />
        </div>
      </div>
    </div>
  )
}

export default Hero