import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL, STATIC_ROUTES } from "@/lib/constants";
import { getBlogSlugs, getBlogPost, type Locale } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();
    const entries: MetadataRoute.Sitemap = [];

    for (const route of STATIC_ROUTES) {
        const languages: Record<string, string> = {};
        for (const l of LOCALES) {
            const clean = route === "/" ? "" : route;
            languages[l] = `${SITE_URL}/${l}${clean}`;
        }
        for (const locale of LOCALES) {
            const clean = route === "/" ? "" : route;
            entries.push({
                url: `${SITE_URL}/${locale}${clean}`,
                lastModified: now,
                changeFrequency: route === "/" ? "weekly" : "monthly",
                priority: route === "/" ? 1.0 : 0.7,
                alternates: { languages },
            });
        }
    }

    for (const locale of LOCALES) {
        for (const slug of getBlogSlugs(locale as Locale)) {
            const post = getBlogPost(locale as Locale, slug);
            entries.push({
                url: `${SITE_URL}/${locale}/blog/${slug}`,
                lastModified: post?.frontmatter.date
                    ? new Date(post.frontmatter.date)
                    : now,
                changeFrequency: "monthly",
                priority: 0.6,
            });
        }
    }

    return entries;
}
