// Translates text using MyMemory Translation API
export async function translateText(
  text: string,
  sourceLanguageCode: string,
  targetLanguageCode: string
): Promise<string> {
  const cleanText = text.trim();

  // Build query parameters safely
  const params = new URLSearchParams({
    q: cleanText,
    langpair: `${sourceLanguageCode}|${targetLanguageCode}`,
  });

  const url = `https://api.mymemory.translated.net/get?${params.toString()}`;

  // Debug logs
  console.log("Request URL:", url);
  console.log("Language codes:", {
    sourceLanguageCode,
    targetLanguageCode,
  });

  const response = await fetch(url);
  const data = await response.json();

  console.log("Translation API response:", data);

  if (!response.ok) {
    throw new Error("Translation request failed");
  }

  const translatedText = data?.responseData?.translatedText;

  if (!translatedText) {
    throw new Error("Translation response is invalid");
  }

  // Try to decode only if API returned encoded text
  try {
    return decodeURIComponent(translatedText);
  } catch {
    return translatedText;
  }
}