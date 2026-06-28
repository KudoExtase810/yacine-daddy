import Link from "next/link";
import { useTranslations } from "next-intl";

export const Navbar = () => {
    const t = useTranslations("Navbar");

    return (
        <div className="navbar  px-6 bg-accent text-accent-content shadow-sm sticky top-0 z-50">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className=" lg:hidden">
                       <img src="/logo.png" alt="" />
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                    >
                        <li><Link href="/">{t("home")}</Link></li>
                        <li><Link href="/products">{t("products")}</Link></li>
                        <li><Link href="/services">{t("services")}</Link></li>
                        <li><Link href="/portfolio">{t("portfolio")}</Link></li>
                        <li><Link href="/blog">{t("blog")}</Link></li>
                    </ul>
                </div>
                <Link href="/" className="">
                    <img className="w-36" src="/logo.png" alt="Logo" />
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
            <div className="navbar-end">
                <Link href="/contact" className="btn btn-primary">
                    {t("contact")}
                </Link>
            </div>
        </div>
    );
};

export default Navbar;
