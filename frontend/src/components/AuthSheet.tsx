import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMutation } from "@tanstack/react-query";
import FormInput from "./FormInput";
import PrimaryButton from "./PrimaryButton";
import { loginUser, registerBuyer } from "../api/auth";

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
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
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
    if (!password.trim() || password.length < 6) {
      e.password = "Password must be at least 6 characters";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const mutation = useMutation({
    mutationFn: async () => {
      if (mode === "register") {
        return registerBuyer(name, phone, password);
      } else {
        return loginUser(phone, password);
      }
    },
    onSuccess: (response) => {
      const { jwt, user } = response.data;
      onSuccess(
        { name: user.name || name, phone: user.username || phone },
        jwt,
      );
      reset();
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.error?.message ||
        "Something went wrong. Please try again.";
      setErrors({ general: msg });
    },
  });

  const handleSubmit = () => {
    if (!validate()) return;
    mutation.mutate();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity
        style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
        activeOpacity={1}
        onPress={onClose}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingTop: 12,
            paddingBottom: Math.max(insets.bottom, 24) + 8,
          }}
        >
          {/* Handle */}
          <View
            style={{
              width: 48,
              height: 6,
              borderRadius: 3,
              backgroundColor: "#D1D5DB",
              alignSelf: "center",
              marginBottom: 20,
            }}
          />

          {/* Mode toggle */}
          <View
            style={{
              flexDirection: "row",
              paddingHorizontal: 20,
              gap: 10,
              marginBottom: 24,
            }}
          >
            {(["register", "login"] as Mode[]).map((m) => (
              <TouchableOpacity
                key={m}
                onPress={() => switchMode(m)}
                style={{
                  flex: 1,
                  height: 52,
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: mode === m ? "#166534" : "#F3F4F6",
                  borderWidth: mode === m ? 0 : 1,
                  borderColor: "#E5E7EB",
                }}
                activeOpacity={0.8}
              >
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: mode === m ? "#FFFFFF" : "#6B7280",
                  }}
                >
                  {m === "register" ? "New account" : "Log in"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ paddingHorizontal: 20 }}>
            {/* Header */}
            <Text
              style={{
                fontFamily: "serif",
                fontSize: 22,
                fontWeight: "700",
                color: "#111827",
                marginBottom: 4,
              }}
            >
              {mode === "register" ? "Create your account" : "Welcome back"}
            </Text>
            <Text
              style={{
                fontSize: 15,
                color: "#6B7280",
                lineHeight: 22,
                marginBottom: 20,
              }}
            >
              {mode === "register"
                ? "Track your orders and come back anytime."
                : "Log in to see your orders and track deliveries."}
            </Text>

            {/* General error */}
            {errors.general && (
              <View
                style={{
                  backgroundColor: "#FEF2F2",
                  borderRadius: 12,
                  padding: 14,
                  marginBottom: 16,
                  borderWidth: 1,
                  borderColor: "#FECACA",
                }}
              >
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#DC2626" }}
                >
                  {errors.general}
                </Text>
              </View>
            )}

            <View
              style={{
                opacity: mode === "register" ? 1 : 0,
                pointerEvents: mode === "register" ? "auto" : "none",
              }}
            >
              <View pointerEvents={mode === "register" ? "auto" : "none"}>
                <FormInput
                  label="Full name"
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g. Maria Cruz"
                  error={mode === "register" ? errors.name : undefined}
                />
              </View>
            </View>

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
          </View>

          {/* Actions */}
          <View style={{ paddingHorizontal: 20, paddingTop: 8, gap: 12 }}>
            <PrimaryButton
              label={
                mutation.isPending
                  ? "Please wait..."
                  : mode === "register"
                    ? "Create account"
                    : "Log in"
              }
              variant="amber"
              onPress={handleSubmit}
              disabled={mutation.isPending}
            />
            <PrimaryButton label="Cancel" variant="ghost" onPress={onClose} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
