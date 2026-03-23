import { TouchableOpacity, Text } from "react-native";

type Variant = "green" | "amber" | "ghost" | "danger";

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: object;
};

const VARIANTS: Record<Variant, { bg: string; text: string; border: string }> =
  {
    green: { bg: "#166534", text: "#FFFFFF", border: "#166534" },
    amber: { bg: "#FBBF24", text: "#111827", border: "#FBBF24" },
    ghost: { bg: "#FFFFFF", text: "#374151", border: "#D1D5DB" },
    danger: { bg: "#FEF2F2", text: "#DC2626", border: "#FECACA" },
  };

export default function PrimaryButton({
  label,
  onPress,
  variant = "green",
  disabled = false,
  style,
}: Props) {
  const v = VARIANTS[variant];
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
      style={[
        {
          height: 56,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: disabled ? "#E5E7EB" : v.bg,
          borderWidth: 1.5,
          borderColor: disabled ? "#E5E7EB" : v.border,
          width: "100%",
          opacity: disabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: "700",
          color: disabled ? "#9CA3AF" : v.text,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
