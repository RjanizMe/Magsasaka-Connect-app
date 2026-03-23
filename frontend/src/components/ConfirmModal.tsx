import { View, Text, Modal, TouchableOpacity } from "react-native";

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  destructive?: boolean;
};

export default function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  destructive = false,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      {/* Backdrop */}
      <TouchableOpacity
        className="flex-1 bg-black/50 items-center justify-center px-6"
        activeOpacity={1}
        onPress={onCancel}
      >
        <TouchableOpacity
          activeOpacity={1}
          className="bg-white rounded-2xl w-full overflow-hidden"
          style={{ maxWidth: 340 }}
        >
          <View className="px-6 pt-7 pb-5 items-center">
            <View
              className="w-16 h-16 rounded-full items-center justify-center mb-4"
              style={{ backgroundColor: destructive ? "#FEF2F2" : "#F0FDF4" }}
            >
              <Text style={{ fontSize: 32 }}>{destructive ? "🗑️" : "❓"}</Text>
            </View>
            <Text
              className="text-xl font-bold text-gray-900 text-center mb-2"
              style={{ fontFamily: "serif" }}
            >
              {title}
            </Text>
            <Text className="text-base text-gray-500 text-center leading-6">
              {message}
            </Text>
          </View>

          <View className="h-px bg-gray-100" />

          <View className="flex-row">
            <TouchableOpacity
              onPress={onCancel}
              activeOpacity={0.7}
              className="flex-1 items-center justify-center py-4"
              style={{ borderRightWidth: 1, borderRightColor: "#F3F4F6" }}
            >
              <Text className="text-base font-semibold text-gray-500">
                {cancelLabel}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onConfirm}
              activeOpacity={0.7}
              className="flex-1 items-center justify-center py-4"
            >
              <Text
                className="text-base font-bold"
                style={{ color: destructive ? "#DC2626" : "#166534" }}
              >
                {confirmLabel}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}
