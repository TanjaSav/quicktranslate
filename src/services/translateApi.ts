// // Translates text using MyMemory Translation API
// export async function translateText(
//   text: string,
//   sourceLanguageCode: string,
//   targetLanguageCode: string
// ): Promise<string> {
//   const cleanText = text.trim();

//   // Build query parameters safely
//   const params = new URLSearchParams({
//     q: cleanText,
//     langpair: `${sourceLanguageCode}|${targetLanguageCode}`,
//   });

//   const url = `https://api.mymemory.translated.net/get?${params.toString()}`;

//   // Debug logs
//   console.log("Request URL:", url);
//   console.log("Language codes:", {
//     sourceLanguageCode,
//     targetLanguageCode,
//   });

//   const response = await fetch(url);
//   const data = await response.json();

//   console.log("Translation API response:", data);

//   if (!response.ok) {
//     throw new Error("Translation request failed");
//   }

//   const translatedText = data?.responseData?.translatedText;

//   if (!translatedText) {
//     throw new Error("Translation response is invalid");
//   }

//   // Try to decode only if API returned encoded text
//   try {
//     return decodeURIComponent(translatedText);
//   } catch {
//     return translatedText;
//   }
// }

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

  // MyMemory sometimes returns a bad value in responseData.translatedText.
  // So we first try to get the best translation from matches.
  const bestMatch = data?.matches?.find((match: any) => {
    const source = String(match.source || "").toLowerCase();
    const target = String(match.target || "").toLowerCase();

    return (
      source.startsWith(sourceLanguageCode.toLowerCase()) &&
      target.startsWith(targetLanguageCode.toLowerCase()) &&
      match.translation
    );
  });

  const translatedText =
    bestMatch?.translation || data?.responseData?.translatedText;

  if (!translatedText) {
    throw new Error("Translation response is invalid");
  }

  // Decode text if API returns URL-encoded characters
  try {
    return decodeURIComponent(translatedText);
  } catch {
    return translatedText;
  }
}