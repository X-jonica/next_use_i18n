"use client";

import { useTheme } from "../../hooks/useTheme";

export default function ThemeSwitcher() {
    const { theme, toggleTheme } = useTheme();

    return (
        <select
            value={theme}
            onChange={toggleTheme}
            className="select  select-sm"
        >
            <option value="light"> light</option>
            <option value="dark"> dark</option>
        </select>
    );
}
