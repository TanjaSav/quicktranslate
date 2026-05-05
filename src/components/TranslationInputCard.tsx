import { Keyboard, Pressable, Text, TextInput, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import type { Language } from "../constants/languages";

type TranslationInputCardProps = {
  inputText: string;
  sourceLanguage: Language;
  maxChars: number;
  onChangeText: (text: string) => void;
  onClear: () => void;
};

export function TranslationInputCard({
  inputText,
  sourceLanguage,
  maxChars,
  onChangeText,
  onClear,
}: TranslationInputCardProps) {
  return (
    <View
      className="mt-6 rounded-xl px-4 py-2"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* Input card header */}
      <View className="flex-row items-center justify-between">
        {/* Input language label */}
        <Text
          className="text-base"
          style={{
            fontFamily: "Nunito_400Regular",
            color: "#475569",
          }}
        >
          {sourceLanguage.name}
        </Text>

        {/* Clear input button */}
        {inputText.length > 0 ? (
          <Pressable
            onPress={onClear}
            className="h-8 w-8 items-center justify-center rounded-xl"
            style={{ backgroundColor: "#E2E8F0" }}
          >
            <MaterialCommunityIcons name="eraser" size={18} color="#0F766E" />
          </Pressable>
        ) : null}
      </View>

      {/* Text input field */}
      <TextInput
        value={inputText}
        onChangeText={onChangeText}
        placeholder={sourceLanguage.inputPlaceholder}
        placeholderTextColor="#64748B"
        multiline
        maxLength={maxChars}
        returnKeyType="done"
        onSubmitEditing={Keyboard.dismiss}
        blurOnSubmit
        className="min-h-28 text-xl"
        style={{
          fontFamily: "Nunito_400Regular",
          color: "#0F172A",
        }}
      />

      {/* Character counter */}
      <Text
        className="mt-2 text-right text-sm"
        style={{
          fontFamily: "Nunito_400Regular",
          color: "#475569",
        }}
      >
        {inputText.length}/{maxChars}
      </Text>
    </View>
  );
}