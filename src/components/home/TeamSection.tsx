import { useTranslations } from "next-intl";

type Member = { name: string; role: string; img: string };

export const TeamSection = () => {
    const t = useTranslations("HomePage.Team");
    const team = t.raw("members") as Member[];

    return (
        <section className="py-16 bg-base-200">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{t("title")}</h2>
                    <p className="opacity-70 max-w-2xl mx-auto">{t("description")}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {team.map((member, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <div className="avatar mb-4">
                                <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 flex items-center justify-center bg-neutral text-neutral-content text-3xl font-bold">
                                    {member.img}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold">{member.name}</h3>
                            <p className="text-sm opacity-70">{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
