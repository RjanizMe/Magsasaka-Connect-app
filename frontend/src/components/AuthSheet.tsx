import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useState } from "react";
import FormInput from "./FormInput";
import PrimaryButton from "./PrimaryButton";

type Mode = "login" | "register";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSuccess: (user: { name: string; phone: string }, token: string) => void;
  initialMode?: Mode;
};

export default function AuthSheet({
  visible,
  onClose,
  onSuccess,
  initialMode = "register",
}: Props) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const reset = () => {
    setName("");
    setPhone("");
    setPassword("");
    setErrors({});
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    reset();
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (mode === "register" && !name.trim()) {
      e.name = "Full name is required";
    }
    if (!phone.trim()) e.phone = "Mobile number is required";
    if (!password.trim()) e.password = "Password is required";
    if (password.length < 6)
      e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // --- Strapi API calls will go here ---
      // simulate a successful auth
      await new Promise((r) => setTimeout(r, 800));
      onSuccess({ name: name || phone, phone }, "mock-jwt-token-" + Date.now());
      reset();
    } catch (err) {
      setErrors({ general: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity
        className="flex-1 bg-black/50"
        activeOpacity={1}
        onPress={onClose}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View className="bg-white rounded-t-3xl px-5 pb-10 pt-3">
          <View className="w-12 h-1.5 bg-gray-300 rounded-full self-center mb-6" />

          {/* Mode toggle */}
          <View className="flex-row bg-gray-100 rounded-xl p-1 mb-6">
            {(["register", "login"] as Mode[]).map((m) => (
              <TouchableOpacity
                key={m}
                onPress={() => switchMode(m)}
                className="flex-1 items-center justify-center rounded-lg py-2.5"
                style={{
                  backgroundColor: mode === m ? "#FFFFFF" : "transparent",
                }}
                activeOpacity={0.7}
              >
                <Text
                  className="text-base font-bold"
                  style={{ color: mode === m ? "#166534" : "#9CA3AF" }}
                >
                  {m === "register" ? "New account" : "Log in"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Header */}
          <Text
            className="text-2xl font-bold text-gray-900 mb-1"
            style={{ fontFamily: "serif" }}
          >
            {mode === "register" ? "Create your account" : "Welcome back"}
          </Text>
          <Text className="text-base text-gray-500 mb-6 leading-6">
            {mode === "register"
              ? "Your account lets you track orders and come back anytime."
              : "Log in to see your order history and track deliveries."}
          </Text>

          {/* General error */}
          {errors.general && (
            <View
              className="rounded-xl p-4 mb-4"
              style={{
                backgroundColor: "#FEF2F2",
                borderWidth: 1,
                borderColor: "#FECACA",
              }}
            >
              <Text className="text-sm font-semibold text-red-600">
                {errors.general}
              </Text>
            </View>
          )}

          {mode === "register" && (
            <FormInput
              label="Full name"
              value={name}
              onChangeText={setName}
              placeholder="e.g. Maria Cruz"
              error={errors.name}
            />
          )}
          <FormInput
            label="Mobile number"
            value={phone}
            onChangeText={setPhone}
            placeholder="09XX XXX XXXX"
            keyboardType="phone-pad"
            error={errors.phone}
          />
          <FormInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="At least 6 characters"
            secureTextEntry
            error={errors.password}
          />

          <PrimaryButton
            label={
              loading
                ? "Please wait..."
                : mode === "register"
                  ? "Create account & place order"
                  : "Log in"
            }
            variant="amber"
            onPress={handleSubmit}
            disabled={loading}
          />

          <View style={{ marginTop: 12 }}>
            <PrimaryButton label="Cancel" variant="ghost" onPress={onClose} />
          </View>

          <Text className="text-sm text-gray-400 text-center mt-4 leading-5">
            {mode === "register" ? "Already have an account? " : "New here? "}
            <Text
              className="text-green-700 font-bold"
              onPress={() =>
                switchMode(mode === "register" ? "login" : "register")
              }
            >
              {mode === "register" ? "Log in instead" : "Create one free"}
            </Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
