import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { LOCALES } from "@/lib/constants";

export type Locale = (typeof LOCALES)[number];

export type BlogFrontmatter = {
    title: string;
    description?: string;
    date?: string;
    cover?: string;
    author?: string;
};

export type BlogPost = {
    slug: string;
    locale: Locale;
    frontmatter: BlogFrontmatter;
    content: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function localeDir(locale: Locale) {
    return path.join(BLOG_DIR, locale);
}

export function getBlogSlugs(locale: Locale): string[] {
    const dir = localeDir(locale);
    if (!fs.existsSync(dir)) return [];
    return fs
        .readdirSync(dir)
        .filter(file => file.endsWith(".md"))
        .map(file => file.replace(/\.md$/, ""));
}

export function getBlogPost(locale: Locale, slug: string): BlogPost | null {
    const filePath = path.join(localeDir(locale), `${slug}.md`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    return {
        slug,
        locale,
        frontmatter: {
            title: (data.title as string) ?? slug,
            description: data.description as string | undefined,
            date: data.date ? new Date(data.date).toISOString() : undefined,
            cover: data.cover as string | undefined,
            author: data.author as string | undefined,
        },
        content,
    };
}

export function getAllBlogPosts(locale: Locale): BlogPost[] {
    return getBlogSlugs(locale)
        .map(slug => getBlogPost(locale, slug))
        .filter((p): p is BlogPost => p !== null)
        .sort((a, b) => {
            const da = a.frontmatter.date ?? "";
            const db = b.frontmatter.date ?? "";
            return db.localeCompare(da);
        });
}
