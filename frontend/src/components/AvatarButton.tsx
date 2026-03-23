import { TouchableOpacity, Text } from "react-native";

type Props = {
  initials: string;
  onPress: () => void;
  bgColor?: string;
  textColor?: string;
};

export default function AvatarButton({
  initials,
  onPress,
  bgColor = "#FBBF24",
  textColor = "#111827",
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: bgColor,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: "#DCFCE7",
      }}
    >
      <Text style={{ fontSize: 15, fontWeight: "800", color: textColor }}>
        {initials}
      </Text>
    </TouchableOpacity>
  );
}
