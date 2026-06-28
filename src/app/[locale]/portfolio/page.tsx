import Link from "next/link";
import React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ROUTES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return buildPageMetadata({
        locale,
        path: ROUTES.portfolio,
        namespace: "Metadata.Portfolio",
    });
}

export default async function PortfolioPage() {
    const t = await getTranslations("PortfolioPage");
    const projects = [
        { id: "1", title: "Project Alpha", desc: "A great tech project" },
        { id: "2", title: "Project Beta", desc: "Open source community project" },
        { id: "3", title: "Project Gamma", desc: "Design overhaul for client" },
        { id: "4", title: "Project Delta", desc: "Mobile application development" },
        { id: "5", title: "Project Epsilon", desc: "E-commerce platform migration" },
        { id: "6", title: "Project Zeta", desc: "Brand identity and marketing" },
    ];

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
                <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map(proj => (
                    <div key={proj.id} className="card bg-base-100 shadow-xl overflow-hidden group">
                        <figure className="relative">
                            <div className="h-64 w-full bg-neutral/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                                <span className="text-neutral-content">Project Image</span>
                            </div>
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Link href={`/portfolio/${proj.id}`} className="btn btn-primary">{t("viewProject")}</Link>
                            </div>
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{proj.title}</h2>
                            <p>{proj.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
