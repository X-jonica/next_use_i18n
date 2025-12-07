import useTranslation from "../../hooks/useTranslation";

export default function HomeSection() {
    const { t } = useTranslation();

    return (
        <div id="home" className="h-auto flex justify-center">
            {/* Fond */}
            <div
                className="w-full h-auto sm:h-[400px] flex justify-center items-center inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=2070")',
                }}
            >
                <div className="w-full flex flex-col gap-8 text-center px-4 max-w-4xl">
                    <h1 className="text-5xl font-bold text-white uppercase">
                        {t("home.hero.mainTitle")}
                    </h1>

                    <div className="bg-black/30 backdrop-blur-md rounded-xl p-8">
                        <p className="text-2xl text-white">
                            {t("home.hero.description")}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
