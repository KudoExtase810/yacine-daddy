import { Quote } from "lucide-react";
import { useTranslations } from "next-intl";

export const QuoteSection = () => {
    const t = useTranslations("HomePage.Quote");
    return (
        <section className="py-20 bg-base-200">
            <div className="container mx-auto px-4 max-w-3xl text-center">
                <Quote fill="#000" className="size-12 mx-auto mb-6" />
                <p className="text-2xl md:text-3xl italic font-light mb-4 leading-relaxed">
                    "{t("text")}"
                </p>
                <p className="text-base font-semibold opacity-70">
                    — {t("author")}
                </p>
            </div>
        </section>
    );
};

export default QuoteSection;
