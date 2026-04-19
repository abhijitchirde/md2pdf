import React, { createContext, useContext, useState } from 'react';

const defaultSettings = {
  fontSize: 16,
  fontColor: '#000000',
  lineHeight: 1.6,
  h1FontSize: 32,
  h2FontSize: 24,
  h3FontSize: 20,
  h4FontSize: 16,
  marginTop: 10,
  marginBottom: 10,
  marginLeft: 10,
  marginRight: 10,
};

const PrintSettingsContext = createContext({
  settings: defaultSettings,
  setSettings: () => {},
});

export const PrintSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSettings);
  return (
    <PrintSettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </PrintSettingsContext.Provider>
  );
};

export const usePrintSettings = () => useContext(PrintSettingsContext);
