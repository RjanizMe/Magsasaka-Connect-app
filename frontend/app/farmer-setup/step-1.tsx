import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import ScreenHeader from "../../src/components/ScreenHeader";
import FormInput from "../../src/components/FormInput";
import PrimaryButton from "../../src/components/PrimaryButton";

export default function SetupStep1() {
  const [name, setName] = useState("");
  const [farmName, setFarmName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!farmName.trim()) e.farmName = "Farm name is required";
    if (!phone.trim()) e.phone = "Mobile number is required";
    if (!password.trim() || password.length < 6)
      e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    router.push({
      pathname: "/farmer-setup/step-2",
      params: { name, farmName, phone, password }, // ← password added
    });
  };

  return (
    <View className="flex-1 bg-white">
      <ScreenHeader title="Set up your farm" backLabel="Back" />
      <View className="h-1 bg-green-100">
        <View
          className="h-1 bg-green-700 rounded-r-full"
          style={{ width: "33%" }}
        />
      </View>
      <ScrollView className="flex-1 px-5 pt-6">
        <Text className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">
          Step 1 of 3
        </Text>
        <Text
          className="text-2xl font-bold text-gray-900 mb-1"
          style={{ fontFamily: "serif" }}
        >
          Tell us about yourself
        </Text>
        <Text className="text-base text-gray-500 mb-6 leading-6">
          This info will appear on your listings so buyers know who they're
          buying from.
        </Text>

        <View
          className="rounded-2xl p-4 mb-6 flex-row items-center gap-3"
          style={{
            backgroundColor: "#F0FDF4",
            borderWidth: 1.5,
            borderColor: "#DCFCE7",
          }}
        >
          <Text className="text-3xl">👨‍🌾</Text>
          <View className="flex-1">
            <Text className="text-sm font-bold text-green-700">
              Farmer account
            </Text>
            <Text className="text-sm text-gray-500 mt-1 leading-5">
              You'll also have access to platform management tools once set up.
            </Text>
          </View>
        </View>

        <FormInput
          label="Your full name"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Rodel Padilla"
          error={errors.name}
        />
        <FormInput
          label="Farm name"
          value={farmName}
          onChangeText={setFarmName}
          placeholder="e.g. Padilla Farm"
          error={errors.farmName}
        />
        <FormInput
          label="Mobile number"
          value={phone}
          onChangeText={setPhone}
          placeholder="09XX XXX XXXX"
          keyboardType="phone-pad"
          error={errors.phone}
          hint="Buyers may use this to coordinate pickup or delivery"
        />
        {/* Password added here */}
        <FormInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="At least 6 characters"
          secureTextEntry
          error={errors.password}
        />

        <PrimaryButton label="Continue →" onPress={handleNext} />
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}
