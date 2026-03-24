import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import Fontisto from "@expo/vector-icons/Fontisto";
import Foundation from "@expo/vector-icons/Foundation";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

export default function FarmerTabLayout() {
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
        name="home"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center justify-center pt-1">
              <Feather
                name="home"
                size={26}
                color={focused ? "#166534" : "#9CA3AF"}
              />
              <Text
                style={{
                  fontSize: 10,
                  marginTop: 3,
                  color: focused ? "#166534" : "#9CA3AF",
                  fontWeight: focused ? "700" : "500",
                }}
              >
                Home
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center justify-center pt-1">
              <Feather
                name="box"
                size={26}
                color={focused ? "#166534" : "#9CA3AF"}
              />
              <Text
                style={{
                  fontSize: 10,
                  marginTop: 3,
                  color: focused ? "#166534" : "#9CA3AF",
                  fontWeight: focused ? "700" : "500",
                }}
              >
                Orders
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center justify-center pt-1">
              <FontAwesome6
                name="chart-line"
                size={24}
                color={focused ? "#166534" : "#9CA3AF"}
              />
              <Text
                style={{
                  fontSize: 10,
                  marginTop: 3,
                  color: focused ? "#166534" : "#9CA3AF",
                  fontWeight: focused ? "700" : "500",
                }}
              >
                Report
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="listings"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center justify-center pt-1">
              <Foundation
                name="list-bullet"
                size={26}
                color={focused ? "#166534" : "#9CA3AF"}
              />
              <Text
                style={{
                  fontSize: 9,
                  marginTop: 3,
                  color: focused ? "#166534" : "#9CA3AF",
                  fontWeight: focused ? "700" : "500",
                }}
              >
                Listing
              </Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
