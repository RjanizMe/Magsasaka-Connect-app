import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function BuyerTabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 100,
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E7E5E4",
          paddingTop: 10,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen
        name="feed"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center justify-center pt-1">
              <Feather
                name="shopping-bag"
                size={26}
                color={focused ? "#166534" : "#9CA3AF"}
              />
              <Text
                style={{
                  fontSize: 12,
                  marginTop: 3,
                  color: focused ? "#166534" : "#9CA3AF",
                  fontWeight: focused ? "700" : "500",
                }}
              >
                Browse
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="my-orders"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center justify-center pt-1">
              <Feather
                name="file-text"
                size={26}
                color={focused ? "#166534" : "#9CA3AF"}
              />
              <Text
                style={{
                  fontSize: 12,
                  marginTop: 3,
                  color: focused ? "#166534" : "#9CA3AF",
                  fontWeight: focused ? "700" : "500",
                }}
              >
                My Orders
              </Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
