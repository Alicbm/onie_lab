import { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [sideBarMobile, setSideBarMobile] = useState(false)
  const [alicInfo, setAlicInfo] = useState(false)

  return (
    <AppContext.Provider value={{
      sideBarMobile, 
      setSideBarMobile,
      alicInfo, 
      setAlicInfo
    }}>
      {children}
    </AppContext.Provider>
  );
};