import { Pressable, Text } from "react-native";

type TranslateButtonProps = {
  isLoading: boolean;
  onPress: () => void;
};

export function TranslateButton({ isLoading, onPress }: TranslateButtonProps) {
  return (
    <Pressable
      onPress={onPress}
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
  );
}