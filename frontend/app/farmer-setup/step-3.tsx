import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import ScreenHeader from "../../src/components/ScreenHeader";
import PrimaryButton from "../../src/components/PrimaryButton";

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
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (cat: string) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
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

        <PrimaryButton
          label="Finish setup 🌾"
          onPress={() => router.replace("/farmer/home")}
        />
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}
