import Image from 'next/image'
import React from 'react'
import Icons from './common/Icons'

const Mission = () => {
    return (
        <div className='px-4'>
            <div className="max-w-285 mx-auto w-full bg-[url('/assets/images/featursbg.png')] bg-cover flex flex-col justify-between bg-center bg-no-repeat min-h-[789.1px] px-4 sm:px-6 lg:px-0">

                <div className='w-full flex flex-col lg:flex-row justify-center lg:justify-between lg:pl-10 gap-8 lg:gap-0'>
                    <div className='mt-10'>
                        <div className='bg-white h-0.75 rounded-2xl mb-2 w-28.5'></div>
                        <p className='font-medium mb-6 text-40 text-white Outfit leading-100'>Our Mission</p>
                        <p className='lg:max-w-105 Inter w-full text-white/70 leading-170'>
                            Our mission is to harness the power of AI-driven automation to empower Australian businesses. We propel all sized businesses towards success by automating financial tasks, from tax payments to bank transfers, report building. Creating an ecosystem where AI acts as the autopilot for finance. Join us in building a future where businesses thrive effortlessly and reach new heights.
                        </p>
                    </div>
                    <Image
                        src={'/assets/images/mission.png'}
                        width={573}
                        height={381}
                        alt='mission'
                        className='object-cover'
                    />
                </div>

                <div className='w-full flex flex-col-reverse lg:flex-row gap-8 lg:gap-16.5'>
                    <Image
                        src={'/assets/images/solution.png'}
                        width={573}
                        height={381}
                        alt='solution'
                        className='object-cover'
                    />
                    <div className='mt-10 lg:mt-27.5'>
                        <div className='bg-white h-0.75 rounded-2xl mb-2 w-35.5'></div>
                        <p className='font-medium mb-6 text-40 text-white leading-100 Outfit '>Solution</p>
                        <p className='lg:max-w-105 Inter w-full text-white/70 leading-170'>
                            We grasp the struggles of business finance management and the risks of losing control. WorkUp's AI automation solution restores control, automating tax payments, securing profits, and managing expenses with ease
                        </p>
                    </div>
                </div>

            </div>
            <div className=' absolute right-0 -mt-19'>
                <Icons icon={'elipsone'}/>
            </div>
        </div>
    )
}

export default Mission