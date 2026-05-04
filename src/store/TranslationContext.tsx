import { createContext, ReactNode, useContext, useState } from "react";

import type { TranslationItem } from "../types/translation";

type TranslationContextValue = {
  history: TranslationItem[];
  saved: TranslationItem[];
  addToHistory: (item: TranslationItem) => void;
  saveTranslation: (item: TranslationItem) => void;
  deleteFromHistory: (id: string) => void;
};

const TranslationContext = createContext<TranslationContextValue | null>(null);

type TranslationProviderProps = {
  children: ReactNode;
};

export function TranslationProvider({ children }: TranslationProviderProps) {
  // Stores all completed translations
  const [history, setHistory] = useState<TranslationItem[]>([]);

  // Stores saved translations
  const [saved, setSaved] = useState<TranslationItem[]>([]);

  // Adds new translation to history
  const addToHistory = (item: TranslationItem) => {
    setHistory((currentHistory) => [item, ...currentHistory]);
  };

  // Adds translation to saved list
  const saveTranslation = (item: TranslationItem) => {
    setSaved((currentSaved) => {
      const alreadySaved = currentSaved.some(
        (savedItem) => savedItem.id === item.id
      );

      if (alreadySaved) {
        return currentSaved;
      }

      return [item, ...currentSaved];
    });
  };

  // Deletes translation from history
  const deleteFromHistory = (id: string) => {
    setHistory((currentHistory) =>
      currentHistory.filter((item) => item.id !== id)
    );
  };

  return (
    <TranslationContext.Provider
      value={{
        history,
        saved,
        addToHistory,
        saveTranslation,
        deleteFromHistory,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslations() {
  const context = useContext(TranslationContext);

  if (!context) {
    throw new Error("useTranslations must be used inside TranslationProvider");
  }

  return context;
}