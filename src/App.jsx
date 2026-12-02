import "./App.css";
import { createContext } from "react";
import WelcomePanel from "./components/WelcomePanel";
import ToggleTheme from "./components/ToggleTheme";
import Provider from "./components/Provider";
export const ThemeContext = createContext(null);
export const CurrentUserContext = createContext(null);

export default function MyApp() {
  return (
    <Provider>
      <WelcomePanel />
      <ToggleTheme />
    </Provider>
  );
}
