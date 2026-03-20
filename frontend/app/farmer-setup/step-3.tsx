import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";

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

  const toggleCat = (cat: string) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const handleFinish = () => {
    router.replace("/farmer/home");
  };

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center px-5 pt-14 pb-3 border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()} className="mr-3">
          <Text className="text-green-600 text-base font-semibold">← Back</Text>
        </TouchableOpacity>
        <Text className="text-base font-bold text-gray-900">
          Set up your farm
        </Text>
      </View>

      {/* Progress bar */}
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
        <Text className="text-sm text-gray-500 mb-6 leading-5">
          Select all that apply. This helps buyers discover your farm.
        </Text>

        <View className="flex-row flex-wrap gap-3 mb-8">
          {CATEGORIES.map((cat) => {
            const isSelected = selected.includes(cat);
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => toggleCat(cat)}
                className="rounded-xl border-2 px-4 py-3"
                style={{
                  borderColor: isSelected ? "#166534" : "#E5E7EB",
                  backgroundColor: isSelected ? "#F0FDF4" : "#FFFFFF",
                }}
                activeOpacity={0.7}
              >
                <Text
                  className="text-sm font-bold"
                  style={{ color: isSelected ? "#166534" : "#111827" }}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          className="bg-green-800 rounded-xl items-center justify-center mb-10"
          style={{ height: 52 }}
          onPress={handleFinish}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-base">
            Finish setup 🌾
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
