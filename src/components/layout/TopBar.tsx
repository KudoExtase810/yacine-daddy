import { useTranslations } from "next-intl";
import { Phone, Mail } from "lucide-react";

export const TopBar = () => {
    const t = useTranslations("TopBar");
    const phones = t.raw("phones") as string[];
    const email = t("email");

    return (
        <div className="bg-secondary text-secondary-content text-xs sm:text-sm">
            <div className="container mx-auto px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                    {phones.map((phone, i) => (
                        <a
                            key={i}
                            href={`tel:${phone.replace(/\s+/g, "")}`}
                            className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
                        >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{phone}</span>
                        </a>
                    ))}
                </div>
                <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
                >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{email}</span>
                </a>
            </div>
        </div>
    );
};

export default TopBar;
