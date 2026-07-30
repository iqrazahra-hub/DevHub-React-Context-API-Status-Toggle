import { createContext, useState, useEffect, useMemo } from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {

    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "light";
    });

    const [online, setOnline] = useState(() => {
        return JSON.parse(localStorage.getItem("online")) ?? true;
    });

    function toggleTheme() {
        setTheme(prev => prev === "light" ? "dark" : "light");
    }

    function toggleOnline() {
        setOnline(prev => !prev);
    }

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem("online", JSON.stringify(online));
    }, [online]);

    const value = useMemo(() => ({
        theme,
        toggleTheme,
        online,
        toggleOnline
    }), [theme, online]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;