import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "./ContactForm";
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
        path: ROUTES.contact,
        namespace: "Metadata.Contact",
    });
}

export default async function ContactPage() {
    const t = await getTranslations("ContactPage");

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
                <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <aside className="lg:col-span-1 space-y-6">
                    <InfoCard
                        icon={<MapPin className="w-6 h-6" />}
                        title={t("info.addressTitle")}
                        value={t("info.address")}
                    />
                    <InfoCard
                        icon={<Phone className="w-6 h-6" />}
                        title={t("info.phoneTitle")}
                        value={t("info.phone")}
                    />
                    <InfoCard
                        icon={<Mail className="w-6 h-6" />}
                        title={t("info.emailTitle")}
                        value={t("info.email")}
                    />
                    <InfoCard
                        icon={<Clock className="w-6 h-6" />}
                        title={t("info.hoursTitle")}
                        value={t("info.hours")}
                    />
                </aside>

                <div className="lg:col-span-2 card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    );
}

function InfoCard({
    icon,
    title,
    value,
}: {
    icon: React.ReactNode;
    title: string;
    value: string;
}) {
    return (
        <div className="flex items-start gap-4 p-5 bg-base-200 rounded-box">
            <div className="text-primary mt-1">{icon}</div>
            <div>
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="opacity-80 text-sm">{value}</p>
            </div>
        </div>
    );
}
