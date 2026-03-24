import { View, Text, Modal, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import PrimaryButton from "./PrimaryButton";

type Props = {
  visible: boolean;
  onClose: () => void;
  farmerName?: string;
  farmName?: string;
  farmLoc?: string;
  phone?: string;
  produceFocus?: string;
};

export default function FarmerProfileModal({
  visible,
  onClose,
  farmerName = "Rodel Padilla",
  farmName = "Padilla Farm",
  farmLoc = "San Rafael, Bulacan",
  phone = "Not set",
  produceFocus = "Not set",
}: Props) {
  const initials = farmerName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const details = [
    ["Location", farmLoc],
    ["Mobile", phone],
    ["Produce focus", produceFocus],
    ["Member since", "March 2025"],
  ];

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity
        className="flex-1 bg-black/50"
        activeOpacity={1}
        onPress={onClose}
      />
      <View className="bg-white rounded-t-3xl px-5 pb-12 pt-3">
        {/* Handle */}
        <View className="w-12 h-1.5 bg-gray-300 rounded-full self-center mb-6" />

        {/* Identity */}
        <View
          className="flex-row items-center gap-4 pb-5 mb-5"
          style={{ borderBottomWidth: 1, borderBottomColor: "#F3F4F6" }}
        >
          <View
            className="w-16 h-16 rounded-full bg-amber-400 items-center justify-center"
            style={{ borderWidth: 4, borderColor: "#DCFCE7" }}
          >
            <Text className="text-xl font-bold text-gray-900">{initials}</Text>
          </View>
          <View className="flex-1">
            <Text
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "serif" }}
            >
              {farmerName}
            </Text>
            <Text className="text-sm text-gray-400 mt-1">
              {farmName} · {farmLoc}
            </Text>
            <View
              className="mt-2 self-start rounded-full px-3 py-1"
              style={{ backgroundColor: "#166534" }}
            >
              <Text className="text-white text-xs font-bold uppercase tracking-wide">
                Farmer
              </Text>
            </View>
          </View>
        </View>

        {/* Farm details */}
        <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
          Farm details
        </Text>
        {details.map(([label, value]) => (
          <View
            key={label}
            className="flex-row items-center justify-between py-4"
            style={{ borderBottomWidth: 1, borderBottomColor: "#F3F4F6" }}
          >
            <Text className="text-base font-semibold text-gray-900">
              {label}
            </Text>
            <Text className="text-base text-gray-400">{value}</Text>
          </View>
        ))}

        {/* Actions */}
        <View className="mt-5 gap-3">
          <PrimaryButton
            label="Edit farm profile"
            variant="ghost"
            onPress={() => {
              onClose();
              setTimeout(() => router.push("/farmer-setup/step-1"), 150);
            }}
          />
          <PrimaryButton
            label="Sign out"
            variant="danger"
            onPress={() => {
              onClose();
              setTimeout(() => router.replace("/"), 150);
            }}
          />
        </View>
      </View>
    </Modal>
  );
}
