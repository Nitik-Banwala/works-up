"use client";

import React from "react";
import Icons from "./Icons";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { STATS } from "@/utils/helper";


const Stats = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div ref={ref} className="px-4 mt-27">
      <div className="max-w-285 mx-auto Inter min-h-[233.1px] py-4 md:py-0 flex items-center justify-center w-full rounded-2xl bg-[linear-gradient(90.79deg,#994FFF_0.27%,#4AB6FE_98.57%),linear-gradient(226.79deg,#E939D9_-11.53%,#2ABAE9_92.1%)] lg:px-0 px-4">
        <div className="md:flex md:flex-wrap gap-4 grid grid-cols-2 md:flex-row items-center justify-between max-w-[901.1px] w-full min-h-[128.1px]">
          {STATS.map((stat, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center text-center">
                <p className="text-white font-semibold text-4xl sm:text-40 lg:text-5xl leading-120">
                  {inView ? (
                    <>
                      {stat.prefix}
                      <CountUp end={stat.value} duration={2.5} />
                    </>
                  ) : (
                    `${stat.prefix}0`
                  )}
                </p>

                <p className="text-white/80 font-normal text-sm sm:text-base mt-2 leading-150">
                  {stat.label}
                </p>
              </div>

              {index < STATS.length - 1 && (
                <div className="md:flex hidden">
                  <Icons icon={"strateline"} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;