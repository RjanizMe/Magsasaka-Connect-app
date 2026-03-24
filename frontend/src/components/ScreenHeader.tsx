import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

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
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
        paddingTop: insets.top + 8,
        paddingBottom: 14,
        paddingHorizontal: 20,
      }}
    >
      <View
        style={{ flexDirection: "row", alignItems: "center", minHeight: 44 }}
      >
        {backLabel ? (
          <TouchableOpacity
            onPress={onBack ?? (() => router.back())}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              minHeight: 44,
              minWidth: 44,
              marginRight: 8,
            }}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 16, color: "#166534", fontWeight: "600" }}>
              <Ionicons name="chevron-back-sharp" size={24} color="green" />
            </Text>
            <Text style={{ fontSize: 16, color: "#166534", fontWeight: "600" }}>
              {backLabel}
            </Text>
          </TouchableOpacity>
        ) : null}

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: backLabel ? 16 : 24,
              fontWeight: "700",
              color: "#111827",

              textAlign: backLabel ? "center" : "left",
            }}
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>

        <View style={{ minWidth: 44, alignItems: "flex-end" }}>
          {right ?? null}
        </View>
      </View>
    </View>
  );
}
