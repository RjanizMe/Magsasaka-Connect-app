import { View, Text, Modal, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import PrimaryButton from "./PrimaryButton";

type Props = {
  visible: boolean;
  onClose: () => void;
  name?: string;
  phone?: string;
  address?: string;
  ordersCount?: number;
  onEditContact?: () => void;
  onSignOut?: () => void;
};

export default function BuyerProfileModal({
  visible,
  onClose,
  name = "Guest Buyer",
  phone,
  address,
  ordersCount = 0,
  onEditContact,
  onSignOut,
}: Props) {
  const initials =
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "GB";

  const isSet = !!phone;

  const details = [
    ["Full name", name],
    ["Mobile number", phone || "Not set"],
    ["Delivery address", address || "Not set"],
    ["Orders placed", String(ordersCount)],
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
        <View className="flex-row items-center gap-4 pb-5 border-b border-gray-100 mb-5">
          <View
            className="w-16 h-16 rounded-full items-center justify-center"
            style={{
              backgroundColor: "#16A34A",
              borderWidth: 2,
              borderColor: "#DCFCE7",
            }}
          >
            <Text className="text-xl font-bold text-white">{initials}</Text>
          </View>
          <View className="flex-1">
            <Text
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "serif" }}
            >
              {name}
            </Text>
            <Text className="text-sm text-gray-400 mt-1">
              {isSet ? phone : "Contact info not yet set"}
            </Text>
            <View
              className="mt-2 self-start rounded-full px-3 py-1"
              style={{
                backgroundColor: "#FEF3C7",
                borderWidth: 1,
                borderColor: "#FCD34D",
              }}
            >
              <Text
                className="text-xs font-bold uppercase tracking-wide"
                style={{ color: "#92400E" }}
              >
                Buyer
              </Text>
            </View>
          </View>
        </View>

        {/* Warning if no contact info */}
        {!isSet && (
          <View
            className="rounded-xl p-4 mb-4"
            style={{
              backgroundColor: "#FFFBEB",
              borderWidth: 1,
              borderColor: "#FDE68A",
            }}
          >
            <Text
              className="text-sm font-semibold"
              style={{ color: "#92400E" }}
            >
              ⚠️ Add your contact info before placing your first order.
            </Text>
          </View>
        )}

        {/* Contact details */}
        <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
          Contact details
        </Text>
        {details.map(([label, value]) => (
          <View
            key={label}
            className="flex-row items-center justify-between py-4 border-b border-gray-100"
          >
            <Text className="text-base font-semibold text-gray-900">
              {label}
            </Text>
            <Text className="text-base text-gray-400">{value}</Text>
          </View>
        ))}

        {/* Actions */}
        <View className="mt-5 gap-3">
          {onEditContact && (
            <PrimaryButton
              label="Edit contact info"
              variant="ghost"
              onPress={() => {
                onClose();
                setTimeout(() => onEditContact(), 150);
              }}
            />
          )}
          <PrimaryButton
            label="Sign out"
            variant="danger"
            onPress={() => {
              if (onSignOut) {
                onSignOut();
              } else {
                onClose();
                setTimeout(() => router.replace("/"), 150);
              }
            }}
          />
        </View>
      </View>
    </Modal>
  );
}
