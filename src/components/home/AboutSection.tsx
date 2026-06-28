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

type Photo = { alt: string; src: string };

export const AboutSection = () => {
    const t = useTranslations("HomePage.About");
    const photos = t.raw("photos") as Photo[];
    const paragraphs = t.raw("paragraphs") as string[];

    const autoPlayPlugin = useRef(
        Autoplay({ delay: 3000, stopOnInteraction: false }),
    );
    const fadePlugin = useRef(Fade({}));

    return (
        <section className="py-16 md:py-24 bg-base-100">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            {t("title")}
                        </h2>
                        <div className="space-y-4 opacity-80 leading-relaxed">
                            {paragraphs.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </div>
                        <Link
                            href="/contact"
                            className="btn btn-primary mt-8"
                        >
                            {t("cta")}
                        </Link>
                    </div>
                    <div className="rounded-box overflow-hidden shadow-xl aspect-[4/3] md:aspect-square">
                        <Carousel
                            opts={{ loop: true }}
                            className="w-full h-full"
                            plugins={[autoPlayPlugin.current, fadePlugin.current]}
                        >
                            <CarouselContent className="ml-0 h-full">
                                {photos.map((photo, i) => (
                                    <CarouselItem
                                        key={i}
                                        className="pl-0 h-full"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={photo.src}
                                            alt={photo.alt}
                                            className="w-full h-full object-cover aspect-[4/3] md:aspect-square"
                                        />
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </Carousel>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
