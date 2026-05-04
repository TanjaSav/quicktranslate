// Language type used across the app
export type Language = {
  name: string;
  code: string;
  inputPlaceholder: string;
  resultPlaceholder: string;
};

// Available languages for translation
export const languages: Language[] = [
  {
    name: "English",
    code: "en",
    inputPlaceholder: "Enter text to translate...",
    resultPlaceholder: "Translation will appear here",
  },
  {
    name: "Icelandic",
    code: "is",
    inputPlaceholder: "Sláðu inn texta til að þýða...",
    resultPlaceholder: "Þýðingin birtist hér",
  },
  {
    name: "Russian",
    code: "ru",
    inputPlaceholder: "Введите текст для перевода...",
    resultPlaceholder: "Перевод появится здесь",
  },
  {
    name: "Spanish",
    code: "es",
    inputPlaceholder: "Introduce el texto para traducir...",
    resultPlaceholder: "La traducción aparecerá aquí",
  },
  {
    name: "Polish",
    code: "pl",
    inputPlaceholder: "Wpisz tekst do tłumaczenia...",
    resultPlaceholder: "Tłumaczenie pojawi się tutaj",
  },
  {
    name: "German",
    code: "de",
    inputPlaceholder: "Text zum Übersetzen eingeben...",
    resultPlaceholder: "Die Übersetzung erscheint hier",
  },
];