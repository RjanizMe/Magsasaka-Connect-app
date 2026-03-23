import { View, Text, ScrollView } from "react-native";
import ScreenHeader from "../../src/components/ScreenHeader";
import StatusBadge, { STATUS_LABELS } from "../../src/components/StatusBadge";

const mockOrders = [
  { id: "MC-001", status: "pending", total: 60 },
  { id: "MC-002", status: "pending", total: 54 },
  { id: "MC-003", status: "confirmed", total: 120 },
  { id: "MC-004", status: "ready", total: 36 },
  { id: "MC-005", status: "completed", total: 48 },
];

const mockListings = [
  { id: 1, qty: 80 },
  { id: 2, qty: 60 },
  { id: 3, qty: 45 },
  { id: 4, qty: 20 },
];

const mockBuyers = [
  {
    initials: "MC",
    name: "Maria Cruz",
    loc: "Quezon City",
    orders: 3,
    total: 180,
  },
  {
    initials: "PR",
    name: "Pedro Reyes",
    loc: "Pasig City",
    orders: 2,
    total: 90,
  },
  {
    initials: "JC",
    name: "Juan dela Cruz",
    loc: "Marikina",
    orders: 1,
    total: 54,
  },
  {
    initials: "AS",
    name: "Ana Santos",
    loc: "Caloocan",
    orders: 1,
    total: 120,
  },
  {
    initials: "LG",
    name: "Liza Gomez",
    loc: "Las Piñas",
    orders: 2,
    total: 96,
  },
];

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
  const gmv = mockOrders.reduce((s, o) => s + o.total, 0);
  const totalOrders = mockOrders.length;
  const totalListings = mockListings.length;
  const stockRemaining = mockListings.reduce((s, l) => s + l.qty, 0);
  const totalBuyers = mockBuyers.length;
  const sortedBuyers = [...mockBuyers].sort((a, b) => b.total - a.total);

  const metrics = [
    { label: "Total orders", value: totalOrders, color: "#166534" },
    { label: "Active listings", value: totalListings, color: "#16A34A" },
    { label: "Stock remaining", value: stockRemaining, color: "#D97706" },
    { label: "Total buyers", value: totalBuyers, color: "#0369A1" },
  ];

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader title="Reports" />

      <ScrollView
        className="flex-1 px-5 pt-5"
        showsVerticalScrollIndicator={false}
      >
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
                style={{ fontFamily: "serif", fontSize: 34, color: m.color }}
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
              const count = mockOrders.filter((o) => o.status === s).length;
              const pct = Math.round((count / totalOrders) * 100);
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
          {sortedBuyers.map((u, idx) => (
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
                style={{ color: idx === 0 ? "#D97706" : "#9CA3AF", width: 24 }}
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
                  {u.initials}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-gray-900">
                  {u.name}
                </Text>
                <Text className="text-sm text-gray-400 mt-0.5">
                  {u.loc} · {u.orders} order{u.orders > 1 ? "s" : ""}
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
          ))}
        </View>

        {/* Recent activity */}
        <Text className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
          Recent activity
        </Text>
        <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-8">
          {[
            {
              title: "Kangkong listed",
              sub: "Padilla Farm · 2h ago",
              tag: "Listing",
              bg: "#DCFCE7",
              tc: "#166534",
            },
            {
              title: "Order #MC-001 placed",
              sub: "Maria Cruz → Padilla Farm",
              tag: "Order",
              bg: "#E0F2FE",
              tc: "#075985",
            },
            {
              title: "Reyes Organics registered",
              sub: "Pagsanjan, Laguna",
              tag: "Farm",
              bg: "#F3F4F6",
              tc: "#6B7280",
            },
            {
              title: "#MC-005 completed",
              sub: "Liza Gomez · ₱48",
              tag: "Done",
              bg: "#DCFCE7",
              tc: "#166534",
            },
          ].map((a, i) => (
            <View
              key={a.title}
              className="flex-row items-center justify-between px-5 py-4"
              style={{
                borderBottomWidth: i < 3 ? 1 : 0,
                borderBottomColor: "#F3F4F6",
              }}
            >
              <View className="flex-1 mr-3">
                <Text className="text-base font-semibold text-gray-900">
                  {a.title}
                </Text>
                <Text className="text-sm text-gray-400 mt-0.5">{a.sub}</Text>
              </View>
              <View
                className="rounded-lg px-3 py-1"
                style={{ backgroundColor: a.bg }}
              >
                <Text className="text-xs font-bold" style={{ color: a.tc }}>
                  {a.tag}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
