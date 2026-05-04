import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import type { Language } from "../constants/languages";

type TranslationResultCardProps = {
  translatedText: string;
  targetLanguage: Language;
  isCopied: boolean;
  isSaved: boolean;
  onCopy: () => void;
  onSave: () => void;
};

export function TranslationResultCard({
  translatedText,
  targetLanguage,
  isCopied,
  isSaved,
  onCopy,
  onSave,
}: TranslationResultCardProps) {
  return (
    <View className="mt-6 rounded-xl bg-white px-4 py-2">
      {/* Result language label */}
      <Text
        className="text-base text-slate-500"
        style={{ fontFamily: "Nunito_400Regular" }}
      >
        {targetLanguage.name}
      </Text>

      {/* Translated text */}
      <Text
        className="mt-2 min-h-28 text-xl"
        style={{
          fontFamily: "Nunito_400Regular",
          color: translatedText ? "#0F172A" : "#94A3B8",
        }}
      >
        {translatedText || targetLanguage.resultPlaceholder}
      </Text>

      {/* Result actions */}
      {translatedText ? (
        <View className="mt-3 flex-row items-center gap-3">
          {/* Copy button */}
          <Pressable
            onPress={onCopy}
            className="flex-row items-center rounded-xl bg-slate-100 px-3 py-2"
          >
            <MaterialCommunityIcons
              name={isCopied ? "check" : "content-copy"}
              size={18}
              color="#0F766E"
            />

            <Text
              className="ml-2 text-sm text-teal-700"
              style={{ fontFamily: "Nunito_600SemiBold" }}
            >
              {isCopied ? "Copied" : "Copy"}
            </Text>
          </Pressable>

          {/* Save button */}
          <Pressable
            onPress={onSave}
            className="flex-row items-center rounded-xl bg-slate-100 px-3 py-2"
          >
            <MaterialCommunityIcons
              name={isSaved ? "bookmark" : "bookmark-outline"}
              size={18}
              color="#0F766E"
            />

            <Text
              className="ml-2 text-sm text-teal-700"
              style={{ fontFamily: "Nunito_600SemiBold" }}
            >
              {isSaved ? "Saved" : "Save"}
            </Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}