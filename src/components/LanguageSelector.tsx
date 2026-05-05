import { Pressable, Text, View } from "react-native";

import type { Language } from "../constants/languages";

type LanguageSelectorProps = {
  sourceLanguage: Language;
  targetLanguage: Language;
  onOpenLanguagePicker: (type: "source" | "target") => void;
  onSwapLanguages: () => void;
};

export function LanguageSelector({
  sourceLanguage,
  targetLanguage,
  onOpenLanguagePicker,
  onSwapLanguages,
}: LanguageSelectorProps) {
  return (
    <View
      className="mt-8 flex-row items-center rounded-xl p-4"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* Source language button */}
      <Pressable
        onPress={() => onOpenLanguagePicker("source")}
        className="h-12 flex-1 items-center justify-center rounded-xl"
        style={{ backgroundColor: "#E2E8F0" }}
      >
        <Text
          className="text-base"
          style={{
            fontFamily: "Nunito_600SemiBold",
            color: "#0F172A",
          }}
        >
          {sourceLanguage.name}
        </Text>
      </Pressable>

      {/* Swap languages button */}
      <Pressable
        onPress={onSwapLanguages}
        className="mx-3 h-11 w-11 items-center justify-center rounded-xl"
        style={{ backgroundColor: "#0F766E" }}
      >
        <Text
          className="text-2xl"
          style={{
            fontFamily: "Nunito_700Bold",
            color: "#FFFFFF",
          }}
        >
          ⇄
        </Text>
      </Pressable>

      {/* Target language button */}
      <Pressable
        onPress={() => onOpenLanguagePicker("target")}
        className="h-12 flex-1 items-center justify-center rounded-xl"
        style={{ backgroundColor: "#E2E8F0" }}
      >
        <Text
          className="text-base"
          style={{
            fontFamily: "Nunito_600SemiBold",
            color: "#0F172A",
          }}
        >
          {targetLanguage.name}
        </Text>
      </Pressable>
    </View>
  );
}