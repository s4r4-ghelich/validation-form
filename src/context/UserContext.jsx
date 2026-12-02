import { useContext, useState } from "react";
import { createContext } from "react";
const UserContext = createContext();
function UserContextProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserContextProvider;

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined)
    throw new Error("themecontext was used outside of TshemeProvider");
  return context;
}
