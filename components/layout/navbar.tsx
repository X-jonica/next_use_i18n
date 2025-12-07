"use client";

import { usePathname } from "next/navigation";
import useTranslation from "../../hooks/useTranslation";
import LanguageSwitcher from "../ui/languageSwitcher";
import ThemeSwitcher from "../ui/themeSwitcher";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [hash, setHash] = useState("");

    const { t } = useTranslation();
    const pathname = usePathname();
    console.log(pathname);

    const links = [
        { href: "#home", link: t("navigation.home") },
        { href: "#content", link: t("navigation.content") },
        { href: "#contact", link: t("navigation.contact") },
    ];

    useEffect(() => {
        setHash(window.location.hash);

        const handleHashChange = () => {
            setHash(window.location.hash);
        };

        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);


    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 overflow-hidden z-50">
            <div className="flex-1">
                <a className="text-xl">{t("home.title")}</a>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1 flex items-center gap-2">
                    <nav className="flex gap-1">
                        {links.map((link) => {
                            const isActive = hash === link.href;
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2  ${
                                        isActive
                                            ? "rounded-full bg-black/60 text-white"
                                            : ""
                                    }`}
                                >
                                    {link.link}
                                </a>
                            );
                        })}
                    </nav>
                    <li>
                        <ThemeSwitcher />
                    </li>
                    <li>
                        <LanguageSwitcher />
                    </li>
                </ul>
            </div>
        </div>
    );
}
