import Link from "next/link";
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
        path: ROUTES.services,
        namespace: "Metadata.Services",
    });
}

type ServiceItem = {
    title: string;
    description: string;
    image: string;
    articleSlug: string;
};

export default async function ServicesPage() {
    const t = await getTranslations("ServicesPage");
    const services = t.raw("items") as ServiceItem[];

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
                <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, i) => (
                    <Link
                        key={i}
                        href={`/blog/${service.articleSlug}`}
                        className="card bg-base-100 shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow"
                    >
                        <figure>
                            <div
                                className="h-56 w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                style={{ backgroundImage: `url(${service.image})` }}
                            />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{service.title}</h2>
                            <p className="opacity-80">{service.description}</p>
                            <div className="card-actions justify-end mt-2">
                                <span className="btn btn-primary btn-sm btn-outline">
                                    {t("learnMore")}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
