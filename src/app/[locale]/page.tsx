import React from "react";
import type { Metadata } from "next";
import { ROUTES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import LogosWheel from "@/components/home/LogosWheel";
import QuoteSection from "@/components/home/QuoteSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ProductsServicesSection from "@/components/home/ProductsServicesSection";
import TeamSection from "@/components/home/TeamSection";
import EnrollSection from "@/components/home/EnrollSection";

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <LogosWheel />
            <QuoteSection />
            <ProjectsSection />
            <ProductsServicesSection />
            <TeamSection />
            <EnrollSection />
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
