import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useState } from "react";
import ScreenHeader from "../../src/components/ScreenHeader";
import StatusBadge from "../../src/components/StatusBadge";
import EmptyState from "../../src/components/EmptyState";
import PrimaryButton from "../../src/components/PrimaryButton";

const INITIAL_ORDERS = [
  {
    id: "MC-001",
    item: "Kangkong",
    emoji: "🥬",
    buyerName: "Maria Cruz",
    qty: 5,
    unit: "bundles",
    total: 60,
    status: "pending",
    date: "10 min ago",
    pref: "Farm pickup",
  },
  {
    id: "MC-002",
    item: "Sitaw",
    emoji: "🫘",
    buyerName: "Juan dela Cruz",
    qty: 3,
    unit: "bundles",
    total: 54,
    status: "pending",
    date: "1h ago",
    pref: "Farm pickup",
  },
  {
    id: "MC-003",
    item: "Kangkong",
    emoji: "🥬",
    buyerName: "Ana Santos",
    qty: 10,
    unit: "bundles",
    total: 120,
    status: "confirmed",
    date: "3h ago",
    pref: "Delivery",
  },
  {
    id: "MC-004",
    item: "Sitaw",
    emoji: "🫘",
    buyerName: "Pedro Reyes",
    qty: 2,
    unit: "bundles",
    total: 36,
    status: "ready",
    date: "5h ago",
    pref: "Farm pickup",
  },
  {
    id: "MC-005",
    item: "Kangkong",
    emoji: "🥬",
    buyerName: "Liza Gomez",
    qty: 4,
    unit: "bundles",
    total: 48,
    status: "completed",
    date: "Yesterday",
    pref: "Delivery",
  },
];

const NEXT_ACTION: Record<string, string> = {
  pending: "Confirm order",
  confirmed: "Mark ready",
  ready: "Mark complete",
};

const NEXT_STATUS: Record<string, string> = {
  pending: "confirmed",
  confirmed: "ready",
  ready: "completed",
};

const FILTERS = ["All", "Pending", "Confirmed", "Ready", "Completed"];

export default function FarmerOrders() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeFilter, setActiveFilter] = useState("All");

  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const filtered =
    activeFilter === "All"
      ? orders
      : orders.filter((o) => o.status === activeFilter.toLowerCase());

  const advance = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const next = NEXT_STATUS[o.status];
        return next ? { ...o, status: next } : o;
      }),
    );
  };

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader
        title="Incoming Orders"
        right={
          pendingCount > 0 ? (
            <View className="bg-amber-400 rounded-full px-3 py-1">
              <Text className="text-xs font-bold text-gray-900">
                {pendingCount} pending
              </Text>
            </View>
          ) : undefined
        }
      />

      {/* Filter pills */}
      <View className="bg-white px-5 pb-4 pt-3">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-2">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f;
              const count =
                f === "Pending" && pendingCount > 0 ? ` (${pendingCount})` : "";
              return (
                <TouchableOpacity
                  key={f}
                  onPress={() => setActiveFilter(f)}
                  className="rounded-full px-4 border"
                  style={{
                    paddingVertical: 10,
                    backgroundColor: isActive ? "#166534" : "#FFFFFF",
                    borderColor: isActive ? "#166534" : "#D6D3D1",
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    className="text-sm font-semibold"
                    style={{ color: isActive ? "#FFFFFF" : "#6B7280" }}
                  >
                    {f}
                    {count}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>

      <ScrollView
        className="flex-1 px-5 pt-4"
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <EmptyState
            emoji="📭"
            title={`No ${activeFilter.toLowerCase()} orders`}
            subtitle="Nothing here right now."
          />
        ) : (
          filtered.map((o) => (
            <View
              key={o.id}
              className="bg-white rounded-2xl border border-gray-100 mb-4 p-5"
            >
              <View className="flex-row items-start justify-between gap-3 mb-3">
                <View className="flex-row items-center gap-3 flex-1">
                  <Text style={{ fontSize: 32 }}>{o.emoji}</Text>
                  <View className="flex-1">
                    <Text className="text-base font-bold text-gray-900">
                      {o.item} × {o.qty} {o.unit}
                    </Text>
                    <Text className="text-sm text-gray-500 mt-1">
                      👤 {o.buyerName} · {o.pref}
                    </Text>
                  </View>
                </View>
                <StatusBadge status={o.status} />
              </View>

              <View
                className="pt-3 mb-3"
                style={{ borderTopWidth: 1, borderTopColor: "#F3F4F6" }}
              >
                <Text className="text-sm text-gray-400">
                  #{o.id} · ₱{o.total} · {o.date}
                </Text>
              </View>

              {o.status !== "completed" ? (
                <PrimaryButton
                  label={NEXT_ACTION[o.status]}
                  onPress={() => advance(o.id)}
                />
              ) : (
                <View
                  className="flex-row items-center gap-2 rounded-full px-4 py-2 self-start"
                  style={{ backgroundColor: "#F0FDF4" }}
                >
                  <Text className="text-green-700 font-bold text-sm">
                    ✓ Transaction complete
                  </Text>
                </View>
              )}
            </View>
          ))
        )}
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}
