import { Text, View } from "react-native";

export function SavedScreen() {
  return (
    <View className="flex-1 bg-slate-50 px-6 pt-16">
      {/* Screen title */}
      <Text
        className="text-3xl text-slate-900"
        style={{ fontFamily: "Nunito_700Bold" }}
      >
        Saved
      </Text>

      {/* Empty state */}
      <View className="flex-1 items-center justify-center">
        <Text
          className="text-lg text-slate-400"
          style={{ fontFamily: "Nunito_600SemiBold" }}
        >
          No saved translations yet
        </Text>
      </View>
    </View>
  );
}