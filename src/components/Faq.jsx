"use client";
import { useEffect, useRef, useState } from "react";
import { FAQA } from "@/utils/helper";
import Icons from "./common/Icons";
import Image from "next/image";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const [lineTop, setLineTop] = useState(0);

  const containerRef = useRef(null);
  const headerRefs = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    const header = headerRefs.current[openIndex];
    if (!container || !header) return;

    const update = () => {
      const containerRect = container.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      setLineTop(headerRect.top - containerRect.top + headerRect.height / 2);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [openIndex]);

  return (
    <section className="mx-auto w-full flex items-center flex-col max-w-6xl px-4 pb-5 pt-16">
      <div className=" absolute right-0">
<Icons icon={'elipsseven'}/>
      </div>
      <Icons icon={'line'} />
      <h2 className='font-medium text-40 leading-120 mb-17 mt-2.5 text-dark text-center'>
        Frequently Awesome Questions
      </h2>
      <div ref={containerRef} className="relative items-center flex flex-col md:grid gap-12 md:grid-cols-2">
        <div className=" translate-y-[-7%]">
          <Image src={'/assets/images/Faq.png'}
          width={505}
          height={519}
          alt="faq"/>
        </div>
        <div>
          {FAQA.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-gray-200 py-5 first:pt-0"
              >
                <button
                  ref={(el) => {
                    headerRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <span
                    className={`text-base font-medium leading-100 Outfit transition-colors ${isOpen ? "text-light" : "text-black/70"
                      }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center Inter justify-center text-lg font-semibold transition-colors ${isOpen ?  "text-light" : "text-black/70"
                      }`}
                  >
                    {isOpen ? "\u2212" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-6.25 text-base font-normal leading-170 Inter text-black/70">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}