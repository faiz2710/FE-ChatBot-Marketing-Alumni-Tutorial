import { createContext, useContext, useState } from 'react';

const UiPreviewContext = createContext(null);

export function UiPreviewProvider({ children }) {
  const [isBotEnabled, setIsBotEnabled] = useState(true);
  const [waPreviewConnected, setWaPreviewConnected] = useState(false);
  const [confirmDisableOpen, setConfirmDisableOpen] = useState(false);

  const handleToggleBot = (nextValue) => {
    if (!nextValue) {
      setConfirmDisableOpen(true);
    } else {
      setIsBotEnabled(true);
    }
  };

  const confirmDisableBot = () => {
    setIsBotEnabled(false);
    setConfirmDisableOpen(false);
  };

  return (
    <UiPreviewContext.Provider
      value={{
        isBotEnabled,
        handleToggleBot,
        confirmDisableOpen,
        setConfirmDisableOpen,
        confirmDisableBot,
        waPreviewConnected,
        setWaPreviewConnected,
      }}
    >
      {children}
    </UiPreviewContext.Provider>
  );
}

export function useUiPreview() {
  const ctx = useContext(UiPreviewContext);
  if (!ctx) throw new Error('useUiPreview must be used within UiPreviewProvider');
  return ctx;
}
