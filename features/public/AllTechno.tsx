import CardTecho from "../../components/ui/cardTechno";
import useTranslation from "../../hooks/useTranslation";

export default function AllTechno() {
    const { t } = useTranslation();
    const technologies = {
        frontend: [
            {
                id: "vuejs",
                name: t("technologies.frontend.vuejs.name"),
                definition: t("technologies.frontend.vuejs.definition"),
                description: t("technologies.frontend.vuejs.description"),
                strengths: t("technologies.frontend.vuejs.strengths"),
                weaknesses: t("technologies.frontend.vuejs.weaknesses"),
                users: t("technologies.frontend.vuejs.users"),
                whyChoose: t("technologies.frontend.vuejs.whyChoose"),
            },
            {
                id: "reactjs",
                name: t("technologies.frontend.reactjs.name"),
                definition: t("technologies.frontend.reactjs.definition"),
                description: t("technologies.frontend.reactjs.description"),
                strengths: t("technologies.frontend.reactjs.strengths"),
                weaknesses: t("technologies.frontend.reactjs.weaknesses"),
                users: t("technologies.frontend.reactjs.users"),
                whyChoose: t("technologies.frontend.reactjs.whyChoose"),
            },
            {
                id: "angular",
                name: t("technologies.frontend.angular.name"),
                definition: t("technologies.frontend.angular.definition"),
                description: t("technologies.frontend.angular.description"),
                strengths: t("technologies.frontend.angular.strengths"),
                weaknesses: t("technologies.frontend.angular.weaknesses"),
                users: t("technologies.frontend.angular.users"),
                whyChoose: t("technologies.frontend.angular.whyChoose"),
            },
            {
                id: "nextjs",
                name: t("technologies.frontend.nextjs.name"),
                definition: t("technologies.frontend.nextjs.definition"),
                description: t("technologies.frontend.nextjs.description"),
                strengths: t("technologies.frontend.nextjs.strengths"),
                weaknesses: t("technologies.frontend.nextjs.weaknesses"),
                users: t("technologies.frontend.nextjs.users"),
                whyChoose: t("technologies.frontend.nextjs.whyChoose"),
            },
            {
                id: "nuxtjs",
                name: t("technologies.frontend.nuxtjs.name"),
                definition: t("technologies.frontend.nuxtjs.definition"),
                description: t("technologies.frontend.nuxtjs.description"),
                strengths: t("technologies.frontend.nuxtjs.strengths"),
                weaknesses: t("technologies.frontend.nuxtjs.weaknesses"),
                users: t("technologies.frontend.nuxtjs.users"),
                whyChoose: t("technologies.frontend.nuxtjs.whyChoose"),
            },
        ],
        backend: [
            {
                id: "expressjs",
                name: t("technologies.backend.expressjs.name"),
                definition: t("technologies.backend.expressjs.definition"),
                description: t("technologies.backend.expressjs.description"),
                strengths: t("technologies.backend.expressjs.strengths"),
                weaknesses: t("technologies.backend.expressjs.weaknesses"),
                users: t("technologies.backend.expressjs.users"),
                whyChoose: t("technologies.backend.expressjs.whyChoose"),
            },
            {
                id: "nestjs",
                name: t("technologies.backend.nestjs.name"),
                definition: t("technologies.backend.nestjs.definition"),
                description: t("technologies.backend.nestjs.description"),
                strengths: t("technologies.backend.nestjs.strengths"),
                weaknesses: t("technologies.backend.nestjs.weaknesses"),
                users: t("technologies.backend.nestjs.users"),
                whyChoose: t("technologies.backend.nestjs.whyChoose"),
            },
            {
                id: "laravel",
                name: t("technologies.backend.laravel.name"),
                definition: t("technologies.backend.laravel.definition"),
                description: t("technologies.backend.laravel.description"),
                strengths: t("technologies.backend.laravel.strengths"),
                weaknesses: t("technologies.backend.laravel.weaknesses"),
                users: t("technologies.backend.laravel.users"),
                whyChoose: t("technologies.backend.laravel.whyChoose"),
            },
            {
                id: "django",
                name: t("technologies.backend.django.name"),
                definition: t("technologies.backend.django.definition"),
                description: t("technologies.backend.django.description"),
                strengths: t("technologies.backend.django.strengths"),
                weaknesses: t("technologies.backend.django.weaknesses"),
                users: t("technologies.backend.django.users"),
                whyChoose: t("technologies.backend.django.whyChoose"),
            },
            {
                id: "springboot",
                name: t("technologies.backend.springboot.name"),
                definition: t("technologies.backend.springboot.definition"),
                description: t("technologies.backend.springboot.description"),
                strengths: t("technologies.backend.springboot.strengths"),
                weaknesses: t("technologies.backend.springboot.weaknesses"),
                users: t("technologies.backend.springboot.users"),
                whyChoose: t("technologies.backend.springboot.whyChoose"),
            },
            {
                id: "flask",
                name: t("technologies.backend.flask.name"),
                definition: t("technologies.backend.flask.definition"),
                description: t("technologies.backend.flask.description"),
                strengths: t("technologies.backend.flask.strengths"),
                weaknesses: t("technologies.backend.flask.weaknesses"),
                users: t("technologies.backend.flask.users"),
                whyChoose: t("technologies.backend.flask.whyChoose"),
            },
        ],
    };
    return (
        <section id="content" className="w-full flex flex-col mx-auto my-8">
            <div>
                <h2 className="text-4xl text-center">
                    {t("common.whyChoose")}
                </h2>
            </div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col gap-6 my-4">
                    <h4 className="text-2xl font-semibold">
                        {t("technologies.frontend.title")}
                    </h4>
                    <div className="flex flex-wrap justify-start gap-6">
                        {technologies.frontend.map((techno) => (
                            <div key={techno.id}>
                                <CardTecho
                                    name={techno.name}
                                    definition={techno.definition}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-6 mt-18">
                    <h4 className="text-2xl font-semibold">
                        {t("technologies.backend.title")}
                    </h4>
                    <div className="flex flex-wrap justify-start gap-6">
                        {technologies.backend.map((techno) => (
                            <div key={techno.id}>
                                <CardTecho
                                    name={techno.name}
                                    definition={techno.definition}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
