import { useTranslations } from "next-intl";

export const MapSection = () => {
    const t = useTranslations("HomePage.Map");

    return (
        <section className="w-full bg-base-200">
            <div className="w-full h-64 sm:h-80 md:h-96">
                <iframe
                    src={t("embedUrl")}
                    title={t("title")}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />
            </div>
        </section>
    );
};

export default MapSection;
