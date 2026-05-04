import { useState } from "react";
import { Keyboard, Text, View } from "react-native";
import * as Clipboard from "expo-clipboard";

import { LanguagePicker } from "../components/LanguagePicker";
import { LanguageSelector } from "../components/LanguageSelector";
import { TranslateButton } from "../components/TranslateButton";
import { TranslationInputCard } from "../components/TranslationInputCard";
import { TranslationResultCard } from "../components/TranslationResultCard";
import { languages, type Language } from "../constants/languages";
import { translateText } from "../services/translateApi";
import { useTranslations } from "../store/TranslationContext";
import type { TranslationItem } from "../types/translation";

export function TranslateScreen() {
  // Stores the text that user types
  const [inputText, setInputText] = useState("");

  // Stores translated text
  const [translatedText, setTranslatedText] = useState("");

  // Stores selected source language
  const [sourceLanguage, setSourceLanguage] = useState<Language>(languages[0]);

  // Stores selected target language
  const [targetLanguage, setTargetLanguage] = useState<Language>(languages[1]);

  // Controls language picker visibility
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  // Stores which language button is being edited
  const [languagePickerType, setLanguagePickerType] = useState<
    "source" | "target"
  >("source");

  // Shows loading state while translation request is running
  const [isLoading, setIsLoading] = useState(false);

  // Shows temporary copied state after pressing copy button
  const [isCopied, setIsCopied] = useState(false);

  // Shows whether current translation is saved
  const [isSaved, setIsSaved] = useState(false);

  // Gives access to global history and saved translations
  const { addToHistory, saveTranslation } = useTranslations();

  // Maximum number of characters allowed in the input
  const maxChars = 200;

  // Opens or closes language picker for source or target language
  const openLanguagePicker = (type: "source" | "target") => {
    Keyboard.dismiss();

    // Close picker if the same language button is pressed again
    if (showLanguagePicker && languagePickerType === type) {
      setShowLanguagePicker(false);
      return;
    }

    // Open picker for selected language type
    setLanguagePickerType(type);
    setShowLanguagePicker(true);
  };

  // Selects language for source or target
  const handleSelectLanguage = (language: Language) => {
    if (languagePickerType === "source") {
      setSourceLanguage(language);
    } else {
      setTargetLanguage(language);
    }

    // Clear old translation after changing language
    setTranslatedText("");
    setIsCopied(false);
    setIsSaved(false);
    setShowLanguagePicker(false);
  };

  // Handles translate button press
  const handleTranslate = async () => {
    // Hide keyboard
    Keyboard.dismiss();

    // If input is empty, clear translation
    if (!inputText.trim()) {
      setTranslatedText("");
      setIsCopied(false);
      setIsSaved(false);
      return;
    }

    try {
      // Start loading
      setIsLoading(true);
      setIsCopied(false);
      setIsSaved(false);

      // Translate text using API service
      const result = await translateText(
        inputText,
        sourceLanguage.code,
        targetLanguage.code
      );

      // Save translated text from API response
      setTranslatedText(result);

      // Create new history item
      const newTranslation: TranslationItem = {
        id: Date.now().toString(),
        sourceText: inputText,
        translatedText: result,
        sourceLanguage,
        targetLanguage,
        createdAt: new Date().toISOString(),
      };

      // Add successful translation to history
      addToHistory(newTranslation);
    } catch (error) {
      // Show simple error text if request fails
      setTranslatedText("Translation failed. Please try again.");
    } finally {
      // Stop loading
      setIsLoading(false);
    }
  };

  // Swaps source and target languages
  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);

    // Clear old translation after changing languages
    setTranslatedText("");
    setIsCopied(false);
    setIsSaved(false);
    setShowLanguagePicker(false);
  };

  // Clears input and translation result
  const handleClearInput = () => {
    Keyboard.dismiss();
    setInputText("");
    setTranslatedText("");
    setIsCopied(false);
    setIsSaved(false);
  };

  // Copies translated text to clipboard
  const handleCopyTranslation = async () => {
    if (!translatedText) {
      return;
    }

    await Clipboard.setStringAsync(translatedText);

    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 1500);
  };

  // Saves current translation to global saved list
  const handleSaveTranslation = () => {
    if (!translatedText) {
      return;
    }

    const savedTranslation: TranslationItem = {
      id: Date.now().toString(),
      sourceText: inputText,
      translatedText,
      sourceLanguage,
      targetLanguage,
      createdAt: new Date().toISOString(),
    };

    saveTranslation(savedTranslation);
    setIsSaved(true);
  };

  return (
    <View className="flex-1 bg-slate-50 px-6 pt-16">
      {/* Screen title */}
      <Text
        className="text-3xl text-slate-900"
        style={{ fontFamily: "Nunito_700Bold" }}
      >
        QuickTranslate
      </Text>

      <LanguageSelector
        sourceLanguage={sourceLanguage}
        targetLanguage={targetLanguage}
        onOpenLanguagePicker={openLanguagePicker}
        onSwapLanguages={handleSwapLanguages}
      />

      <LanguagePicker
        visible={showLanguagePicker}
        languagePickerType={languagePickerType}
        sourceLanguage={sourceLanguage}
        targetLanguage={targetLanguage}
        onSelectLanguage={handleSelectLanguage}
      />

      <TranslationInputCard
        inputText={inputText}
        sourceLanguage={sourceLanguage}
        maxChars={maxChars}
        onChangeText={setInputText}
        onClear={handleClearInput}
      />

      <TranslateButton isLoading={isLoading} onPress={handleTranslate} />

      <TranslationResultCard
        translatedText={translatedText}
        targetLanguage={targetLanguage}
        isCopied={isCopied}
        isSaved={isSaved}
        onCopy={handleCopyTranslation}
        onSave={handleSaveTranslation}
      />
    </View>
  );
}