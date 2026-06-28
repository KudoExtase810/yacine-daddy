import React from "react";
import type { Metadata } from "next";
import { ROUTES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import LogosWheel from "@/components/home/LogosWheel";
import AboutSection from "@/components/home/AboutSection";
import QuoteSection from "@/components/home/QuoteSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ProductsServicesSection from "@/components/home/ProductsServicesSection";
import TeamSection from "@/components/home/TeamSection";
import BannerSection from "@/components/home/BannerSection";
import EnrollSection from "@/components/home/EnrollSection";
import MapSection from "@/components/home/MapSection";
import NewsletterSection from "@/components/home/NewsletterSection";

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <LogosWheel />
            <AboutSection />
            <QuoteSection />
            <ProjectsSection />
            <ProductsServicesSection />
            <TeamSection />
            <BannerSection />
            <EnrollSection />
            <MapSection />
            <NewsletterSection />
        </div>
    );
};

export default Home;

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return buildPageMetadata({
        locale,
        path: ROUTES.home,
        namespace: "Metadata.Home",
    });
}
