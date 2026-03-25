import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import ScreenHeader from "../../src/components/ScreenHeader";
import PrimaryButton from "../../src/components/PrimaryButton";
import { useAuth, User } from "../../src/context/AuthContext";
import { registerFarmer } from "../../src/api/auth";

const CATEGORIES = [
  "Leafy vegetables",
  "Root crops",
  "Fruit vegetables",
  "Legumes",
  "Herbs",
  "Rice & grains",
  "Fruits",
];

export default function SetupStep3() {
  const params = useLocalSearchParams();
  const { login } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");

  const toggle = (cat: string) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const mutation = useMutation({
    mutationFn: () =>
      registerFarmer(
        params.name as string,
        params.phone as string,
        params.password as string,
        params.farmName as string,
        params.farmLoc as string,
        selected,
      ),
    onSuccess: async (response) => {
      const { jwt, user } = response.data;
      await login(
        {
          id: user.id,
          name: user.name,
          phone: user.username,
          role: "farmer",
          farmName: user.farmName ?? (params.farmName as string),
          farmLoc: user.farmLoc ?? (params.farmLoc as string),
          produceFocus: user.produceFocus ?? selected,
          username: user.username,
          email: user.email,
        } as User,
        jwt,
      );
      router.replace("/farmer/home");
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.error?.message ||
        "Registration failed. Please try again.";
      console.log(
        "REGISTRATION ERROR:",
        JSON.stringify(err?.response?.data, null, 2),
      );
      setError(msg);
    },
  });

  const handleFinish = () => {
    if (selected.length === 0) {
      setError("Please select at least one category.");
      return;
    }
    setError("");
    mutation.mutate();
  };

  return (
    <View className="flex-1 bg-white">
      <ScreenHeader title="Set up your farm" backLabel="Back" />
      <View className="h-1 bg-green-100">
        <View
          className="h-1 bg-green-700 rounded-r-full"
          style={{ width: "100%" }}
        />
      </View>
      <ScrollView className="flex-1 px-5 pt-6">
        <Text className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">
          Step 3 of 3
        </Text>
        <Text
          className="text-2xl font-bold text-gray-900 mb-1"
          style={{ fontFamily: "serif" }}
        >
          What do you grow?
        </Text>
        <Text className="text-base text-gray-500 mb-6 leading-6">
          Select all that apply. This helps buyers discover your farm.
        </Text>

        <View className="flex-row flex-wrap gap-3 mb-8">
          {CATEGORIES.map((cat) => {
            const on = selected.includes(cat);
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => toggle(cat)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: on ? "#166534" : "#E5E7EB",
                  backgroundColor: on ? "#F0FDF4" : "#FFFFFF",
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: on ? "#166534" : "#111827",
                  }}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Error message */}
        {error ? (
          <Text
            style={{
              color: "#DC2626",
              fontSize: 14,
              fontWeight: "600",
              marginBottom: 12,
            }}
          >
            {error}
          </Text>
        ) : null}

        {/* Finish button */}
        <PrimaryButton
          label={
            mutation.isPending ? "Setting up your farm..." : "Finish setup 🌾"
          }
          onPress={handleFinish}
          disabled={mutation.isPending}
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}
