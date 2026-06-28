import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";
import {
    ORGANIZATION,
    SITE_NAME,
    SITE_URL,
    TWITTER_HANDLE,
} from "@/lib/constants";
import { buildAlternates } from "@/lib/seo";

const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
    themeColor: "#ffffff",
    width: "device-width",
    initialScale: 1,
};

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) {
    const locale = (await params).locale;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    setRequestLocale(locale);

    const orgJsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: ORGANIZATION.name,
        legalName: ORGANIZATION.legalName,
        url: ORGANIZATION.url,
        logo: ORGANIZATION.logo,
        email: ORGANIZATION.email,
        telephone: ORGANIZATION.telephone,
        address: {
            "@type": "PostalAddress",
            addressLocality: ORGANIZATION.address.addressLocality,
            addressCountry: ORGANIZATION.address.addressCountry,
        },
        sameAs: ORGANIZATION.sameAs,
    };

    return (
        <html lang={locale}>
            <body className={`${poppins.className} antialiased`}>
                <NextIntlClientProvider>
                    <TopBar />
                    <Navbar />
                    <main className="min-h-screen">{children}</main>
                    <Footer />
                </NextIntlClientProvider>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(orgJsonLd),
                    }}
                />
            </body>
        </html>
    );
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) return {};
    const t = await getTranslations({
        locale: locale as (typeof routing.locales)[number],
        namespace: "Metadata.Root",
    });
    const title = t("title");
    const description = t("description");

    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: title,
            template: t("titleTemplate"),
        },
        description,
        keywords: t("keywords")
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        applicationName: SITE_NAME,
        alternates: {
            canonical: `${SITE_URL}/${locale}`,
            ...buildAlternates("/"),
        },
        openGraph: {
            type: "website",
            siteName: SITE_NAME,
            title,
            description,
            url: `${SITE_URL}/${locale}`,
            locale,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            creator: TWITTER_HANDLE,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: { index: true, follow: true },
        },
        icons: { icon: "/favicon.ico" },
    };
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}
