import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import FarmerAuthSheet from "../src/components/FarmerAuthSheet";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function RoleSelectScreen() {
  const [farmerLoginVisible, setFarmerLoginVisible] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: "#166534" }}>
      {/* Header */}
      <View
        style={{
          alignItems: "center",
          paddingTop: 80,
          paddingBottom: 32,
          paddingHorizontal: 24,
        }}
      >
        <Text
          style={{
            color: "#FBBF24",
            fontSize: 12,
            fontWeight: "800",
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Magsasaka Connect
        </Text>
        <Text
          style={{
            color: "#FFFFFF",
            fontWeight: "700",
            fontSize: 28,
            textAlign: "center",
            fontFamily: "serif",
          }}
        >
          Who are you?
        </Text>
        <Text
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: 15,
            textAlign: "center",
            marginTop: 6,
          }}
        >
          Choose your role to get started
        </Text>
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: "#F9FAFB",
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          paddingHorizontal: 20,
          paddingTop: 28,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: "800",
            color: "#9CA3AF",
            textTransform: "uppercase",
            letterSpacing: 2,
            marginBottom: 16,
          }}
        >
          Sign in as
        </Text>

        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            borderWidth: 1,
            borderColor: "#F3F4F6",
            marginBottom: 12,
            overflow: "hidden",
          }}
        >
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 20,
              gap: 16,
            }}
            onPress={() => router.push("/farmer-setup/step-1")}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: "#166534",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 26 }}>👨‍🌾</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 16, fontWeight: "700", color: "#111827" }}
              >
                Farmer
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#6B7280",
                  marginTop: 2,
                  lineHeight: 20,
                }}
              >
                New here? Set up your farm account
              </Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color="#D1D5DB" />
          </TouchableOpacity>

          {/* Divider */}
          <View
            style={{
              height: 1,
              backgroundColor: "#F3F4F6",
              marginHorizontal: 20,
            }}
          />

          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 20,
              paddingVertical: 14,
              gap: 16,
            }}
            onPress={() => setFarmerLoginVisible(true)}
            activeOpacity={0.7}
          >
            <View style={{ width: 56, alignItems: "center" }}>
              <Text style={{ fontSize: 20 }}>🔑</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 15, fontWeight: "600", color: "#166534" }}
              >
                Already have a farm account?
              </Text>
              <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 1 }}>
                Log in to your existing account
              </Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color="#D1D5DB" />
          </TouchableOpacity>
        </View>

        {/* Buyer card */}
        <TouchableOpacity
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            borderWidth: 1,
            borderColor: "#F3F4F6",
            flexDirection: "row",
            alignItems: "center",
            padding: 20,
            gap: 16,
          }}
          onPress={() => router.push("/buyer/feed")}
          activeOpacity={0.7}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: "#FEF3C7",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 26 }}>🛒</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: "#111827" }}>
              Buyer
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#6B7280",
                marginTop: 2,
                lineHeight: 20,
              }}
            >
              Browse fresh local produce and order directly from farms
            </Text>
          </View>
          <MaterialIcons name="chevron-right" size={22} color="#D1D5DB" />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 14,
            color: "#9CA3AF",
            textAlign: "center",
            marginTop: 28,
            lineHeight: 20,
          }}
        >
          🔒 No login required to browse.{"\n"}
          Your account is created when you place your first order.
        </Text>
      </View>

      <FarmerAuthSheet
        visible={farmerLoginVisible}
        onClose={() => setFarmerLoginVisible(false)}
        onSuccess={() => {
          setFarmerLoginVisible(false);
          router.replace("/farmer/home");
        }}
      />
    </View>
  );
}
