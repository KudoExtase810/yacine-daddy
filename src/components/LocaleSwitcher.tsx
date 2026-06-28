"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { type Locale, useLocale } from "next-intl";
import { useTransition } from "react";

import { LOCALES } from "@/lib/constants";

const LocaleSwitcher = () => {
    const currLocale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const [isPending, startTransition] = useTransition();

    const switchLocale = (newLocale: Locale) => {
        startTransition(() => {
            router.replace(
                // @ts-expect-error -- params/pathname types align at runtime
                { pathname, params },
                { locale: newLocale },
            );
        });
    };

    const getLocaleName = (locale: Locale) => {
        if (locale === "fr") return "Français";
        if (locale === "en") return "English";
        return locale;
    };

    return (
        <div className="dropdown dropdown-end">
            <div
                tabIndex={0}
                role="button"
                aria-label="Language"
                className={`btn btn-ghost btn-sm gap-2 ${
                    isPending ? "btn-disabled" : ""
                }`}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    suppressHydrationWarning
                    className="w-5 h-3.5 object-cover rounded-[2px]"
                    src={`/flags/${currLocale}.svg`}
                    alt={currLocale}
                />
                <span className="hidden sm:inline text-sm font-medium uppercase">
                    {currLocale}
                </span>
            </div>
            <ul
                tabIndex={0}
                className="dropdown-content menu menu-sm bg-base-100 text-base-content rounded-box z-50 mt-2 w-40 p-2 shadow"
            >
                {LOCALES.map((locale) => (
                    <li key={locale}>
                        <button
                            type="button"
                            onClick={() => switchLocale(locale)}
                            className={
                                locale === currLocale ? "active" : ""
                            }
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                suppressHydrationWarning
                                className="w-5 h-3.5 object-cover rounded-[2px]"
                                src={`/flags/${locale}.svg`}
                                alt={locale}
                            />
                            <span className="text-sm">
                                {getLocaleName(locale)}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LocaleSwitcher;
