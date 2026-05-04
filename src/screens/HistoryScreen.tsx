import { ScrollView, Text, View } from "react-native";

import { useTranslations } from "../store/TranslationContext";

export function HistoryScreen() {
  // Get translation history from global store
  const { history } = useTranslations();

  return (
    <View className="flex-1 bg-slate-50 px-6 pt-16">
      {/* Screen title */}
      <Text
        className="text-3xl text-slate-900"
        style={{ fontFamily: "Nunito_700Bold" }}
      >
        History
      </Text>

      {/* Empty state */}
      {history.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text
            className="text-lg text-slate-400"
            style={{ fontFamily: "Nunito_600SemiBold" }}
          >
            No translations yet
          </Text>
        </View>
      ) : (
        <ScrollView
          className="mt-8"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          {history.map((item) => (
            <View
              key={item.id}
              className="mb-4 rounded-xl bg-white px-4 py-3"
            >
              {/* Language pair */}
              <Text
                className="text-sm text-slate-500"
                style={{ fontFamily: "Nunito_400Regular" }}
              >
                {item.sourceLanguage.name} → {item.targetLanguage.name}
              </Text>

              {/* Source text */}
              <Text
                className="mt-3 text-base text-slate-900"
                style={{ fontFamily: "Nunito_600SemiBold" }}
              >
                {item.sourceText}
              </Text>

              {/* Translated text */}
              <Text
                className="mt-2 text-base text-teal-700"
                style={{ fontFamily: "Nunito_600SemiBold" }}
              >
                {item.translatedText}
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}