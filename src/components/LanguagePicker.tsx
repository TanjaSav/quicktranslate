import { Pressable, ScrollView, Text, View } from "react-native";

import { languages, type Language } from "../constants/languages";

type LanguagePickerProps = {
  visible: boolean;
  languagePickerType: "source" | "target";
  sourceLanguage: Language;
  targetLanguage: Language;
  onSelectLanguage: (language: Language) => void;
};

export function LanguagePicker({
  visible,
  languagePickerType,
  sourceLanguage,
  targetLanguage,
  onSelectLanguage,
}: LanguagePickerProps) {
  if (!visible) {
    return null;
  }

  return (
    <View className="max-h-72 rounded-xl bg-white p-3">
      <ScrollView showsVerticalScrollIndicator={false}>
        {languages.map((language) => {
          // Checks if this language is currently selected
          const isSelected =
            languagePickerType === "source"
              ? language.code === sourceLanguage.code
              : language.code === targetLanguage.code;

          return (
            <Pressable
              key={language.code}
              onPress={() => onSelectLanguage(language)}
              className="flex-row items-center justify-between rounded-xl px-4 py-3"
            >
              <Text
                className="text-base text-slate-900"
                style={{ fontFamily: "Nunito_600SemiBold" }}
              >
                {language.name}
              </Text>

              {/* Selected language checkmark */}
              {isSelected ? (
                <Text
                  className="text-base text-teal-600"
                  style={{ fontFamily: "Nunito_700Bold" }}
                >
                  ✓
                </Text>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}