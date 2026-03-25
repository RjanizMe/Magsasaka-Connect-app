import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../src/context/AuthContext";
import ScreenHeader from "../../src/components/ScreenHeader";
import StatusBadge from "../../src/components/StatusBadge";
import EmptyState from "../../src/components/EmptyState";
import PrimaryButton from "../../src/components/PrimaryButton";
import { fetchMyOrdersAsFarmer, updateOrderStatus } from "../../src/api/orders";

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

const CATEGORY_EMOJI: Record<string, string> = {
  Leafy: "🥬",
  "Fruit veg": "🍅",
  "Root crop": "🥕",
  Legume: "🫘",
  Herb: "🌿",
  Other: "🌾",
};

export default function FarmerOrders() {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [activeFilter, setActiveFilter] = useState("All");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["farmerOrders", token],
    queryFn: () => fetchMyOrdersAsFarmer(token!),
    enabled: !!token,
    select: (res) => res.data.data,
  });

  const orders = data ?? [];
  const pendingCount = orders.filter((o: any) => o.status === "pending").length;
  const filtered =
    activeFilter === "All"
      ? orders
      : orders.filter((o: any) => o.status === activeFilter.toLowerCase());

  const advanceMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateOrderStatus(id, status, token!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["farmerOrders"] });
    },
  });

  const advance = (o: any) => {
    const next = NEXT_STATUS[o.status];
    if (!next) return;
    advanceMutation.mutate({ id: o.documentId, status: next });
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
        {isLoading ? (
          <ActivityIndicator color="#166534" style={{ marginTop: 40 }} />
        ) : isError ? (
          <EmptyState
            emoji="⚠️"
            title="Could not load orders"
            subtitle="Check your connection."
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            emoji="📭"
            title={`No ${activeFilter.toLowerCase()} orders`}
            subtitle="Nothing here right now."
          />
        ) : (
          filtered.map((o: any) => (
            <View
              key={o.id}
              className="bg-white rounded-2xl border border-gray-100 mb-4 p-5"
            >
              <View className="flex-row items-start justify-between gap-3 mb-3">
                <View className="flex-row items-center gap-3 flex-1">
                  <Text style={{ fontSize: 32 }}>
                    {CATEGORY_EMOJI[o.listing?.data?.category ?? ""] ?? "🌾"}
                  </Text>
                  <View className="flex-1">
                    <Text className="text-base font-bold text-gray-900">
                      {o.listing?.data?.name ?? "Item"} × {o.quantity}{" "}
                      {o.listing?.data?.unit ?? ""}
                    </Text>
                    <Text className="text-sm text-gray-500 mt-1">
                      👤 {o.buyer?.data?.name ?? "Buyer"} ·{" "}
                      {o.preference === "pickup" ? "Farm pickup" : "Delivery"}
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
                  #{o.id} · ₱{o.total} ·{" "}
                  {new Date(o.createdAt).toLocaleDateString("en-PH")}
                </Text>
                {o.preference === "delivery" && o.delivery_address && (
                  <Text className="text-sm text-gray-500 mt-1">
                    📍 {o.delivery_address}
                  </Text>
                )}
              </View>

              {o.status !== "completed" ? (
                <PrimaryButton
                  label={
                    advanceMutation.isPending
                      ? "Updating..."
                      : NEXT_ACTION[o.status]
                  }
                  onPress={() => advance(o)}
                  disabled={advanceMutation.isPending}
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
