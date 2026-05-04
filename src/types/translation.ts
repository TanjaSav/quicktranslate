import type { Language } from "../constants/languages";

// Translation item used in History and Saved screens
export type TranslationItem = {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLanguage: Language;
  targetLanguage: Language;
  createdAt: string;
};