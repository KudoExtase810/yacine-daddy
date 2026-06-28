"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import LocaleSwitcher from "@/components/LocaleSwitcher";

export const Navbar = () => {
    const t = useTranslations("Navbar");
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setHidden(window.scrollY > 400);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div
            className={`navbar px-4 md:px-6 bg-accent text-accent-content shadow-sm sticky top-0 z-50 transition-all duration-300 ${
                hidden
                    ? "opacity-0 -translate-y-full pointer-events-none"
                    : "opacity-100 translate-y-0"
            }`}
        >
            <div className="navbar-start">
                <div className="dropdown lg:hidden">
                    <div
                        tabIndex={0}
                        role="button"
                        aria-label="Menu"
                        className="btn btn-ghost btn-circle"
                    >
                        <Menu className="w-6 h-6" />
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 text-base-content rounded-box z-50 mt-3 w-52 p-2 shadow"
                    >
                        <li><Link href="/">{t("home")}</Link></li>
                        <li><Link href="/products">{t("products")}</Link></li>
                        <li><Link href="/services">{t("services")}</Link></li>
                        <li><Link href="/portfolio">{t("portfolio")}</Link></li>
                        <li><Link href="/blog">{t("blog")}</Link></li>
                        <li><Link href="/contact">{t("contact")}</Link></li>
                    </ul>
                </div>
                <Link href="/" className="ml-2 lg:ml-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="w-28 md:w-36" src="/logo.png" alt="Logo" />
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><Link href="/">{t("home")}</Link></li>
                    <li><Link href="/products">{t("products")}</Link></li>
                    <li><Link href="/services">{t("services")}</Link></li>
                    <li><Link href="/portfolio">{t("portfolio")}</Link></li>
                    <li><Link href="/blog">{t("blog")}</Link></li>
                </ul>
            </div>
            <div className="navbar-end gap-2">
                <LocaleSwitcher />
                <Link
                    href="/contact"
                    className="btn btn-primary btn-sm md:btn-md"
                >
                    {t("contact")}
                </Link>
            </div>
        </div>
    );
};

export default Navbar;
