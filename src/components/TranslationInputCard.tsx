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
    <View className="mt-6 rounded-xl bg-white px-4 py-2">
      {/* Input card header */}
      <View className="flex-row items-center justify-between">
        {/* Input language label */}
        <Text
          className="text-base text-slate-500"
          style={{ fontFamily: "Nunito_400Regular" }}
        >
          {sourceLanguage.name}
        </Text>

        {/* Clear input button */}
        {inputText.length > 0 ? (
          <Pressable
            onPress={onClear}
            className="h-8 w-8 items-center justify-center rounded-xl bg-slate-100"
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
        placeholderTextColor="#94A3B8"
        multiline
        maxLength={maxChars}
        returnKeyType="done"
        onSubmitEditing={Keyboard.dismiss}
        blurOnSubmit
        className="min-h-28 text-xl text-slate-900"
        style={{ fontFamily: "Nunito_400Regular" }}
      />

      {/* Character counter */}
      <Text
        className="mt-2 text-right text-sm text-slate-500"
        style={{ fontFamily: "Nunito_400Regular" }}
      >
        {inputText.length}/{maxChars}
      </Text>
    </View>
  );
}