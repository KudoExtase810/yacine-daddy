"use client";

import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";

export const NewsletterSection = () => {
    const t = useTranslations("HomePage.Newsletter");

    return (
        <section className="py-16 md:py-20 bg-base-200 text-base-content border-b border-base-300">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    {t("title")}
                </h2>
                <p className="opacity-70 max-w-xl mx-auto mb-8">
                    {t("description")}
                </p>
                <form
                    className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <label className="input input-bordered flex items-center gap-2 w-full bg-base-100">
                        <Mail className="w-4 h-4 opacity-70" />
                        <input
                            type="email"
                            placeholder={t("placeholder")}
                            className="grow"
                            required
                        />
                    </label>
                    <button type="submit" className="btn btn-primary sm:px-8">
                        {t("button")}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default NewsletterSection;
