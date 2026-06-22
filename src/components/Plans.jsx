"use client";
import { useState } from "react";
import { TIERS } from "@/utils/helper";
import Icons from "./common/Icons";


export default function Plans() {
    const [hovered, setHovered] = useState(null);
    return (
        <div className="flex flex-col sm:mt-15 mt-10 md:mt-26.75 items-center">
            <div className=" absolute right-0">
                <Icons icon={'elipsfive'}/>
            </div>
            <Icons icon={'line'} />
            <h2 className='font-medium text-40 leading-120 mt-2.5 text-dark text-center'>
                How it’s working
            </h2>
<div className=" absolute left-0 mt-70">
                <Icons icon={'elipssix'}/>
            </div>
            <div className="mx-auto grid w-full max-w-286 grid-cols-1 gap-6 px-4 pt-14.25 pb-13 sm:grid-cols-2 lg:grid-cols-3">
                {TIERS.map((tier, index) => {
                    const active = hovered === index;

                    return (
                        <div
                            key={tier.name}
                            onMouseEnter={() => setHovered(index)}
                            onMouseLeave={() => setHovered(null)}
                            className={`flex flex-col rounded-3xl border border-black/10 px-10.5 pt-7.5 pb-4.5 items-center transition-all group hover:border-white ease-out duration-500 hover:bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%),linear-gradient(224.77deg,#E939D9_2.18%,#2ABAE9_111.89%)]`}
                        >

                            <div className="text-center">
                                <h3
                                    className={`text-xl group-hover:text-white text-dark Outfit leading-100 font-medium transition-colors duration-500 `}
                                >
                                    {tier.name}
                                </h3>
                                <p
                                    className={`mt-1 text-base group-hover:text-white/70 Inter font-normal leading-100 text-black/70 transition-colors duration-500 `}
                                >
                                    {tier.subtitle}
                                </p>
                            </div>
                            <div className="mt-6.75 text-center">
                                <div className="flex items-end justify-center gap-1">
                                    {tier.priceSuffix && (
                                        <span
                                            className={`mb-2 group-hover:text-white text-2xl Inter font-bold bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%)] bg-clip-text text-transparent `}
                                        >
                                            {tier.priceSuffix}
                                        </span>
                                    )}
                                    <span
                                        className={`text-5xl font-semibold group-hover:text-white leading-100 Open bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%)] bg-clip-text text-transparent `}
                                    >
                                        {tier.price}
                                    </span>
                                </div>
                                <p
                                    className={`mt-3.25 text-base group-hover:text-white transition-colors leading-100 font-normal text-black/50 duration-500 `}
                                >
                                    {tier.period}
                                </p>
                            </div>

                            <ul className=" mt-4 flex flex-1 flex-col gap-4.25">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3">
                                        <div className="group-hover:hidden">
                                            <Icons icon={'tick'} />
                                        </div>
                                        <div className="hidden group-hover:flex">
                                            <Icons icon={'tick2'} />
                                        </div>
                                        <span
                                            className={`text-base font-normal group-hover:text-white leading-100 Inter text-black/70 transition-colors duration-500 `}
                                        >
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                type="button"
                                className={`mt-8 w-full cursor-pointer hover:bg-light-black hover:text-white rounded-full py-3 text-base font-semibold group-hover:text-black group-hover:bg-white group-hover:bg-none text-white bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%)] transition-all duration-500 `}
                            >
                                {tier.cta}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}