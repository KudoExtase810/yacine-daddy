"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

export default function ContactForm() {
    const t = useTranslations("ContactPage.form");
    const searchParams = useSearchParams();
    const defaultSubject = searchParams.get("subject") ?? "";

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitting(true);
        await new Promise(r => setTimeout(r, 500));
        setSubmitting(false);
        setSubmitted(true);
    }

    if (submitted) {
        return (
            <div className="alert alert-success">
                <div>
                    <h3 className="font-bold">{t("successTitle")}</h3>
                    <p className="text-sm">{t("success")}</p>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                    <label className="label"><span className="label-text">{t("name")}</span></label>
                    <input
                        type="text"
                        required
                        placeholder={t("namePlaceholder")}
                        className="input input-bordered w-full"
                        name="name"
                    />
                </div>
                <div className="form-control">
                    <label className="label"><span className="label-text">{t("email")}</span></label>
                    <input
                        type="email"
                        required
                        placeholder={t("emailPlaceholder")}
                        className="input input-bordered w-full"
                        name="email"
                    />
                </div>
                <div className="form-control">
                    <label className="label"><span className="label-text">{t("phone")}</span></label>
                    <input
                        type="tel"
                        placeholder={t("phonePlaceholder")}
                        className="input input-bordered w-full"
                        name="phone"
                    />
                </div>
                <div className="form-control">
                    <label className="label"><span className="label-text">{t("subject")}</span></label>
                    <input
                        type="text"
                        required
                        defaultValue={defaultSubject}
                        placeholder={t("subjectPlaceholder")}
                        className="input input-bordered w-full"
                        name="subject"
                    />
                </div>
            </div>
            <div className="form-control">
                <label className="label"><span className="label-text">{t("message")}</span></label>
                <textarea
                    required
                    rows={6}
                    placeholder={t("messagePlaceholder")}
                    className="textarea textarea-bordered w-full"
                    name="message"
                />
            </div>
            <button type="submit" disabled={submitting} className="btn btn-primary btn-block">
                {submitting ? <span className="loading loading-spinner" /> : t("submit")}
            </button>
        </form>
    );
}
