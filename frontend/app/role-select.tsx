import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function RoleSelectScreen() {
  return (
    <View className="flex-1 bg-green-800">
      {/* Header */}
      <View className="items-center pt-20 pb-8 px-6">
        <Text
          className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-2"
          style={{ fontSize: 14 }}
        >
          Magsasaka Connect
        </Text>
        <Text
          className="text-white font-bold text-3xl text-center"
          style={{ fontFamily: "serif", fontSize: 28, letterSpacing: -0.5 }}
        >
          Who are you?
        </Text>
        <Text
          className="text-white/60 text-sm text-center mt-2"
          style={{ fontSize: 16 }}
        >
          Choose your role to get started
        </Text>
      </View>

      <View className="flex-1 bg-gray-50 rounded-t-3xl px-5 pt-8">
        <Text className="text-xl font-bold text-gray-400 uppercase tracking-widest mb-4">
          Sign in as
        </Text>

        {/* Farmer Card */}
        <TouchableOpacity
          className="bg-white rounded-2xl p-5 mb-3 flex-row items-center border border-gray-100 shadow-sm "
          onPress={() => router.push("./farmer-setup/step-1")}
          activeOpacity={0.7}
        >
          <View className="w-24 h-24 bg-green-800 rounded-xl items-center justify-center mr-4">
            <Text className="text-3xl">👨‍🌾</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-gray-900">Farmer</Text>
            <Text className="text-sm text-gray-500 mt-1 leading-5">
              List products, manage orders and set your prices
            </Text>
          </View>
          <MaterialIcons name="navigate-next" size={24} color="gray" />
        </TouchableOpacity>

        {/* Buyer Card */}
        <TouchableOpacity
          className="bg-white rounded-2xl p-5 flex-row items-center border border-gray-100 shadow-sm "
          onPress={() => router.push("./buyer/feed")}
          activeOpacity={0.7}
        >
          <View className="w-24 h-24 bg-amber-100 rounded-xl items-center justify-center mr-4">
            <Text className="text-3xl">🛒</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-gray-900">Buyer</Text>
            <Text className="text-sl text-gray-500 mt-1 leading-5 justify-start">
              Browse fresh local produce and order directly from farms
            </Text>
          </View>
          <MaterialIcons name="navigate-next" size={24} color="gray" />
        </TouchableOpacity>

        <Text className="text-xs text-gray-400 text-center mt-8 leading-6">
          Farmers include platform management tools.
        </Text>
      </View>
    </View>
  );
}
