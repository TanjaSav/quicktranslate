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
    <View
      className="max-h-72 rounded-xl p-3"
      style={{ backgroundColor: "#FFFFFF" }}
    >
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
                className="text-base"
                style={{
                  fontFamily: "Nunito_600SemiBold",
                  color: "#0F172A",
                }}
              >
                {language.name}
              </Text>

              {/* Selected language checkmark */}
              {isSelected ? (
                <Text
                  className="text-base"
                  style={{
                    fontFamily: "Nunito_700Bold",
                    color: "#0F766E",
                  }}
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