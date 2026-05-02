// import { useState } from "react";
// import { Pressable, Text, TextInput, View } from "react-native";

// export function TranslateScreen() {
//   // Stores the text that user types
//   const [inputText, setInputText] = useState("");

//   // Stores translated text
//   const [translatedText, setTranslatedText] = useState("");

//     // Stores selected source language
//   const [sourceLanguage, setSourceLanguage] = useState("English");

//   // Stores selected target language
//   const [targetLanguage, setTargetLanguage] = useState("Russian");

//   // Maximum number of characters allowed in the input
//   const maxChars = 500;

//   // Handles translate button press
//   const handleTranslate = async () => {
//   // If input is empty, clear translation
//   if (!inputText.trim()) {
//     setTranslatedText("");
//     return;
//   }

//   // Convert selected language names to API language codes
//   const sourceLanguageCode = sourceLanguage === "English" ? "en-GB" : "ru-RU";
//   const targetLanguageCode = targetLanguage === "Russian" ? "ru-RU" : "en-GB";

//     try {
//       // Send request to translation API
//       const response = await fetch(
//         `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
//           inputText
//         )}&langpair=${sourceLanguageCode}|${targetLanguageCode}`
//       );

//       // Convert API response to JSON
//       const data = await response.json();

//       // Save translated text from API response
//       setTranslatedText(data.responseData.translatedText);
//     } catch (error) {
//       // Show simple error text if request fails
//       setTranslatedText("Translation failed. Please try again.");
//     }
//   };

//   return (
//     <View className="flex-1 bg-slate-50 px-6 pt-16">
//       {/* Screen title */}
//       <Text
//         className="text-3xl text-slate-900"
//         style={{ fontFamily: "Nunito_700Bold" }}
//       >
//         Translate Text
//       </Text>
 
//       {/* Language selector card */}
//       <View className="mt-8 flex-row items-center rounded-xl bg-white p-4">
//         {/* Source language button */}
//         <Pressable className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100">
//           <Text
//             className="text-base text-slate-900"
//             style={{ fontFamily: "Nunito_600SemiBold" }}
//           >
//             {sourceLanguage}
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
//         <Pressable className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100">
//           <Text
//             className="text-base text-slate-900"
//             style={{ fontFamily: "Nunito_600SemiBold" }}
//           >
//             {targetLanguage}
//           </Text>
//         </Pressable>
//       </View>

//       {/* Input text card */}
//       <View className="mt-6 rounded-xl bg-white px-4 py-2">
//         {/* Input label */}
//         <Text
//           className="text-base text-slate-500"
//           style={{ fontFamily: "Nunito_400Regular" }}
//         >
//           {sourceLanguage}
//         </Text>

//         {/* Text input field */}
//         <TextInput
//           value={inputText}
//           onChangeText={setInputText}
//           placeholder="Enter text to translate..."
//           placeholderTextColor="#94A3B8"
//           multiline
//           maxLength={maxChars}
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
//         className="mt-5 h-14 items-center justify-center rounded-xl bg-teal-600"
//       >
//         <Text
//           className="text-lg text-white"
//           style={{ fontFamily: "Nunito_700Bold" }}
//         >
//           Translate
//         </Text>
//       </Pressable>

//       {/* Translation result card */}
//       <View className="mt-6 rounded-xl bg-white px-4 py-2">
//         {/* Result label */}
//         <Text
//           className="text-base text-slate-500"
//           style={{ fontFamily: "Nunito_400Regular" }}
//         >
//           {targetLanguage}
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
//       </View>
//     </View>
//   );
// }

import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export function TranslateScreen() {
  // Stores the text that user types
  const [inputText, setInputText] = useState("");

  // Stores translated text
  const [translatedText, setTranslatedText] = useState("");

  // Stores selected source language
  const [sourceLanguage, setSourceLanguage] = useState("English");

  // Stores selected target language
  const [targetLanguage, setTargetLanguage] = useState("Russian");

  // Shows loading state while translation request is running
  const [isLoading, setIsLoading] = useState(false);

  // Maximum number of characters allowed in the input
  const maxChars = 200;

  // Handles translate button press
  const handleTranslate = async () => {
    // If input is empty, clear translation
    if (!inputText.trim()) {
      setTranslatedText("");
      return;
    }

    // Convert selected language names to API language codes
    const sourceLanguageCode = sourceLanguage === "English" ? "en" : "ru";

    const targetLanguageCode = targetLanguage === "Russian" ? "ru" : "en";

    try {
      // Start loading
      setIsLoading(true);

      // Send request to translation API
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          inputText
        )}&langpair=${sourceLanguageCode}|${targetLanguageCode}`
      );

      // Convert API response to JSON
      const data = await response.json();

      // Save translated text from API response
      setTranslatedText(data.responseData.translatedText);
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
  };

  return (
    <View className="flex-1 bg-slate-50 px-6 pt-16">
      {/* Screen title */}
      <Text
        className="text-3xl text-slate-900"
        style={{ fontFamily: "Nunito_700Bold" }}
      >
        Translate Text
      </Text>

      {/* Language selector card */}
      <View className="mt-8 flex-row items-center rounded-xl bg-white p-4">
        {/* Source language button */}
        <Pressable className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100">
          <Text
            className="text-base text-slate-900"
            style={{ fontFamily: "Nunito_600SemiBold" }}
          >
            {sourceLanguage}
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
        <Pressable className="h-12 flex-1 items-center justify-center rounded-xl bg-slate-100">
          <Text
            className="text-base text-slate-900"
            style={{ fontFamily: "Nunito_600SemiBold" }}
          >
            {targetLanguage}
          </Text>
        </Pressable>
      </View>

      {/* Input text card */}
      <View className="mt-6 rounded-xl bg-white px-4 py-2">
        {/* Input language label */}
        <Text
          className="text-base text-slate-500"
          style={{ fontFamily: "Nunito_400Regular" }}
        >
          {sourceLanguage}
        </Text>

        {/* Text input field */}
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder="Enter text to translate..."
          placeholderTextColor="#94A3B8"
          multiline
          maxLength={maxChars}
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
          {isLoading ? "Translating" : "Translate"}
        </Text>
      </Pressable>

      {/* Translation result card */}
      <View className="mt-6 rounded-xl bg-white px-4 py-2">
        {/* Result language label */}
        <Text
          className="text-base text-slate-500"
          style={{ fontFamily: "Nunito_400Regular" }}
        >
          {targetLanguage}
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
      </View>
    </View>
  );
}