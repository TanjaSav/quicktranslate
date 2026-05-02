// Translates text using MyMemory Translation API
export async function translateText(
  text: string,
  sourceLanguageCode: string,
  targetLanguageCode: string
): Promise<string> {
  // Send request to translation API
  const response = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=${sourceLanguageCode}|${targetLanguageCode}`
  );

  // Convert API response to JSON
  const data = await response.json();

  // Check if API returned translated text
  if (!data?.responseData?.translatedText) {
    throw new Error("Translation response is invalid");
  }

  // Return only translated text
  return data.responseData.translatedText;
}