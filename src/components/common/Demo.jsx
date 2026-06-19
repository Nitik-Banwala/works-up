import React from 'react'
import Icons from './Icons'

const Demo = () => {
    return (
        <div>
            <div className="max-w-[973.1px] flex items-center flex-col rounded-2xl mt-5 pt-10 px-4 w-full translate-y-[25%] mx-auto min-h-[225.1px] bg-[url('/assets/images/demobg.png')] bg-cover bg-center bg-no-repeat ">
                <h2 className='text-40 text-white text-center font-medium leading-100 Outfit '>Join Free Demo</h2>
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

export default Demo
