// import { useState } from "react";
// import {
//   Keyboard,
//   Pressable,
//   Text,
//   TextInput,
//   View,
// } from "react-native";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import * as Clipboard from "expo-clipboard";

// import { languages, type Language } from "../constants/languages";
// import { translateText } from "../services/translateApi";
// import { useTranslations } from "../store/TranslationContext";
// import type { TranslationItem } from "../types/translation";

// export function TranslateScreen() {
//   // Stores the text that user types
//   const [inputText, setInputText] = useState("");

//   // Stores translated text
//   const [translatedText, setTranslatedText] = useState("");

//   // Stores selected source language
//   const [sourceLanguage, setSourceLanguage] = useState<Language>(languages[0]);

//   // Stores selected target language
//   const [targetLanguage, setTargetLanguage] = useState<Language>(languages[1]);

//   // Controls language picker visibility
//   const [showLanguagePicker, setShowLanguagePicker] = useState(false);

//   // Stores which language button is being edited
//   const [languagePickerType, setLanguagePickerType] = useState<
//     "source" | "target"
//   >("source");

//   // Shows loading state while translation request is running
//   const [isLoading, setIsLoading] = useState(false);

//   // Shows temporary copied state after pressing copy button
//   const [isCopied, setIsCopied] = useState(false);

//   // Shows whether current translation is saved
//   const [isSaved, setIsSaved] = useState(false);

//   // Gives access to global history and saved translations
//   const { addToHistory, saveTranslation } = useTranslations();

//   // Maximum number of characters allowed in the input
//   const maxChars = 200;

//   // Opens or closes language picker for source or target language
//   const openLanguagePicker = (type: "source" | "target") => {
//     Keyboard.dismiss();

//     // Close picker if the same language button is pressed again
//     if (showLanguagePicker && languagePickerType === type) {
//       setShowLanguagePicker(false);
//       return;
//     }

//     // Open picker for selected language type
//     setLanguagePickerType(type);
//     setShowLanguagePicker(true);
//   };

//   // Selects language for source or target
//   const handleSelectLanguage = (language: Language) => {
//     if (languagePickerType === "source") {
//       setSourceLanguage(language);
//     } else {
//       setTargetLanguage(language);
//     }

//     // Clear old translation after changing language
//     setTranslatedText("");
//     setIsCopied(false);
//     setIsSaved(false);
//     setShowLanguagePicker(false);
//   };

//   // Handles translate button press
//   const handleTranslate = async () => {
//     // Hide keyboard
//     Keyboard.dismiss();

//     // If input is empty, clear translation
//     if (!inputText.trim()) {
//       setTranslatedText("");
//       setIsCopied(false);
//       setIsSaved(false);
//       return;
//     }

//     try {
//       // Start loading
//       setIsLoading(true);
//       setIsCopied(false);
//       setIsSaved(false);

//       // Translate text using API service
//       const result = await translateText(
//         inputText,
//         sourceLanguage.code,
//         targetLanguage.code
//       );

//       // Save translated text from API response
//       setTranslatedText(result);

//       // Create new history item
//       const newTranslation: TranslationItem = {
//         id: Date.now().toString(),
//         sourceText: inputText,
//         translatedText: result,
//         sourceLanguage,
//         targetLanguage,
//         createdAt: new Date().toISOString(),
//       };

//       // Add successful translation to history
//       addToHistory(newTranslation);
//     } catch (error) {
//       // Show simple error text if request fails
//       setTranslatedText("Translation failed. Please try again.");
//     } finally {
//       // Stop loading
//       setIsLoading(false);
//     }
//   };

//   // Swaps source and target languages
//   const handleSwapLanguages = () => {
//     setSourceLanguage(targetLanguage);
//     setTargetLanguage(sourceLanguage);

//     // Clear old translation after changing languages
//     setTranslatedText("");
//     setIsCopied(false);
//     setIsSaved(false);
//     setShowLanguagePicker(false);
//   };

//   // Copies translated text to clipboard
//   const handleCopyTranslation = async () => {
//     if (!translatedText) {
//       return;
//     }

//     await Clipboard.setStringAsync(translatedText);

//     setIsCopied(true);

//     setTimeout(() => {
//       setIsCopied(false);
//     }, 1500);
//   };

//   // Saves current translation to global saved list
//   const handleSaveTranslation = () => {
//     if (!translatedText) {
//       return;
//     }

//     const savedTranslation: TranslationItem = {
//       id: Date.now().toString(),
//       sourceText: inputText,
//       translatedText,
//       sourceLanguage,
//       targetLanguage,
//       createdAt: new Date().toISOString(),
//     };

