import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

const getInitialTheme = () => {
  const prefersDarkMode = window.matchMedia("(prefers-color-scheme:dark)").matches;
  const storedDarkMode = localStorage.getItem("darkTheme");
  if (storedDarkMode === null) return prefersDarkMode;
  return storedDarkMode === "true";
};

export const AppProvider = ({ children }) => {
  const [isDarkTheme, setDarkTheme] = useState(getInitialTheme());

  const toggleDarkTheme = () => {
    const newDarkTheme = !isDarkTheme;
    setDarkTheme(newDarkTheme);
    localStorage.setItem("darkTheme", newDarkTheme);
  };

  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDarkTheme);
  }, [isDarkTheme]);

  return <AppContext.Provider value={{ isDarkTheme, toggleDarkTheme }}>{children}</AppContext.Provider>;
};

export const useGlobalContext = () => useContext(AppContext);
