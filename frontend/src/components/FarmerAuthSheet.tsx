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
import { useAuth, User } from "../context/AuthContext";
import { loginUser } from "../api/auth";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export default function FarmerAuthSheet({
  visible,
  onClose,
  onSuccess,
}: Props) {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const reset = () => {
    setPhone("");
    setPassword("");
    setErrors({});
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!phone.trim()) e.phone = "Mobile number is required";
    if (!password.trim()) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const mutation = useMutation({
    mutationFn: () => loginUser(phone, password),
    onSuccess: async (response) => {
      const { jwt, user } = response.data;
      await login(
        {
          id: user.id,
          name: user.name,
          phone: user.username,
          role: "farmer",
          farmName: user.farmName ?? "",
          farmLoc: user.farmLoc ?? "",
          produceFocus: user.produceFocus ?? [],
          username: user.username,
          email: user.email,
        } as User,
        jwt,
      );
      reset();
      onSuccess();
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.error?.message ||
        "Invalid credentials. Please try again.";
      setErrors({ general: msg });
    },
  });

  const handleLogin = () => {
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
            paddingHorizontal: 20,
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

          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 14,
              marginBottom: 20,
              paddingBottom: 20,
              borderBottomWidth: 1,
              borderBottomColor: "#F3F4F6",
            }}
          >
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                backgroundColor: "#166534",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 26 }}>👨‍🌾</Text>
            </View>
            <View>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: "#111827",
                  fontFamily: "serif",
                }}
              >
                Farmer login
              </Text>
              <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 2 }}>
                Welcome back to your farm
              </Text>
            </View>
          </View>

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
            placeholder="Your password"
            secureTextEntry
            error={errors.password}
          />

          <View style={{ gap: 12, marginTop: 8 }}>
            <PrimaryButton
              label={mutation.isPending ? "Logging in..." : "Log in to my farm"}
              onPress={handleLogin}
              disabled={mutation.isPending}
            />
            <PrimaryButton
              label="Cancel"
              variant="ghost"
              onPress={() => {
                reset();
                onClose();
              }}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
