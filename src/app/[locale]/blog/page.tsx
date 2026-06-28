import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getAllBlogPosts, type Locale } from "@/lib/blog";
import { ROUTES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    return buildPageMetadata({
        locale,
        path: ROUTES.blog,
        namespace: "Metadata.Blog",
    });
}

export default async function BlogPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations("BlogPage");
    const posts = getAllBlogPosts(locale as Locale);

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
                <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
            </div>

            {posts.length === 0 ? (
                <p className="text-center opacity-70">{t("empty")}</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map(post => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            className="card bg-base-100 shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow"
                        >
                            <figure className="relative">
                                <div className="h-56 w-full bg-neutral/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                                    {post.frontmatter.cover ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={post.frontmatter.cover}
                                            alt={post.frontmatter.title}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-neutral-content">{post.frontmatter.title}</span>
                                    )}
                                </div>
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">{post.frontmatter.title}</h2>
                                {post.frontmatter.date && (
                                    <p className="text-sm opacity-60">
                                        {new Date(post.frontmatter.date).toLocaleDateString(locale)}
                                    </p>
                                )}
                                {post.frontmatter.description && (
                                    <p className="opacity-80">{post.frontmatter.description}</p>
                                )}
                                <div className="card-actions justify-end mt-2">
                                    <span className="btn btn-primary btn-sm">{t("readMore")}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
