import Link from "next/link";
import { useTranslations } from "next-intl";

type Photo = { alt: string; src: string };

export const EnrollSection = () => {
    const t = useTranslations("HomePage.Enroll");
    const photos = t.raw("photos") as Photo[];

    return (
        <section className="py-20 bg-primary text-primary-content">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-5xl font-black mb-6">{t("title")}</h2>
                <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
                    {t("description")}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {photos.map((photo, i) => (
                        <div
                            key={i}
                            className="rounded-box overflow-hidden bg-base-100/20 shadow-lg aspect-[4/3]"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>

                <Link href="/contact" className="btn btn-lg btn-neutral">
                    {t("btn")}
                </Link>
            </div>
        </section>
    );
};

export default EnrollSection;
