import { createContext, useContext, useState } from "react";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  return (
    <DashboardContext.Provider
      value={{ theme, setTheme }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () =>
  useContext(DashboardContext);