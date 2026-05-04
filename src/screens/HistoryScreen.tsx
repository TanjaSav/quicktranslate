import { ScrollView, Text, View, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTranslations } from "../store/TranslationContext";

export function HistoryScreen() {
  // Get translation history and delete function from global store
  const { history, deleteFromHistory } = useTranslations();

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
              {/* Card header */}
              <View className="flex-row items-center justify-between">
                {/* Language pair */}
                <Text
                  className="text-sm text-slate-500"
                  style={{ fontFamily: "Nunito_400Regular" }}
                >
                  {item.sourceLanguage.name} → {item.targetLanguage.name}
                </Text>

                {/* Delete button */}
                <Pressable
                  onPress={() => deleteFromHistory(item.id)}
                  className="h-8 w-8 items-center justify-center rounded-xl bg-slate-100"
                >
                  <MaterialCommunityIcons
                    name="trash-can-outline"
                    size={18}
                    color="#0f766e"
                  />
                </Pressable>
              </View>

              {/* Source text */}
              <Text
                className="mt-3 text-base text-slate-800"
                style={{ fontFamily: "Nunito_600SemiBold" }}
              >
                {item.sourceText}
              </Text>

              {/* Translated text */}
              <Text
                className="mt-2 text-base text-slate-900"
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