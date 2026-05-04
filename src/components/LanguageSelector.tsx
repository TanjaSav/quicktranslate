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
    <View className="mt-8 flex-row items-center rounded-xl bg-white p-4">
      {/* Source language button */}
      <Pressable
        onPress={() => onOpenLanguagePicker("source")}
        className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100"
      >
        <Text
          className="text-base text-slate-900"
          style={{ fontFamily: "Nunito_600SemiBold" }}
        >
          {sourceLanguage.name}
        </Text>
      </Pressable>

      {/* Swap languages button */}
      <Pressable
        onPress={onSwapLanguages}
        className="mx-3 h-11 w-11 items-center justify-center rounded-xl bg-teal-500"
      >
        <Text
          className="text-2xl text-white"
          style={{ fontFamily: "Nunito_700Bold" }}
        >
          ⇄
        </Text>
      </Pressable>

      {/* Target language button */}
      <Pressable
        onPress={() => onOpenLanguagePicker("target")}
        className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100"
      >
        <Text
          className="text-base text-slate-900"
          style={{ fontFamily: "Nunito_600SemiBold" }}
        >
          {targetLanguage.name}
        </Text>
      </Pressable>
    </View>
  );
}