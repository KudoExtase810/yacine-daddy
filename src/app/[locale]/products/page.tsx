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
        path: ROUTES.products,
        namespace: "Metadata.Products",
    });
}

type Product = {
    id: string;
    title: string;
    description: string;
    image: string;
};

export default async function ProductsPage() {
    const t = await getTranslations("ProductsPage");
    const products = t.raw("items") as Product[];

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
                <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map(product => (
                    <div key={product.id} className="card bg-base-100 shadow-xl overflow-hidden">
                        <figure>
                            <div
                                className="h-48 w-full bg-cover bg-center"
                                style={{ backgroundImage: `url(${product.image})` }}
                            />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{product.title}</h2>
                            <p className="opacity-80">{product.description}</p>
                            <div className="card-actions justify-end mt-4">
                                <Link
                                    href={`/contact?subject=${encodeURIComponent(product.title)}`}
                                    className="btn btn-primary btn-sm"
                                >
                                    {t("requestDatasheet")}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
