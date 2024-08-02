import { createContext, useState } from "react";

export const ThemeContext = createContext();

const ColorContext = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState("pink");

  return (
    <ThemeContext.Provider value={{ currentTheme, setCurrentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ColorContext;
