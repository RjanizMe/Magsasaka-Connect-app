import { View, Text, TouchableOpacity } from "react-native";

type Props = {
  emoji: string;
  title: string;
  subtitle: string;
  buttonLabel?: string;
  buttonVariant?: "green" | "amber";
  onPress?: () => void;
};

export default function EmptyState({
  emoji,
  title,
  subtitle,
  buttonLabel,
  buttonVariant = "green",
  onPress,
}: Props) {
  const bg = buttonVariant === "amber" ? "#FBBF24" : "#166534";
  const textColor = buttonVariant === "amber" ? "#111827" : "#FFFFFF";

  return (
    <View className="items-center justify-center pt-20 px-6">
      <Text style={{ fontSize: 56 }}>{emoji}</Text>
      <Text
        className="text-xl font-bold text-gray-700 mt-4 text-center"
        style={{ fontFamily: "serif" }}
      >
        {title}
      </Text>
      <Text className="text-base text-gray-400 mt-2 text-center leading-7">
        {subtitle}
      </Text>
      {buttonLabel && onPress && (
        <TouchableOpacity
          style={{
            height: 56,
            borderRadius: 12,
            paddingHorizontal: 32,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: bg,
            marginTop: 24,
          }}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <Text style={{ fontSize: 16, fontWeight: "700", color: textColor }}>
            {buttonLabel}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
