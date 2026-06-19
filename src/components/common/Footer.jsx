import React from 'react'
import Icons from './Icons';
import Link from 'next/link';
import { MEDIA } from '@/utils/helper';
import { FOOTER_DATA } from '@/utils/helper';
import Demo from './Demo';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <div>
            <div className='px-4'>
                <Demo/>
            </div>
            <div className=" px-4 bg-[linear-gradient(223.31deg,#FBC524_-34.99%,#E939D9_21.89%,#2ABAE9_74.4%)] ">
                <div className='max-w-285 flex flex-col md:flex-row justify-between gap-4 mx-auto w-full pt-26.5'>
                    <div>
                        <Link href="/">
                            <Icons icon={'footerlogo'} />
                        </Link>
                        <p className='max-w-[435.1px] Inter text-sm leading-150 font-medium mt-3 text-white/70'>The is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                        <div className='flex gap-4 '>
                            {MEDIA.map((item, index) => {
                                return (
                                    <div key={index}
                                        className='rounded-full cursor-pointer flex items-center justify-center mt-3 w-8.5 h-8.5 bg-white shadow-[0px_4px_14px_0px_#00000026]'>
                                        <Link
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer">
                                            <Icons icon={item.icon} />
                                        </Link>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                    <div>
                        <div className='flex flex-row sm:w-[361.1px] w-full gap-4 sm:justify-between'>
                            {FOOTER_DATA.map((col, index) => (
                                <div key={index} className='flex flex-col '>
                                    <p className='text-white font-semibold text-xl -mb-1 leading-120'>
                                        {col.heading}
                                    </p>
                                    {col.links.map((link, i) => (
                                        <Link
                                            key={i}
                                            href={link.href}
                                            className='text-white mt-3.5 font-normal text-sm leading-100 transition-colors duration-300'
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='border-t-2 mx-auto mt-21.5 pt-3.75 pb-5.5 max-w-360 border-white/10'>
                    <p className='text-white/50 Open text-center leading-8 text-lg '> Copyright {currentYear} JesMor Enterprises, All Rights Reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
