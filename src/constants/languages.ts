// Language type used across the app
export type Language = {
  name: string;
  code: string;
};

// Available languages for translation
export const languages: Language[] = [
  {
    name: "English",
    code: "en",
  },
  {
    name: "Russian",
    code: "ru",
  },
];