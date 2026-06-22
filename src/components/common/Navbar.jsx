"use client"
import React, { useState, useEffect } from 'react'
import Icons from './Icons'
import { NAV_LINKS } from '@/utils/helper'
import Link from 'next/link'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    return (
        <>
            <div className='bg-transparent Inter backdrop-blur-3xl fixed w-full z-50 px-4'>
                <div className='max-w-285 flex flex-row items-center justify-between py-5.75 mx-auto w-full '>
                    <Link href="/" onClick={() => setMenuOpen(false)}>
                        <Icons icon={'logo'} />
                    </Link>
                    <div className='hidden lg:flex items-center flex-row gap-8.25'>
                        {NAV_LINKS.map((item, index) => (
                            <div key={index}>
                                <Link href='/' className='text-black/70 hover:underline duration-500 font-normal text-base'>
                                    {item}
                                </Link>
                            </div>
                        ))}
                        <button className='py-3 bg-white/70 rounded-[100px] cursor-pointer hover:text-white/70 hover:bg-light text-light duration-500 px-6'>
                            Log In
                        </button>
                    </div>

                    <button
                        className='lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 shrink-0'
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-6 h-0.5 bg-black/70 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`block w-6 h-0.5 bg-black/70 transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                        <span className={`block w-6 h-0.5 bg-black/70 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>

                </div>
            </div>

            <div
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setMenuOpen(false)}
            />

            <div
                className={`fixed top-0 right-0 z-50 h-full w-72 bg-white shadow-2xl flex flex-col pt-24 px-8 gap-6 transition-transform duration-300 ease-in-out lg:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <button
                    className='absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full border border-gray-200'
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                >
                    <span className='block w-4 h-0.5 bg-black/70 rotate-45 absolute' />
                    <span className='block w-4 h-0.5 bg-black/70 -rotate-45 absolute' />
                </button>

                <nav className='flex flex-col gap-6'>
                    {NAV_LINKS.map((item, index) => (
                        <Link
                            key={index}
                            href='/'
                            onClick={() => setMenuOpen(false)}
                            className='text-black/70 font-normal text-base hover:text-light transition-colors duration-300'
                        >
                            {item}
                        </Link>
                    ))}
                </nav>

                <div className='mt-auto mb-10'>
                    <button className='w-full py-3 bg-white/70 border border-light rounded-[100px] cursor-pointer hover:text-white/70 hover:bg-light text-light duration-500 px-6'>
                        Log In
                    </button>
                </div>
            </div>
        </>
    )
}

export default Navbar