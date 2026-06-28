import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
    getAllBlogPosts,
    getBlogPost,
    getBlogSlugs,
    type Locale,
} from "@/lib/blog";
import {
    DEFAULT_OG_IMAGE,
    LOCALES,
    SITE_NAME,
    SITE_URL,
    TWITTER_HANDLE,
} from "@/lib/constants";
import { buildAlternates } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
    return LOCALES.flatMap((locale) =>
        getBlogSlugs(locale).map((slug) => ({ locale, slug })),
    );
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
    const { locale, slug } = await params;
    const post = getBlogPost(locale as Locale, slug);
    if (!post) return {};
    const path = `/blog/${slug}`;
    const url = `${SITE_URL}/${locale}${path}`;
    const cover = post.frontmatter.cover ?? DEFAULT_OG_IMAGE;
    const image = cover.startsWith("http") ? cover : `${SITE_URL}${cover}`;
    const title = post.frontmatter.title;
    const description = post.frontmatter.description;
    return {
        title,
        description,
        alternates: {
            canonical: url,
            ...buildAlternates(path),
        },
        openGraph: {
            type: "article",
            title,
            description,
            url,
            siteName: SITE_NAME,
            locale,
            images: [{ url: image }],
            publishedTime: post.frontmatter.date,
            authors: post.frontmatter.author
                ? [post.frontmatter.author]
                : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
            creator: TWITTER_HANDLE,
        },
    };
}

export default async function BlogArticlePage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const { locale, slug } = await params;
    const post = getBlogPost(locale as Locale, slug);
    if (!post) notFound();

    const nt = await getTranslations("Navbar");
    const t = await getTranslations("BlogPage");
    const allPosts = getAllBlogPosts(locale as Locale);
    const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <div className="breadcrumbs text-sm mb-8">
                <ul>
                    <li>
                        <Link href="/">{nt("home")}</Link>
                    </li>
                    <li>
                        <Link href="/blog">{nt("blog")}</Link>
                    </li>
                    <li>{post.frontmatter.title}</li>
                </ul>
            </div>

            <article>
                <header className="mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        {post.frontmatter.title}
                    </h1>
                    <div className="flex flex-wrap gap-3 items-center text-sm opacity-70">
                        {post.frontmatter.author && (
                            <span>{post.frontmatter.author}</span>
                        )}
                        {post.frontmatter.author && post.frontmatter.date && (
                            <span>•</span>
                        )}
                        {post.frontmatter.date && (
                            <span>
                                {new Date(
                                    post.frontmatter.date,
                                ).toLocaleDateString(locale)}
                            </span>
                        )}
                    </div>
                </header>

                {post.frontmatter.cover && (
                    <figure className="mb-10 rounded-box overflow-hidden bg-neutral/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={post.frontmatter.cover}
                            alt={post.frontmatter.title}
                            className="w-full h-auto object-cover"
                        />
                    </figure>
                )}

                <div className="prose prose-lg max-w-none text-base-content/90">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {post.content}
                    </ReactMarkdown>
                </div>
            </article>

            {/* {related.length > 0 && (
                <section className="mt-20">
                    <h2 className="text-2xl font-bold mb-6">{t("relatedArticles")}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {related.map(p => (
                            <Link
                                key={p.slug}
                                href={`/blog/${p.slug}`}
                                className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow"
                            >
                                <div className="card-body">
                                    <h3 className="card-title text-lg">{p.frontmatter.title}</h3>
                                    {p.frontmatter.description && (
                                        <p className="text-sm opacity-70 line-clamp-3">
                                            {p.frontmatter.description}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )} */}
        </div>
    );
}