//     saveTranslation(savedTranslation);
//     setIsSaved(true);
//   };

//   return (
//     <View className="flex-1 bg-slate-50 px-6 pt-16">
//       {/* Screen title */}
//       <Text
//         className="text-3xl text-slate-900"
//         style={{ fontFamily: "Nunito_700Bold" }}
//       >
//         QuickTranslate
//       </Text>

//       {/* Language selector card */}
//       <View className="mt-8 flex-row items-center rounded-xl bg-white p-4">
//         {/* Source language button */}
//         <Pressable
//           onPress={() => openLanguagePicker("source")}
//           className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100"
//         >
//           <Text
//             className="text-base text-slate-900"
//             style={{ fontFamily: "Nunito_600SemiBold" }}
//           >
//             {sourceLanguage.name}
//           </Text>
//         </Pressable>

//         {/* Swap languages button */}
//         <Pressable
//           onPress={handleSwapLanguages}
//           className="mx-3 h-11 w-11 items-center justify-center rounded-xl bg-teal-500"
//         >
//           <Text
//             className="text-2xl text-white"
//             style={{ fontFamily: "Nunito_700Bold" }}
//           >
//             ⇄
//           </Text>
//         </Pressable>

//         {/* Target language button */}
//         <Pressable
//           onPress={() => openLanguagePicker("target")}
//           className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100"
//         >
//           <Text
//             className="text-base text-slate-900"
//             style={{ fontFamily: "Nunito_600SemiBold" }}
//           >
//             {targetLanguage.name}
//           </Text>
//         </Pressable>
//       </View>

//       {/* Language picker */}
//       {showLanguagePicker ? (
//         <View className="rounded-xl bg-white p-3">
//           {languages.map((language) => {
//             // Checks if this language is currently selected
//             const isSelected =
//               languagePickerType === "source"
//                 ? language.code === sourceLanguage.code
//                 : language.code === targetLanguage.code;

//             return (
//               <Pressable
//                 key={language.code}
//                 onPress={() => handleSelectLanguage(language)}
//                 className="flex-row items-center justify-between rounded-xl px-4 py-3"
//               >
//                 <Text
//                   className="text-base text-slate-900"
//                   style={{ fontFamily: "Nunito_600SemiBold" }}
//                 >
//                   {language.name}
//                 </Text>

//                 {/* Selected language checkmark */}
//                 {isSelected ? (
//                   <Text
//                     className="text-base text-teal-600"
//                     style={{ fontFamily: "Nunito_700Bold" }}
//                   >
//                     ✓
//                   </Text>
//                 ) : null}
//               </Pressable>
//             );
//           })}
//         </View>
//       ) : null}

//       {/* Input text card */}
//       <View className="mt-6 rounded-xl bg-white px-4 py-2">
//         {/* Input card header */}
//         <View className="flex-row items-center justify-between">
//           {/* Input language label */}
//           <Text
//             className="text-base text-slate-500"
//             style={{ fontFamily: "Nunito_400Regular" }}
//           >
//             {sourceLanguage.name}
//           </Text>

//           {/* Clear input button */}
//           {inputText.length > 0 ? (
//             <Pressable
//               onPress={() => {
//                 Keyboard.dismiss();
//                 setInputText("");
//                 setTranslatedText("");
//                 setIsCopied(false);
//                 setIsSaved(false);
//               }}
//               className="h-8 w-8 items-center justify-center rounded-xl bg-slate-100"
//             >
//               <MaterialCommunityIcons
//                 name="eraser"
//                 size={18}
//                 color="#0F766E"
//               />
//             </Pressable>
//           ) : null}
//         </View>

//         {/* Text input field */}
//         <TextInput
//           value={inputText}
//           onChangeText={setInputText}
//           placeholder="Enter text to translate..."
//           placeholderTextColor="#94A3B8"
//           multiline
//           maxLength={maxChars}
//           returnKeyType="done"
//           onSubmitEditing={Keyboard.dismiss}
//           blurOnSubmit
//           className="min-h-28 text-xl text-slate-900"
//           style={{ fontFamily: "Nunito_400Regular" }}
//         />

//         {/* Character counter */}
//         <Text
//           className="mt-2 text-right text-sm text-slate-500"
//           style={{ fontFamily: "Nunito_400Regular" }}
//         >
//           {inputText.length}/{maxChars}
//         </Text>
//       </View>

