import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

type Props = {
  title: string;
  backLabel?: string;
  onBack?: () => void;
  right?: React.ReactNode;
};

export default function ScreenHeader({
  title,
  backLabel,
  onBack,
  right,
}: Props) {
  return (
    <View
      className="bg-white border-b border-gray-100"
      style={{ paddingTop: 56, paddingBottom: 16, paddingHorizontal: 20 }}
    >
      <View className="flex-row items-center justify-between">
        {backLabel ? (
          <TouchableOpacity
            onPress={onBack ?? (() => router.back())}
            style={{ minWidth: 44, minHeight: 44, justifyContent: "center" }}
          >
            <Text className="text-base font-semibold text-green-700">
              ← {backLabel}
            </Text>
          </TouchableOpacity>
        ) : (
          <Text className="text-lg font-bold text-gray-900">{title}</Text>
        )}

        {backLabel && (
          <Text
            className="text-base font-bold text-gray-900 absolute left-0 right-0 text-center"
            style={{ pointerEvents: "none" } as any}
          >
            {title}
          </Text>
        )}

        <View style={{ minWidth: 44, alignItems: "flex-end" }}>
          {right ?? null}
        </View>
      </View>
    </View>
  );
}
