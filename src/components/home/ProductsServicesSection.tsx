import Link from "next/link";
import { useTranslations } from "next-intl";

type ServiceItem = {
    title: string;
    description: string;
    image: string;
    articleSlug: string;
};

export const ProductsServicesSection = () => {
    const t = useTranslations("HomePage.FeaturedServices");
    const st = useTranslations("ServicesPage");
    const services = (st.raw("items") as ServiceItem[]).slice(0, 4);

    return (
        <section className="py-16 bg-base-100">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{t("title")}</h2>
                    <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, i) => (
                        <Link
                            key={i}
                            href="/services"
                            className="card bg-base-200 hover:bg-base-300 transition-colors shadow-md overflow-hidden group"
                        >
                            <figure>
                                <div
                                    className="h-48 w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${service.image})` }}
                                />
                            </figure>
                            <div className="card-body">
                                <h3 className="card-title">{service.title}</h3>
                                <p className="opacity-80">{service.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link href="/services" className="btn btn-primary">
                        {t("viewAll")}
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProductsServicesSection;
