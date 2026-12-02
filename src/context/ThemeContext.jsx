import { createContext, useState, useContext } from "react";

const ThemeContext = createContext();
export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined)
    throw new Error("themecontext was used outside of TshemeProvider");
  return context;
}
