import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function SetupStep2() {
  const params = useLocalSearchParams();
  const [location, setLocation] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!location.trim()) e.location = "Location is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    router.push({
      pathname: "/farmer-setup/step-3",
      params: { ...params, location },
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
          style={{ width: "66%" }}
        />
      </View>

      <ScrollView className="flex-1 px-5 pt-6">
        <Text className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">
          Step 2 of 3
        </Text>
        <Text
          className="text-2xl font-bold text-gray-900 mb-1"
          style={{ fontFamily: "serif" }}
        >
          Where is your farm?
        </Text>
        <Text className="text-sm text-gray-500 mb-6 leading-5">
          Buyers use this to find farms near them and plan pickups.
        </Text>

        {/* Location input */}
        <View className="mb-5">
          <Text className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Province / City
          </Text>
          <TextInput
            className="border border-gray-300 rounded-xl px-4 text-base text-gray-900 bg-white"
            style={{ height: 52 }}
            placeholder="e.g. Daet, Camarines Norte"
            placeholderTextColor="#9CA3AF"
            value={location}
            onChangeText={setLocation}
          />
          {errors.location && (
            <Text className="text-red-500 text-xs mt-1 font-semibold">
              {errors.location}
            </Text>
          )}
        </View>

        {/* Map placeholder */}
        <View className="mb-8">
          <Text className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Farm location pin
          </Text>
          <TouchableOpacity
            className="w-full h-28 bg-blue-50 rounded-xl border border-gray-200 items-center justify-center"
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <Text className="text-3xl mb-1">📍</Text>
            <Text className="text-sm font-bold text-green-700">
              Tap to drop your farm pin
            </Text>
            <Text className="text-xs text-gray-400 mt-1">
              Google Maps API · Shown on all your listings
            </Text>
          </TouchableOpacity>
          <Text className="text-xs text-gray-400 mt-2">
            This pin will appear on every listing you publish
          </Text>
        </View>

        {/* Farm photo placeholder */}
        <View className="mb-8">
          <Text className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Farm photo{" "}
            <Text className="text-gray-400 font-normal normal-case">
              (optional)
            </Text>
          </Text>
          <TouchableOpacity
            className="w-full h-24 border-2 border-dashed border-gray-300 rounded-xl items-center justify-center bg-gray-50"
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <Text className="text-2xl mb-1">🌾</Text>
            <Text className="text-sm font-semibold text-gray-600">
              Add a photo of your farm
            </Text>
            <Text className="text-xs text-gray-400">JPG or PNG</Text>
          </TouchableOpacity>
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
