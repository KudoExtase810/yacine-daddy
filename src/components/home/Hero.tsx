"use client";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import Link from "next/link";
import { useRef } from "react";
import { useTranslations } from "next-intl";

type Slide = { title: string; image: string };

export const Hero = () => {
    const t = useTranslations("HomePage.Hero");
    const slides = t.raw("slides") as Slide[];
    const autoPlayPlugin = useRef(
        Autoplay({ delay: 5000, stopOnInteraction: false }),
    );
    const fadePlugin = useRef(Fade({}));

    return (
        <Carousel
            opts={{ loop: true }}
            className="w-full"
            plugins={[autoPlayPlugin.current, fadePlugin.current]}
        >
            <CarouselContent>
                {slides.map((slide, i) => (
                    <CarouselItem key={i}>
                        <div
                            className="w-full h-dvh flex items-center relative bg-cover bg-center"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            <div className="container text-center mx-auto text-white z-3">
                                <h1 className="font-black text-2xl md:text-6xl mb-8 md:mb-12 text-balance ">
                                    {slide.title}
                                </h1>
                                <Link
                                    href="/contact"
                                    className="btn btn-primary btn-xl"
                                >
                                    {t("cta")}
                                </Link>
                            </div>
                            <div className="h-full w-full bg-black opacity-50 absolute inset-0 z-2" />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    );
};

export default Hero;
