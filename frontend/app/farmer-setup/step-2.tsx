import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import ScreenHeader from "../../src/components/ScreenHeader";
import FormInput from "../../src/components/FormInput";
import PrimaryButton from "../../src/components/PrimaryButton";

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
      <ScreenHeader title="Set up your farm" backLabel="Back" />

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
        <Text className="text-base text-gray-500 mb-6 leading-6">
          Buyers use this to find farms near them and plan pickups.
        </Text>

        <FormInput
          label="Province / City"
          value={location}
          onChangeText={setLocation}
          placeholder="e.g. San Rafael, Bulacan"
          error={errors.location}
        />

        {/* Map placeholder */}
        <View className="mb-5">
          <Text className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">
            Farm location pin
          </Text>
          <TouchableOpacity
            style={{
              height: 112,
              backgroundColor: "#EFF6FF",
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#DBEAFE",
              alignItems: "center",
              justifyContent: "center",
            }}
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
          <Text className="text-sm text-gray-400 mt-2">
            This pin will appear on every listing you publish
          </Text>
        </View>

        {/* Farm photo */}
        <View className="mb-8">
          <Text className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">
            Farm photo{" "}
            <Text className="text-gray-400 font-normal normal-case text-sm">
              (optional)
            </Text>
          </Text>
          <TouchableOpacity
            style={{
              height: 96,
              borderWidth: 2,
              borderStyle: "dashed",
              borderColor: "#D1D5DB",
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#F9FAFB",
            }}
            activeOpacity={0.7}
          >
            <Text className="text-2xl mb-1">🌾</Text>
            <Text className="text-sm font-semibold text-gray-600">
              Add a photo of your farm
            </Text>
            <Text className="text-xs text-gray-400">JPG or PNG</Text>
          </TouchableOpacity>
        </View>

        <PrimaryButton label="Continue →" onPress={handleNext} />
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}
