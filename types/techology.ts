export interface Technology {
    image: string;
    name: string;
    definition: string;
    description: string;
    strengths: string[];
    weaknesses: string[];
    users: number;
    whyChoose: string;
}

export interface TechnologiesData {
    frontend: {
        title: string;
        subtitle: string;
        [key: string]: Technology | string;
    };
    backend: {
        title: string;
        subtitle: string;
        [key: string]: Technology | string;
    };
}
