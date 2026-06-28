import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LOCALES, ROUTES, SITE_NAME, SITE_URL } from "@/lib/constants";
import { buildAlternates } from "@/lib/seo";

type Locale = (typeof LOCALES)[number];

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
    const { locale, id } = await params;
    const t = await getTranslations({
        locale: locale as Locale,
        namespace: "ProjectDetails",
    });
    const title = `${t("title")} #${id}`;
    const path = `${ROUTES.portfolio}/${id}`;
    const url = `${SITE_URL}/${locale}${path}`;
    return {
        title,
        alternates: {
            canonical: url,
            ...buildAlternates(path),
        },
        openGraph: {
            title,
            url,
            siteName: SITE_NAME,
            locale,
            type: "article",
        },
    };
}

export default async function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const t = await getTranslations("ProjectDetails");
    const nt = await getTranslations("Navbar");

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="breadcrumbs text-sm mb-8">
                <ul>
                    <li><Link href="/">{nt("home")}</Link></li>
                    <li><Link href="/portfolio">{nt("portfolio")}</Link></li>
                    <li>{nt("portfolio")} {resolvedParams.id}</li>
                </ul>
            </div>
            
            <div className="mb-12">
                <div className="w-full h-64 md:h-96 bg-neutral/20 rounded-box flex items-center justify-center mb-8">
                    <span className="text-neutral-content text-2xl">Project #{resolvedParams.id} Hero Image</span>
                </div>
                <div className="flex flex-col md:flex-row gap-8 justify-between items-start mb-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Project Alpha #{resolvedParams.id}</h1>
                        <div className="flex flex-wrap gap-2">
                            <span className="badge badge-outline">React</span>
                            <span className="badge badge-outline">Next.js</span>
                            <span className="badge badge-outline">Tailwind</span>
                        </div>
                    </div>
                    <div className="bg-base-200 p-6 rounded-box w-full md:w-auto">
                        <div className="mb-4">
                            <span className="opacity-70 block text-sm">{t("client")}</span>
                            <strong>Acme Corp</strong>
                        </div>
                        <div className="mb-4">
                            <span className="opacity-70 block text-sm">{t("timeline")}</span>
                            <strong>3 Months</strong>
                        </div>
                        <div>
                            <span className="opacity-70 block text-sm">{t("role")}</span>
                            <strong>Full-stack Development</strong>
                        </div>
                    </div>
                </div>
                <div className="prose prose-lg max-w-none text-base-content/80">
                    <h2>{t("about")}</h2>
                    <p>
                        This project involved completely overhauling the client's existing infrastructure to modern web standards, dramatically improving performance and user engagement.
                    </p>
                    <h2>{t("challenge")}</h2>
                    <p>
                        The previous system was difficult to maintain and completely unsuited for modern mobile devices. Our task was to rebuild the entire application from the ground up without losing any existing functionality or user data.
                    </p>
                    <h2>{t("solution")}</h2>
                    <p>
                        We used specialized modern tools to address the problems, allowing for high performance and excellent SEO. The final product was extremely well received by the users.
                    </p>
                </div>
            </div>
        </div>
    );
}
