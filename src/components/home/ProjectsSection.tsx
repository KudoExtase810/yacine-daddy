import Link from "next/link";
import { useTranslations } from "next-intl";

type Project = { id: string; title: string; desc: string; image: string };

export const ProjectsSection = () => {
    const t = useTranslations("HomePage.Projects");
    const projects = t.raw("items") as Project[];

    return (
        <section className="py-16 bg-base-200">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{t("title")}</h2>
                    <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map(proj => (
                        <div key={proj.id} className="card bg-base-100 shadow-xl overflow-hidden">
                            <figure>
                                <div
    className="h-48 w-full max-w-4/5 bg-contain bg-center bg-no-repeat"
    style={{ backgroundImage: `url(${proj.image})` }}
/>
                            </figure>
                            <div className="card-body">
                                <h3 className="card-title">{proj.title}</h3>
                                <p>{proj.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Link href="/portfolio" className="btn btn-primary">
                        {t("viewAll")}
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
