import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useAuth } from "../../src/context/AuthContext";
import ScreenHeader from "../../src/components/ScreenHeader";
import AvatarButton from "../../src/components/AvatarButton";
import StatusBadge from "../../src/components/StatusBadge";
import PrimaryButton from "../../src/components/PrimaryButton";
import FarmerProfileModal from "../../src/components/FarmerProfileModal";
import { fetchMyOrdersAsFarmer } from "../../src/api/orders";
import { fetchAllListings } from "../../src/api/listings";

function fmt(n: number) {
  if (n >= 1000000) return "₱" + (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return "₱" + (n / 1000).toFixed(1) + "K";
  return "₱" + n.toLocaleString();
}

const CATEGORY_EMOJI: Record<string, string> = {
  Leafy: "🥬",
  "Fruit veg": "🍅",
  "Root crop": "🥕",
  Legume: "🫘",
  Herb: "🌿",
  Other: "🌾",
};

export default function FarmerHome() {
  const { user, token, logout } = useAuth();
  const [profileVisible, setProfileVisible] = useState(false);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "F";

  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["farmerOrders", token],
    queryFn: () => fetchMyOrdersAsFarmer(token!),
    enabled: !!token,
    select: (res) => res.data.data,
  });

  const { data: listingsData, isLoading: listingsLoading } = useQuery({
    queryKey: ["myListings", token],
    queryFn: () => fetchAllListings(token!),
    enabled: !!token,
    select: (res) => res.data.data,
  });

  const orders = ordersData ?? [];
  const listings = listingsData ?? [];

  const pendingCount = orders.filter((o: any) => o.status === "pending").length;
  const activeListings = listings.length;
  const weekEarnings = orders
    .filter((o: any) => o.status === "completed")
    .reduce((sum: number, o: any) => sum + (o.total ?? 0), 0);
  const recentOrders = [...orders]
    .sort(
      (a: any, b: any) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 4);

  const isLoading = ordersLoading || listingsLoading;

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader
        title="My Farm"
        right={
          <AvatarButton
            initials={initials}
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
            {user?.name ?? "Farmer"}
          </Text>
          <Text className="text-white/75 text-base mt-1 mb-5">
            {user?.farmName ?? ""} · {user?.farmLoc ?? ""}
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
                {isLoading ? "-" : pendingCount}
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
              <Text className="text-white font-bold text-2xl">
                {isLoading ? "-" : activeListings}
              </Text>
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
                Total earnings
              </Text>
              <Text
                className="text-amber-400 font-bold"
                style={{ fontFamily: "serif", fontSize: 34 }}
              >
                {isLoading ? "-" : fmt(weekEarnings)}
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

          {isLoading ? (
            <ActivityIndicator color="#166534" style={{ marginTop: 20 }} />
          ) : recentOrders.length === 0 ? (
            <View className="bg-white rounded-2xl p-6 items-center mb-8">
              <Text style={{ fontSize: 32, marginBottom: 8 }}>📭</Text>
              <Text className="text-base font-semibold text-gray-500">
                No orders yet
              </Text>
            </View>
          ) : (
            <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-8">
              {recentOrders.map((o: any, i: number) => (
                <View
                  key={o.id}
                  className="flex-row items-center justify-between px-4 py-5"
                  style={{
                    borderBottomWidth: i < recentOrders.length - 1 ? 1 : 0,
                    borderBottomColor: "#F3F4F6",
                  }}
                >
                  <View className="flex-row items-center gap-3">
                    <Text style={{ fontSize: 28 }}>
                      {CATEGORY_EMOJI[o.listing?.data?.category ?? ""] ?? "🌾"}
                    </Text>
                    <View>
                      <Text className="text-base font-semibold text-gray-900">
                        {o.listing?.data?.name ?? "Item"} × {o.quantity}
                      </Text>
                      <Text className="text-sm text-gray-400 mt-1">
                        {o.buyer?.data?.name ?? "Buyer"} ·{" "}
                        {new Date(o.createdAt).toLocaleDateString("en-PH")}
                      </Text>
                    </View>
                  </View>
                  <StatusBadge status={o.status} />
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <FarmerProfileModal
        visible={profileVisible}
        onClose={() => setProfileVisible(false)}
        farmerName={user?.name ?? ""}
        farmName={user?.farmName ?? ""}
        farmLoc={user?.farmLoc ?? ""}
      />
    </View>
  );
}