//       {/* Translate button */}
//       <Pressable
//         onPress={handleTranslate}
//         disabled={isLoading}
//         className={`mt-5 h-14 items-center justify-center rounded-xl ${
//           isLoading ? "bg-teal-500" : "bg-teal-600"
//         }`}
//       >
//         <Text
//           className="text-lg text-white"
//           style={{ fontFamily: "Nunito_700Bold" }}
//         >
//           {isLoading ? "Translating..." : "Translate"}
//         </Text>
//       </Pressable>

//       {/* Translation result card */}
//       <View className="mt-6 rounded-xl bg-white px-4 py-2">
//         {/* Result language label */}
//         <Text
//           className="text-base text-slate-500"
//           style={{ fontFamily: "Nunito_400Regular" }}
//         >
//           {targetLanguage.name}
//         </Text>

//         {/* Translated text */}
//         <Text
//           className="mt-2 min-h-28 text-xl"
//           style={{
//             fontFamily: "Nunito_400Regular",
//             color: translatedText ? "#0F172A" : "#94A3B8",
//           }}
//         >
//           {translatedText || "Translation will appear here"}
//         </Text>

//         {/* Result actions */}
//         {translatedText ? (
//           <View className="mt-3 flex-row items-center gap-3">
//             {/* Copy button */}
//             <Pressable
//               onPress={handleCopyTranslation}
//               className="flex-row items-center rounded-xl bg-slate-100 px-3 py-2"
//             >
//               <MaterialCommunityIcons
//                 name={isCopied ? "check" : "content-copy"}
//                 size={18}
//                 color="#0F766E"
//               />

//               <Text
//                 className="ml-2 text-sm text-teal-700"
//                 style={{ fontFamily: "Nunito_600SemiBold" }}
//               >
//                 {isCopied ? "Copied" : "Copy"}
//               </Text>
//             </Pressable>

//             {/* Save button */}
//             <Pressable
//               onPress={handleSaveTranslation}
//               className="flex-row items-center rounded-xl bg-slate-100 px-3 py-2"
//             >
//               <MaterialCommunityIcons
//                 name={isSaved ? "bookmark" : "bookmark-outline"}
//                 size={18}
//                 color="#0F766E"
//               />

//               <Text
//                 className="ml-2 text-sm text-teal-700"
//                 style={{ fontFamily: "Nunito_600SemiBold" }}
//               >
//                 {isSaved ? "Saved" : "Save"}
//               </Text>
//             </Pressable>
//           </View>
//         ) : null}
//       </View>
//     </View>
//   );
// }

import { useState } from "react";
import {
  Keyboard,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";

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

      {/* Language selector card */}
      <View className="mt-8 flex-row items-center rounded-xl bg-white p-4">
        {/* Source language button */}
        <Pressable
          onPress={() => openLanguagePicker("source")}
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
          onPress={handleSwapLanguages}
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
          onPress={() => openLanguagePicker("target")}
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

      {/* Language picker */}
      {showLanguagePicker ? (
        <View className="rounded-xl bg-white p-3">
          {languages.map((language) => {
            // Checks if this language is currently selected
            const isSelected =
              languagePickerType === "source"
                ? language.code === sourceLanguage.code
                : language.code === targetLanguage.code;

            return (
              <Pressable
                key={language.code}
                onPress={() => handleSelectLanguage(language)}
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
        </View>
      ) : null}

      {/* Input text card */}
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
              onPress={() => {
                Keyboard.dismiss();
                setInputText("");
                setTranslatedText("");
                setIsCopied(false);
                setIsSaved(false);
              }}
              className="h-8 w-8 items-center justify-center rounded-xl bg-slate-100"
            >
              <MaterialCommunityIcons
                name="eraser"
                size={18}
                color="#0F766E"
              />
            </Pressable>
          ) : null}
        </View>

        {/* Text input field */}
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder="Enter text to translate..."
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

      {/* Translate button */}
      <Pressable
        onPress={handleTranslate}
        disabled={isLoading}
        className={`mt-5 h-14 items-center justify-center rounded-xl ${
          isLoading ? "bg-teal-500" : "bg-teal-600"
        }`}
      >
        <Text
          className="text-lg text-white"
          style={{ fontFamily: "Nunito_700Bold" }}
        >
          {isLoading ? "Translating..." : "Translate"}
        </Text>
      </Pressable>

      {/* Translation result card */}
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
          {translatedText || "Translation will appear here"}
        </Text>

        {/* Result actions */}
        {translatedText ? (
          <View className="mt-3 flex-row items-center gap-3">
            {/* Copy button */}
            <Pressable
              onPress={handleCopyTranslation}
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
              onPress={handleSaveTranslation}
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
    </View>
  );
}