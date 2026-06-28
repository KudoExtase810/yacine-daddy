import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
    DEFAULT_LOCALE,
    DEFAULT_OG_IMAGE,
    LOCALES,
    SITE_NAME,
    SITE_URL,
    TWITTER_HANDLE,
} from "@/lib/constants";

type Locale = (typeof LOCALES)[number];

function localizedPath(locale: string, path: string) {
    const clean = path === "/" ? "" : path;
    return `/${locale}${clean}`;
}

function absoluteUrl(locale: string, path: string) {
    return `${SITE_URL}${localizedPath(locale, path)}`;
}

export function buildAlternates(path: string) {
    const languages: Record<string, string> = {};
    for (const l of LOCALES) {
        languages[l] = absoluteUrl(l, path);
    }
    languages["x-default"] = absoluteUrl(DEFAULT_LOCALE, path);
    return { languages };
}

type BuildMetadataArgs = {
    locale: string;
    path: string;
    namespace: string;
    image?: string;
    type?: "website" | "article";
};

export async function buildPageMetadata({
    locale,
    path,
    namespace,
    image = DEFAULT_OG_IMAGE,
    type = "website",
}: BuildMetadataArgs): Promise<Metadata> {
    const t = await getTranslations({ locale: locale as Locale, namespace });
    const title = t("title");
    const description = t("description");
    const url = absoluteUrl(locale, path);
    const ogImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

    return {
        title,
        description,
        alternates: {
            canonical: url,
            ...buildAlternates(path),
        },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            locale,
            type,
            images: [{ url: ogImage }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [ogImage],
            creator: TWITTER_HANDLE,
        },
    };
}

export function ogLocale(locale: Locale) {
    return locale === "fr" ? "fr_FR" : "en_US";
}
