import ThemeProvider from "../context/ThemeContext";
import UserContextProvider from "../context/UserContext";

export default function Provider({ children }) {
  return (
    <div>
      <UserContextProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </UserContextProvider>
    </div>
  );
}
