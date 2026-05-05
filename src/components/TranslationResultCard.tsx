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
    <View
      className="mt-6 rounded-xl px-4 py-2"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* Result card header */}
      <View className="flex-row items-center justify-between">
        {/* Result language label */}
        <Text
          className="text-base"
          style={{
            fontFamily: "Nunito_400Regular",
            color: "#475569",
          }}
        >
          {targetLanguage.name}
        </Text>

        {/* Copy button */}
        {translatedText ? (
          <Pressable
            onPress={onCopy}
            className="h-8 w-8 items-center justify-center rounded-xl"
            style={{ backgroundColor: "#E2E8F0" }}
          >
            <MaterialCommunityIcons
              name={isCopied ? "check" : "content-copy"}
              size={18}
              color="#0F766E"
            />
          </Pressable>
        ) : null}
      </View>

      {/* Translated text */}
      <Text
        className="mt-2 min-h-28 text-xl"
        style={{
          fontFamily: "Nunito_400Regular",
          color: translatedText ? "#0F172A" : "#64748B",
        }}
      >
        {translatedText || targetLanguage.resultPlaceholder}
      </Text>

      {/* Save action */}
      {translatedText ? (
        <View className="mt-3 flex-row justify-end">
          <Pressable
            onPress={onSave}
            className="h-8 w-8 items-center justify-center rounded-xl"
            style={{ backgroundColor: "#E2E8F0" }}
          >
            <MaterialCommunityIcons
              name={isSaved ? "bookmark" : "bookmark-outline"}
              size={18}
              color="#0F766E"
            />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}