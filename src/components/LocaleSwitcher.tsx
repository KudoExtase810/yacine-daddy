"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { type Locale, useLocale } from "next-intl";
import { useTransition } from "react";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { LOCALES } from "@/constants";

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
        if (locale === "en") return "العربية";
        return locale;
    };

    return (
        <Select
            onValueChange={switchLocale}
            defaultValue={currLocale}
            disabled={isPending}
        >
            <SelectTrigger className="w-auto h-8 gap-2 px-2 focus:ring-0 focus:ring-offset-0 border-none bg-transparent shadow-none hover:bg-accent/50">
                <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
                {LOCALES.map((locale) => (
                    <SelectItem key={locale} value={locale}>
                        <div className="flex items-center gap-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                suppressHydrationWarning
                                className="w-5 h-3.5 object-cover rounded-[2px]"
                                src={`/flags/${locale}.svg`}
                                alt={locale}
                            />
                            <span className="text-sm font-medium">
                                {getLocaleName(locale)}
                            </span>
                        </div>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

export default LocaleSwitcher;
