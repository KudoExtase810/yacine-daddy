import { useTranslations } from "next-intl";

export const BannerSection = () => {
    const t = useTranslations("HomePage.Banner");

    return (
        <section className="py-12 md:py-16 bg-base-100">
            <div className="container mx-auto px-4">
                <div className="rounded-box overflow-hidden shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={t("image")}
                        alt={t("alt")}
                        className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default BannerSection;
