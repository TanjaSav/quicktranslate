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
      className="mt-5 h-14 items-center justify-center rounded-xl"
      style={{
        backgroundColor: isLoading ? "#14B8A6" : "#0F766E",
        opacity: isLoading ? 0.85 : 1,
      }}
    >
      <Text
        className="text-lg"
        style={{
          fontFamily: "Nunito_700Bold",
          color: "#FFFFFF",
        }}
      >
        {isLoading ? "Translating..." : "Translate"}
      </Text>
    </Pressable>
  );
}