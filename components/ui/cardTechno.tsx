"use client";

import Image from "next/image";
import useTranslation from "../../hooks/useTranslation";

type CardProps = {
    name: string;
    definition: string;
};

export default function CardTecho({ name, definition }: CardProps) {
    const { t } = useTranslation();
    return (
        <div className="card h-[400px] bg-base-300 w-96 shadow-sm">
            <figure>
                <Image src="/image.webp" alt="Shoes" width={400} height={200} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{definition}</p>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">
                        {t("common.whyChoose")}
                    </button>
                </div>
            </div>
        </div>
    );
}
