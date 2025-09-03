import Image from "next/image";
import esp from "@/assets/images/esp.png";
import { TextRevealEffect } from "@/components/ui/TextRevealEffect";

export default function Hero() {
  return (
    <div className="w-full flex justify-center items-center pt-10 md:pt-20 px-5 md:px-20 lg:px-32 xl:px-48 2xl:px-64">
      <div className="flex items-center">
        <div className="flex flex-col md:items-start gap-4 p-4">
          <TextRevealEffect
            className="font-extrabold text-4xl sm:text-5xl md:text-7xl text-left font-serif"
            text="ESP LTD"
            delay={0.2}
          />
          <div className="flex flex-col gap-1 text-left sm:text-5xl text-2xl font-semibold font-serif w-auto">
            <TextRevealEffect className="" text="R$ 1499.99" delay={0.5} />
            <TextRevealEffect
              className="font-semibold text-gray-400 line-through sm:text-2xl text-xl font-serif"
              text="R$ 1699.99"
              delay={0.7}
            />
          </div>
          <div className="mt-4">
            <TextRevealEffect
              className="bg-transparent font-semibold text-left text-sm md:text-base w-full max-w-md"
              text="The ESP LTD James Hetfield Snakebyte Electric Guitar is Metallica frontman James Hetfield's weapon of choice. This modified EX shape guitar features a mahogany body and 3-piece mahogany neck for huge tones suited for the heaviest of metal."
              delay={0.1}
            />
          </div>
        </div>
        <div className="flex justify-end items-center p-4 pl-[20vw]">
          <Image
            src={esp}
            alt="ESP Guitar"
            className="max-w-[250px] h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}