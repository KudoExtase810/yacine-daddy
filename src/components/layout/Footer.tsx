import Link from "next/link";
import { useTranslations } from "next-intl";
import { Facebook, Instagram, Globe } from "lucide-react";
import type { ComponentType } from "react";

type Social = { label: string; url: string; icon: string };

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
    facebook: Facebook,
    instagram: Instagram,
};

export const Footer = () => {
    const t = useTranslations("Navbar");
    const ft = useTranslations("Footer");
    const socials = ft.raw("socials") as Social[];

    return (
        <footer className="footer footer-center bg-neutral text-neutral-content p-10">
            <nav className="grid grid-flow-col gap-4">
                <Link href="/" className="link link-hover">
                    {t("home")}
                </Link>
                <Link href="/products" className="link link-hover">
                    {t("products")}
                </Link>
                <Link href="/services" className="link link-hover">
                    {t("services")}
                </Link>
                <Link href="/portfolio" className="link link-hover">
                    {t("portfolio")}
                </Link>
                <Link href="/blog" className="link link-hover">
                    {t("blog")}
                </Link>
                <Link href="/contact" className="link link-hover">
                    {t("contact")}
                </Link>
            </nav>
            <nav>
                <div className="grid grid-flow-col gap-4">
                    {socials.map((s, i) => {
                        const Icon = ICONS[s.icon];
                        return (
                            <a
                                key={i}
                                href={s.url}
                                aria-label={s.label}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="hover:opacity-80 transition-opacity"
                            >
                                <Icon className="w-6 h-6" />
                            </a>
                        );
                    })}
                </div>
            </nav>
            <aside>
                <p>
                    © {new Date().getFullYear()} {t("company")} — {ft("rights")}
                </p>
            </aside>
        </footer>
    );
};

export default Footer;
