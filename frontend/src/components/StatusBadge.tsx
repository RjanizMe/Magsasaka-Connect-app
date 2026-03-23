import { View, Text } from "react-native";

const STATUS_CONFIG: Record<string, { bg: string; text: string; dot: string }> =
  {
    pending: { bg: "#FEF3C7", text: "#92400E", dot: "#D97706" },
    confirmed: { bg: "#E0F2FE", text: "#075985", dot: "#0369A1" },
    ready: { bg: "#DCFCE7", text: "#166534", dot: "#16A34A" },
    completed: { bg: "#DCFCE7", text: "#065F46", dot: "#15803D" },
  };

export const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  ready: "Ready",
  completed: "Completed",
};

export default function StatusBadge({ status }: { status: string }) {
  const c = STATUS_CONFIG[status];
  if (!c) return null;
  return (
    <View
      className="flex-row items-center rounded-full px-3 py-1.5"
      style={{ backgroundColor: c.bg }}
    >
      <View
        className="w-2 h-2 rounded-full mr-1.5"
        style={{ backgroundColor: c.dot }}
      />
      <Text className="text-sm font-bold" style={{ color: c.text }}>
        {STATUS_LABELS[status]}
      </Text>
    </View>
  );
}
