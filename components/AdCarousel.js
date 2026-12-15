"use client";

import Image from "next/image";
import { useState } from "react";

const SLIDES = [
  {
    title: "Petualangan Edukatif bersama Malang Mbois City Tour!",
    subtitle: "Petualangan Edukatif bersama Malang Mbois City Tour!",
  },
  {
    title: "Jelajahi Sejarah dan Budaya Kota Malang",
    subtitle:
      "Museum Brawijaya, Kayutangan, hingga Kebun Binatang menanti untuk dijelajahi.",
  },
  {
    title: "Liburan Seru, Belajar Lebih Dekat",
    subtitle:
      "Malang Mbois City Tour menjadi pilihan untuk keluarga, sekolah, dan komunitas.",
  },
];

export default function AdCarousel() {
  const [index, setIndex] = useState(0);

  return (
    <section aria-label="Promosi" className="container-page mt-16 lg:mt-24">
      <div className="relative h-[340px] overflow-hidden rounded-[20px] bg-mint sm:h-[380px] lg:h-[404px]">
        {SLIDES.map((slide, slideIndex) => (
          <div
            key={slide.title}
            aria-hidden={slideIndex !== index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <div className="relative z-10 flex h-full flex-col justify-center px-8 sm:px-14 lg:px-24">
              <h2 className="max-w-[320px] text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:max-w-[430px] sm:text-[38px] lg:max-w-[400px] lg:text-[44px]">
                {slide.title}
              </h2>
              <p className="mt-4 max-w-[300px] text-base leading-snug text-white sm:max-w-[360px] lg:mt-6 lg:max-w-[400px] lg:text-xl">
                {slide.subtitle}
              </p>
            </div>

            <Image
              src="/images/ad-malang.png"
              alt=""
              width={600}
              height={345}
              className="absolute bottom-0 right-4 hidden h-[340px] w-auto lg:block xl:right-12 xl:h-[370px]"
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-center gap-1">
        {SLIDES.map((slide, slideIndex) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setIndex(slideIndex)}
            aria-label={`Tampilkan promosi ${slideIndex + 1}`}
            aria-current={slideIndex === index}
            className="grid h-6 w-6 place-items-center rounded-full"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                slideIndex === index ? "bg-brand" : "bg-[#D9D9D9]"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
