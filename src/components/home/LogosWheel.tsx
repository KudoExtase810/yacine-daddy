import { useTranslations } from "next-intl";

type Logo = { alt: string; src: string };

export const LogosWheel = () => {
    const t = useTranslations("HomePage.LogosWheel");
    const logos = t.raw("logos") as Logo[];
    const loop = [...logos, ...logos];

    return (
        <section className="py-12 bg-base-100 overflow-hidden">
            <div className="container mx-auto px-4">
                <h2 className="text-center text-lg md:text-2xl font-semibold opacity-70 mb-8">
                    {t("title")}
                </h2>
                <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                    <div className="flex w-max gap-12 animate-[scroll_30s_linear_infinite]">
                        {loop.map((logo, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-center h-20 w-40 shrink-0"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }
            `}</style>
        </section>
    );
};

export default LogosWheel;
