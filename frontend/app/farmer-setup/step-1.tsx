import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { useAuth } from "../../src/context/AuthContext";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function SetupStep1() {
  const [name, setName] = useState("");
  const [farmName, setFarmName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!farmName.trim()) e.farmName = "Farm name is required";
    if (!phone.trim()) e.phone = "Mobile number is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    router.push({
      pathname: "/farmer-setup/step-2",
      params: { name, farmName, phone },
    });
  };

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center px-5 pt-14 pb-3 border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()} className="mr-3">
          <Ionicons name="chevron-back-sharp" size={24} color="green" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-green-700">
          Set up your farm
        </Text>
      </View>

      {/* Progress bar */}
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
        <Text className="text-sm text-gray-500 mb-6 leading-5">
          This info will appear on your listings so buyers know who they're
          buying from.
        </Text>

        <View className="bg-green-50 border border-green-100 rounded-2xl p-4 mb-6 flex-row items-center gap-3">
          <Text className="text-3xl">👨‍🌾</Text>
          <View className="flex-1">
            <Text className="text-sm font-bold text-green-700">
              Farmer account
            </Text>
            <Text className="text-xs text-gray-500 mt-1 leading-4">
              You'll also have access to platform management tools once set up.
            </Text>
          </View>
        </View>

        <View className="mb-5">
          <Text className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Your full name
          </Text>
          <TextInput
            className="border border-gray-300 rounded-xl px-4 text-base text-gray-900 bg-white"
            style={{ height: 52 }}
            placeholder="e.g. Rodel Padilla"
            placeholderTextColor="#9CA3AF"
            value={name}
            onChangeText={setName}
          />
          {errors.name && (
            <Text className="text-red-500 text-xs mt-1 font-semibold">
              {errors.name}
            </Text>
          )}
        </View>

        <View className="mb-5">
          <Text className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Farm name
          </Text>
          <TextInput
            className="border border-gray-300 rounded-xl px-4 text-base text-gray-900 bg-white"
            style={{ height: 52 }}
            placeholder="e.g. Padilla Farm"
            placeholderTextColor="#9CA3AF"
            value={farmName}
            onChangeText={setFarmName}
          />
          {errors.farmName && (
            <Text className="text-red-500 text-xs mt-1 font-semibold">
              {errors.farmName}
            </Text>
          )}
        </View>

        <View className="mb-8">
          <Text className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Mobile number
          </Text>
          <TextInput
            className="border border-gray-300 rounded-xl px-4 text-base text-gray-900 bg-white"
            style={{ height: 52 }}
            placeholder="09XX XXX XXXX"
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          {errors.phone && (
            <Text className="text-red-500 text-xs mt-1 font-semibold">
              {errors.phone}
            </Text>
          )}
          <Text className="text-xs text-gray-400 mt-1">
            Buyers may use this to coordinate pickup or delivery
          </Text>
        </View>

        <TouchableOpacity
          className="bg-green-800 rounded-xl items-center justify-center mb-10"
          style={{ height: 52 }}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-base">Continue →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
