import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../src/context/AuthContext";
import ScreenHeader from "../../src/components/ScreenHeader";
import StatusBadge, { STATUS_LABELS } from "../../src/components/StatusBadge";
import { fetchMyOrdersAsFarmer } from "../../src/api/orders";
import { fetchAllListings } from "../../src/api/listings";

const STATUS_BAR_COLORS: Record<string, string> = {
  pending: "#D97706",
  confirmed: "#0369A1",
  ready: "#16A34A",
  completed: "#15803D",
};

function fmt(n: number) {
  if (n >= 1000000) return "₱" + (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return "₱" + (n / 1000).toFixed(1) + "K";
  return "₱" + n.toLocaleString();
}

export default function FarmerReports() {
  const { token } = useAuth();

  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["farmerOrders", token],
    queryFn: () => fetchMyOrdersAsFarmer(token!),
    enabled: !!token,
    select: (res) => res.data.data,
  });

  const { data: listingsData, isLoading: listingsLoading } = useQuery({
    queryKey: ["allListings", token],
    queryFn: () => fetchAllListings(token!),
    enabled: !!token,
    select: (res) => res.data.data,
  });

  const orders = ordersData ?? [];
  const listings = listingsData ?? [];
  const isLoading = ordersLoading || listingsLoading;

  const gmv = orders.reduce((s: number, o: any) => s + (o.total ?? 0), 0);
  const totalOrders = orders.length;
  const stockRemaining = listings.reduce(
    (s: number, l: any) => s + (l.quantity ?? 0),
    0,
  );

  // Build buyer leaderboard from orders
  const buyerMap: Record<
    string,
    { name: string; orders: number; total: number }
  > = {};
  orders.forEach((o: any) => {
    const buyerId = o.buyer?.data?.id;
    const buyerName = o.buyer?.data?.name ?? "Unknown";
    if (!buyerId) return;
    if (!buyerMap[buyerId]) {
      buyerMap[buyerId] = { name: buyerName, orders: 0, total: 0 };
    }
    buyerMap[buyerId].orders += 1;
    buyerMap[buyerId].total += o.total ?? 0;
  });
  const sortedBuyers = Object.values(buyerMap).sort(
    (a, b) => b.total - a.total,
  );

  const metrics = [
    { label: "Total orders", value: totalOrders, color: "#166534" },
    { label: "Active listings", value: listings.length, color: "#16A34A" },
    { label: "Stock remaining", value: stockRemaining, color: "#D97706" },
    { label: "Total buyers", value: sortedBuyers.length, color: "#0369A1" },
  ];

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader title="Reports" />

      <ScrollView
        className="flex-1 px-5 pt-5"
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <ActivityIndicator color="#166534" style={{ marginTop: 40 }} />
        ) : (
          <>
            {/* GMV Hero */}
            <View
              className="rounded-2xl p-5 mb-4 overflow-hidden"
              style={{ backgroundColor: "#166534" }}
            >
              <View
                style={{
                  position: "absolute",
                  width: 160,
                  height: 160,
                  borderRadius: 80,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  top: -40,
                  right: -40,
                }}
              />
              <Text className="text-white/75 text-sm font-bold uppercase tracking-widest mb-2">
                Total platform GMV
              </Text>
              <Text
                className="text-white font-bold mb-1"
                style={{ fontFamily: "serif", fontSize: 38 }}
              >
                {fmt(gmv)}
              </Text>
              <Text className="text-white/50 text-sm">
                ₱{gmv.toLocaleString()} across all orders
              </Text>
            </View>

            {/* 4 Metric cards */}
            <View className="flex-row flex-wrap gap-3 mb-5">
              {metrics.map((m) => (
                <View
                  key={m.label}
                  className="bg-white rounded-2xl p-5 border border-gray-100"
                  style={{ minWidth: "45%", flex: 1 }}
                >
                  <Text className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">
                    {m.label}
                  </Text>
                  <Text
                    className="font-bold"
                    style={{
                      fontFamily: "serif",
                      fontSize: 34,
                      color: m.color,
                    }}
                  >
                    {m.value}
                  </Text>
                </View>
              ))}
            </View>

            {/* Order breakdown */}
            <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
              Order breakdown
            </Text>
            <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-5">
              {(["pending", "confirmed", "ready", "completed"] as const).map(
                (s, i) => {
                  const count = orders.filter(
                    (o: any) => o.status === s,
                  ).length;
                  const pct =
                    totalOrders > 0
                      ? Math.round((count / totalOrders) * 100)
                      : 0;
                  return (
                    <View
                      key={s}
                      className="flex-row items-center gap-3 px-5 py-4"
                      style={{
                        borderBottomWidth: i < 3 ? 1 : 0,
                        borderBottomColor: "#F3F4F6",
                      }}
                    >
                      <View style={{ minWidth: 100 }}>
                        <StatusBadge status={s} />
                      </View>
                      <View className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <View
                          className="h-2 rounded-full"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: STATUS_BAR_COLORS[s],
                          }}
                        />
                      </View>
                      <Text className="text-base font-bold text-gray-900 w-6 text-right">
                        {count}
                      </Text>
                    </View>
                  );
                },
              )}
            </View>

            {/* Buyer leaderboard */}
            <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
              Buyer activity
            </Text>
            <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-8">
              {sortedBuyers.length === 0 ? (
                <View className="p-6 items-center">
                  <Text className="text-gray-400 text-sm">
                    No buyer data yet
                  </Text>
                </View>
              ) : (
                sortedBuyers.map((u, idx) => (
                  <View
                    key={u.name}
                    className="flex-row items-center px-5 py-4"
                    style={{
                      borderBottomWidth: idx < sortedBuyers.length - 1 ? 1 : 0,
                      borderBottomColor: "#F3F4F6",
                    }}
                  >
                    <Text
                      className="text-base font-bold mr-3"
                      style={{
                        color: idx === 0 ? "#D97706" : "#9CA3AF",
                        width: 24,
                      }}
                    >
                      {idx === 0 ? "🥇" : idx + 1}
                    </Text>
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{
                        backgroundColor: "#FEF3C7",
                        borderWidth: 2,
                        borderColor: "#D97706",
                      }}
                    >
                      <Text
                        className="text-sm font-bold"
                        style={{ color: "#D97706" }}
                      >
                        {u.name
                          .split(" ")
                          .map((w: string) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-gray-900">
                        {u.name}
                      </Text>
                      <Text className="text-sm text-gray-400 mt-0.5">
                        {u.orders} order{u.orders > 1 ? "s" : ""}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-base font-bold text-green-700">
                        {fmt(u.total)}
                      </Text>
                      <Text className="text-xs text-gray-400 font-semibold uppercase tracking-wide mt-0.5">
                        Spent
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
