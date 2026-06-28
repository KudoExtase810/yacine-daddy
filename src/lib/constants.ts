export const LOCALES = ["fr", "en"] as const;
export const DEFAULT_LOCALE = "fr";

export const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://simaf.dz";
export const SITE_NAME = "SIMAF";
export const TWITTER_HANDLE = "@simaf";
export const DEFAULT_OG_IMAGE = "/1.jpg";

export const ROUTES = {
    home: "/",
    products: "/products",
    services: "/services",
    portfolio: "/portfolio",
    blog: "/blog",
    contact: "/contact",
} as const;

export const STATIC_ROUTES = Object.values(ROUTES);

export const ORGANIZATION = {
    name: SITE_NAME,
    legalName: "SIMAF",
    url: SITE_URL,
    logo: `${SITE_URL}/1.jpg`,
    email: "info@simaf.dz.com",
    telephone: "+213550093990/+213560093460",
    address: {
        addressLocality: "Algiers",
        addressCountry: "DZ",
    },
    sameAs: ["https://facebook.com", "https://instagram.com"],
} as const;
