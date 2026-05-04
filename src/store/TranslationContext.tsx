import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import type { TranslationItem } from "../types/translation";

type TranslationContextValue = {
  history: TranslationItem[];
  saved: TranslationItem[];
  addToHistory: (item: TranslationItem) => void;
  saveTranslation: (item: TranslationItem) => void;
  deleteFromHistory: (id: string) => void;
  deleteFromSaved: (id: string) => void;
};

const TranslationContext = createContext<TranslationContextValue | null>(null);

const HISTORY_STORAGE_KEY = "quicktranslate_history";
const SAVED_STORAGE_KEY = "quicktranslate_saved";

type TranslationProviderProps = {
  children: ReactNode;
};

export function TranslationProvider({ children }: TranslationProviderProps) {
  // Stores all completed translations
  const [history, setHistory] = useState<TranslationItem[]>([]);

  // Stores saved translations
  const [saved, setSaved] = useState<TranslationItem[]>([]);

  // Prevents saving empty arrays before storage is loaded
  const [isStorageLoaded, setIsStorageLoaded] = useState(false);

  // Loads history and saved translations when app starts
  useEffect(() => {
    const loadStoredTranslations = async () => {
      try {
        const storedHistory = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
        const storedSaved = await AsyncStorage.getItem(SAVED_STORAGE_KEY);

        if (storedHistory) {
          setHistory(JSON.parse(storedHistory));
        }

        if (storedSaved) {
          setSaved(JSON.parse(storedSaved));
        }
      } catch (error) {
        console.log("Failed to load translations from storage:", error);
      } finally {
        setIsStorageLoaded(true);
      }
    };

    loadStoredTranslations();
  }, []);

  // Saves history whenever it changes
  useEffect(() => {
    if (!isStorageLoaded) {
      return;
    }

    AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history)).catch(
      (error) => {
        console.log("Failed to save history:", error);
      }
    );
  }, [history, isStorageLoaded]);

  // Saves saved translations whenever they change
  useEffect(() => {
    if (!isStorageLoaded) {
      return;
    }

    AsyncStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(saved)).catch(
      (error) => {
        console.log("Failed to save saved translations:", error);
      }
    );
  }, [saved, isStorageLoaded]);

  // Adds new translation to history
  const addToHistory = (item: TranslationItem) => {
    setHistory((currentHistory) => [item, ...currentHistory]);
  };

  // Adds translation to saved list
  const saveTranslation = (item: TranslationItem) => {
    setSaved((currentSaved) => {
      const alreadySaved = currentSaved.some(
        (savedItem) =>
          savedItem.sourceText === item.sourceText &&
          savedItem.translatedText === item.translatedText &&
          savedItem.sourceLanguage.code === item.sourceLanguage.code &&
          savedItem.targetLanguage.code === item.targetLanguage.code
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

  // Deletes translation from saved list
  const deleteFromSaved = (id: string) => {
    setSaved((currentSaved) => currentSaved.filter((item) => item.id !== id));
  };

  return (
    <TranslationContext.Provider
      value={{
        history,
        saved,
        addToHistory,
        saveTranslation,
        deleteFromHistory,
        deleteFromSaved,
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