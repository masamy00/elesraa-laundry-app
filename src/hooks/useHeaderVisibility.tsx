import React, {createContext, useContext, useState, ReactNode, useCallback} from 'react';

interface HeaderVisibilityContextProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

const HeaderVisibilityContext = createContext<HeaderVisibilityContextProps | undefined>(undefined);

export const HeaderVisibilityProvider = ({children}: {children: ReactNode}) => {
  const [visible, setVisible] = useState(true);
  const setVisibleCallback = useCallback((v: boolean) => setVisible(v), []);
  return (
    <HeaderVisibilityContext.Provider value={{visible, setVisible: setVisibleCallback}}>
      {children}
    </HeaderVisibilityContext.Provider>
  );
};

export const useHeaderVisibility = () => {
  const context = useContext(HeaderVisibilityContext);
  if (!context) {
    throw new Error('useHeaderVisibility must be used within a HeaderVisibilityProvider');
  }
  return context;
};

