import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import ScreenHeader from "../../src/components/ScreenHeader";
import AvatarButton from "../../src/components/AvatarButton";
import StatusBadge from "../../src/components/StatusBadge";
import PrimaryButton from "../../src/components/PrimaryButton";
import FarmerProfileModal from "../../src/components/FarmerProfileModal";

const FARMER_NAME = "Rodel Padilla";
const FARM_NAME = "Padilla Farm";
const FARM_LOC = "San Rafael, Bulacan";
const INITIALS = "RP";

const mockOrders = [
  {
    id: "MC-001",
    item: "Kangkong",
    emoji: "🥬",
    buyerName: "Maria Cruz",
    qty: 5,
    status: "pending",
    date: "10 min ago",
  },
  {
    id: "MC-002",
    item: "Sitaw",
    emoji: "🫘",
    buyerName: "Juan dela Cruz",
    qty: 3,
    status: "pending",
    date: "1h ago",
  },
  {
    id: "MC-003",
    item: "Kangkong",
    emoji: "🥬",
    buyerName: "Ana Santos",
    qty: 10,
    status: "confirmed",
    date: "3h ago",
  },
  {
    id: "MC-004",
    item: "Sitaw",
    emoji: "🫘",
    buyerName: "Pedro Reyes",
    qty: 2,
    status: "ready",
    date: "5h ago",
  },
];

function fmt(n: number) {
  if (n >= 1000000) return "₱" + (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return "₱" + (n / 1000).toFixed(1) + "K";
  return "₱" + n.toLocaleString();
}

export default function FarmerHome() {
  const [profileVisible, setProfileVisible] = useState(false);
  const pendingCount = mockOrders.filter((o) => o.status === "pending").length;
  const weekEarnings = 258;

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader
        title="My Farm"
        right={
          <AvatarButton
            initials={INITIALS}
            onPress={() => setProfileVisible(true)}
          />
        }
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Greeting header */}
        <View className="bg-green-800 px-5 pt-6 pb-7">
          <Text className="text-white/75 text-base mb-1">Good morning 👋</Text>
          <Text
            className="text-white font-bold text-3xl"
            style={{ fontFamily: "serif" }}
          >
            {FARMER_NAME}
          </Text>
          <Text className="text-white/75 text-base mt-1 mb-5">
            {FARM_NAME} · {FARM_LOC}
          </Text>

          {/* Stat pills */}
          <View className="flex-row gap-3 mb-4">
            <View
              className="flex-1 rounded-xl p-4 items-center"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.1)",
              }}
            >
              <Text className="text-amber-400 font-bold text-2xl">
                {pendingCount}
              </Text>
              <Text className="text-white/75 text-sm font-semibold uppercase tracking-wide mt-1">
                Pending orders
              </Text>
            </View>
            <View
              className="flex-1 rounded-xl p-4 items-center"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.1)",
              }}
            >
              <Text className="text-white font-bold text-2xl">2</Text>
              <Text className="text-white/75 text-sm font-semibold uppercase tracking-wide mt-1">
                Active listings
              </Text>
            </View>
          </View>

          {/* Earnings banner */}
          <View
            className="rounded-xl p-5 flex-row items-center justify-between"
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.15)",
            }}
          >
            <View>
              <Text className="text-white/75 text-sm font-bold uppercase tracking-widest mb-1">
                This week's earnings
              </Text>
              <Text
                className="text-amber-400 font-bold"
                style={{ fontFamily: "serif", fontSize: 34 }}
              >
                {fmt(weekEarnings)}
              </Text>
              {weekEarnings >= 1000 && (
                <Text className="text-white/50 text-sm mt-1">
                  ₱{weekEarnings.toLocaleString()} total
                </Text>
              )}
            </View>
            <Text style={{ fontSize: 40, opacity: 0.2 }}>📈</Text>
          </View>
        </View>

        <View className="px-5 pt-5">
          {/* Pending notice */}
          {pendingCount > 0 && (
            <View
              className="rounded-xl p-4 mb-4 flex-row items-center gap-3"
              style={{
                backgroundColor: "#FFFBEB",
                borderWidth: 1,
                borderColor: "#FDE68A",
              }}
            >
              <Text className="text-xl">📦</Text>
              <Text
                className="text-base font-semibold flex-1 leading-6"
                style={{ color: "#92400E" }}
              >
                {pendingCount} new orders need your confirmation
              </Text>
            </View>
          )}

          <PrimaryButton
            label="📦  View incoming orders"
            onPress={() => router.push("/farmer/orders")}
          />

          <View className="h-px bg-gray-200 my-5" />

          {/* Recent orders */}
          <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
            Recent orders
          </Text>
          <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-8">
            {mockOrders.slice(0, 4).map((o, i) => (
              <View
                key={o.id}
                className="flex-row items-center justify-between px-4 py-5"
                style={{
                  borderBottomWidth: i < 3 ? 1 : 0,
                  borderBottomColor: "#F3F4F6",
                }}
              >
                <View className="flex-row items-center gap-3">
                  <Text style={{ fontSize: 28 }}>{o.emoji}</Text>
                  <View>
                    <Text className="text-base font-semibold text-gray-900">
                      {o.item} × {o.qty}
                    </Text>
                    <Text className="text-sm text-gray-400 mt-1">
                      {o.buyerName} · {o.date}
                    </Text>
                  </View>
                </View>
                <StatusBadge status={o.status} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <FarmerProfileModal
        visible={profileVisible}
        onClose={() => setProfileVisible(false)}
        farmerName={FARMER_NAME}
        farmName={FARM_NAME}
        farmLoc={FARM_LOC}
      />
    </View>
  );
}
