import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "../../src/context/AuthContext";
import ScreenHeader from "../../src/components/ScreenHeader";
import AvatarButton from "../../src/components/AvatarButton";
import EmptyState from "../../src/components/EmptyState";
import PrimaryButton from "../../src/components/PrimaryButton";
import FormInput from "../../src/components/FormInput";
import BuyerProfileModal from "../../src/components/BuyerProfileModal";
import AuthSheet from "../../src/components/AuthSheet";
import { fetchAllListings } from "../../src/api/listings";
import { createOrder } from "../../src/api/orders";

type Listing = {
  id: number;
  documentId: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  quantity: number;
  category: string;
  photo?: { url: string } | null;
  farmer?: {
    id: number;
    name: string;
    farmName: string;
    farmLoc: string;
  } | null;
  createdAt: string;
};

const CATEGORY_EMOJI: Record<string, string> = {
  Leafy: "🥬",
  "Fruit veg": "🍅",
  "Root crop": "🥕",
  Legume: "🫘",
  Herb: "🌿",
  Other: "🌾",
};

const CATEGORIES = [
  "All",
  "Leafy",
  "Fruit veg",
  "Legume",
  "Root crop",
  "Herb",
  "Other",
];

export default function BuyerFeed() {
  const { user, token, orders, logout, addOrder } = useAuth();
  const isLoggedIn = !!token && !!user;

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<Listing | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const [profileVisible, setProfile] = useState(false);
  const [authVisible, setAuthVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [qty, setQty] = useState(1);
  const [pref, setPref] = useState<"pickup" | "delivery">("pickup");
  const [deliveryAddr, setDeliveryAddr] = useState("");
  const [deliveryError, setDeliveryError] = useState("");
  const [lastOrderId, setLastOrderId] = useState("");

  // Fetch listings from Strapi
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["listings"],
    queryFn: () => fetchAllListings(token || undefined),
    select: (res) => res.data.data as Listing[],
  });

  const listings = data ?? [];

  // Place order mutation
  const orderMutation = useMutation({
    mutationFn: (orderData: object) => createOrder(orderData, token!),
    onSuccess: (res) => {
      const order = res.data.data;
      const newOrder = {
        id: String(order.id),
        item: selected!.name,
        emoji: CATEGORY_EMOJI[selected!.category] ?? "🌾",
        farm: selected!.farmer?.farmName ?? "Unknown Farm",
        qty,
        unit: selected!.unit,
        total: qty * selected!.price,
        status: "pending",
        date: "Just now",
        pref: pref === "pickup" ? "Farm pickup" : "Delivery",
      };
      addOrder(newOrder);
      setLastOrderId(String(order.id));
      setDetailVisible(false);
      setConfirmVisible(true);
    },
    onError: () => {
      setDeliveryError("Failed to place order. Please try again.");
    },
  });

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "GB";

  const shown = listings.filter((l) => {
    const matchCat = activeFilter === "All" || l.category === activeFilter;
    const matchSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      (l.farmer?.farmName ?? "").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openDetail = (l: Listing) => {
    setSelected(l);
    setQty(1);
    setPref("pickup");
    setDeliveryAddr("");
    setDeliveryError("");
    setDetailVisible(true);
  };

  const handlePlaceOrder = () => {
    if (!selected) return;
    if (pref === "delivery" && !deliveryAddr.trim()) {
      setDeliveryError("Please enter your delivery address");
      return;
    }
    setDeliveryError("");
    if (!isLoggedIn) {
      setAuthVisible(true);
      return;
    }
    doPlaceOrder();
  };

  const doPlaceOrder = () => {
    if (!selected) return;
    orderMutation.mutate({
      quantity: qty,
      total: qty * selected.price,
      status: "pending",
      preference: pref,
      delivery_address: pref === "delivery" ? deliveryAddr : null,
      listing: selected.id,
      buyer: user!.id,
    });
  };

  const handleAuthSuccess = () => {
    setAuthVisible(false);
    doPlaceOrder();
  };

  const lastOrder = orders.find((o) => o.id === lastOrderId);

  return (
    <View style={{ flex: 1, backgroundColor: "#F3F4F6" }}>
      <ScreenHeader
        title="Marketplace"
        right={
          <AvatarButton
            initials={initials}
            onPress={() => setProfile(true)}
            bgColor="#16A34A"
            textColor="#FFFFFF"
          />
        }
      />

      {/* Search + filters */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          paddingHorizontal: 20,
          paddingBottom: 16,
          paddingTop: 16,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#F3F4F6",
            borderRadius: 12,
            paddingHorizontal: 14,
            height: 48,
            marginBottom: 12,
          }}
        >
          <Text style={{ fontSize: 16, marginRight: 8 }}>🔍</Text>
          <TextInput
            style={{ flex: 1, fontSize: 16, color: "#111827" }}
            placeholder="Search produce, farms..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch("")}
              style={{ padding: 4 }}
            >
              <Text style={{ color: "#9CA3AF", fontSize: 16 }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setActiveFilter(c)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 9,
                  borderRadius: 999,
                  backgroundColor: activeFilter === c ? "#166534" : "#FFFFFF",
                  borderWidth: 1,
                  borderColor: activeFilter === c ? "#166534" : "#D6D3D1",
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: activeFilter === c ? "#FFFFFF" : "#6B7280",
                  }}
                >
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Listings */}
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 20, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Loading state */}
        {isLoading && (
          <View style={{ alignItems: "center", paddingTop: 60 }}>
            <ActivityIndicator size="large" color="#166534" />
            <Text style={{ color: "#6B7280", marginTop: 12, fontSize: 15 }}>
              Loading fresh produce...
            </Text>
          </View>
        )}

        {/* Error state */}
        {isError && (
          <EmptyState
            emoji="⚠️"
            title="Could not load listings"
            subtitle="Check your connection and try again."
          />
        )}

        {/* Empty state */}
        {!isLoading && !isError && shown.length === 0 && (
          <EmptyState
            emoji="🔍"
            title="Nothing found"
            subtitle="Try a different category or search term."
          />
        )}

        {/* Listings */}
        {!isLoading &&
          shown.map((l) => (
            <TouchableOpacity
              key={l.id}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                borderWidth: 1,
                borderColor: "#F3F4F6",
                marginBottom: 16,
                overflow: "hidden",
              }}
              onPress={() => openDetail(l)}
              activeOpacity={0.8}
            >
              <View
                style={{
                  width: "100%",
                  height: 160,
                  backgroundColor: "#F0FDF4",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 88 }}>
                  {CATEGORY_EMOJI[l.category] ?? "🌾"}
                </Text>
                <View
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    backgroundColor: "#166534",
                    borderRadius: 999,
                    paddingHorizontal: 14,
                    paddingVertical: 6,
                  }}
                >
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontWeight: "700",
                      fontSize: 14,
                    }}
                  >
                    ₱{l.price}/{l.unit}
                  </Text>
                </View>
              </View>

              <View style={{ padding: 20 }}>
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "700",
                    color: "#111827",
                    marginBottom: 8,
                    fontFamily: "serif",
                  }}
                >
                  {l.name}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: "#F0FDF4",
                      borderRadius: 999,
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Text style={{ fontSize: 13 }}>🌱</Text>
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "600",
                        color: "#166534",
                      }}
                    >
                      {l.farmer?.farmName ?? "Unknown Farm"}
                    </Text>
                  </View>
                  <View
                    style={{
                      backgroundColor: "#F9FAFB",
                      borderRadius: 999,
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Text style={{ fontSize: 13 }}>📍</Text>
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "600",
                        color: "#6B7280",
                      }}
                    >
                      {l.farmer?.farmLoc ?? "Unknown Location"}
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: 12,
                    borderTopWidth: 1,
                    borderTopColor: "#F3F4F6",
                  }}
                >
                  <Text style={{ fontSize: 13, color: "#9CA3AF" }}>
                    🕐 {new Date(l.createdAt).toLocaleDateString("en-PH")}
                  </Text>
                  <View
                    style={{
                      backgroundColor: "#F0FDF4",
                      borderRadius: 8,
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "700",
                        color: "#166534",
                      }}
                    >
                      {l.quantity} available
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Product detail modal */}
      <Modal
        visible={detailVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        {selected && (
          <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
            <View
              style={{
                paddingTop: 56,
                paddingBottom: 12,
                paddingHorizontal: 20,
                backgroundColor: "#FFFFFF",
                borderBottomWidth: 1,
                borderBottomColor: "#F3F4F6",
              }}
            >
              <TouchableOpacity
                onPress={() => setDetailVisible(false)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                  alignSelf: "flex-start",
                  minHeight: 44,
                }}
              >
                <Text
                  style={{ fontSize: 16, color: "#166534", fontWeight: "600" }}
                >
                  ← Back
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View
                style={{
                  width: "100%",
                  height: 220,
                  backgroundColor: "#F0FDF4",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 100 }}>
                  {CATEGORY_EMOJI[selected.category] ?? "🌾"}
                </Text>
              </View>

              <View style={{ padding: 20 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 12,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 24,
                      fontWeight: "700",
                      color: "#111827",
                      flex: 1,
                      marginRight: 16,
                      fontFamily: "serif",
                    }}
                  >
                    {selected.name}
                  </Text>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text
                      style={{
                        fontSize: 24,
                        fontWeight: "700",
                        color: "#166534",
                      }}
                    >
                      ₱{selected.price}
                    </Text>
                    <Text style={{ fontSize: 13, color: "#9CA3AF" }}>
                      per {selected.unit}
                    </Text>
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: 16,
                  }}
                >
                  {[
                    {
                      icon: "🌱",
                      label: selected.farmer?.farmName ?? "Unknown Farm",
                      bg: "#F0FDF4",
                      tc: "#166534",
                    },
                    {
                      icon: "📍",
                      label: selected.farmer?.farmLoc ?? "Unknown Location",
                      bg: "#F9FAFB",
                      tc: "#6B7280",
                    },
                    {
                      icon: "📦",
                      label: `${selected.quantity} ${selected.unit}s`,
                      bg: "#F9FAFB",
                      tc: "#6B7280",
                    },
                  ].map((c) => (
                    <View
                      key={c.label}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        borderRadius: 999,
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        gap: 4,
                        backgroundColor: c.bg,
                      }}
                    >
                      <Text style={{ fontSize: 13 }}>{c.icon}</Text>
                      <Text
                        style={{ fontSize: 13, fontWeight: "600", color: c.tc }}
                      >
                        {c.label}
                      </Text>
                    </View>
                  ))}
                </View>

                <Text
                  style={{
                    fontSize: 15,
                    color: "#6B7280",
                    lineHeight: 26,
                    marginBottom: 20,
                  }}
                >
                  {selected.description}
                </Text>

                <View
                  style={{
                    height: 1,
                    backgroundColor: "#F3F4F6",
                    marginBottom: 20,
                  }}
                />

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "800",
                    color: "#9CA3AF",
                    textTransform: "uppercase",
                    letterSpacing: 1.5,
                    marginBottom: 8,
                  }}
                >
                  Your order
                </Text>
                <Text
                  style={{ fontSize: 15, color: "#6B7280", marginBottom: 12 }}
                >
                  How many {selected.unit}s?
                </Text>

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 16,
                    marginBottom: 20,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => setQty((q) => Math.max(1, q - 1))}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      backgroundColor: "#F0FDF4",
                      borderWidth: 1.5,
                      borderColor: "#DCFCE7",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ fontSize: 24, color: "#166534" }}>−</Text>
                  </TouchableOpacity>
                  <Text
                    style={{
                      fontSize: 32,
                      fontWeight: "700",
                      color: "#166534",
                      minWidth: 40,
                      textAlign: "center",
                    }}
                  >
                    {qty}
                  </Text>
                  <Text style={{ fontSize: 15, color: "#9CA3AF" }}>
                    {selected.unit}s
                  </Text>
                  <TouchableOpacity
                    onPress={() =>
                      setQty((q) => Math.min(selected.quantity, q + 1))
                    }
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      backgroundColor: "#F0FDF4",
                      borderWidth: 1.5,
                      borderColor: "#DCFCE7",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ fontSize: 24, color: "#166534" }}>+</Text>
                  </TouchableOpacity>
                  <Text
                    style={{
                      marginLeft: "auto",
                      fontSize: 24,
                      fontWeight: "700",
                      color: "#F59E0B",
                      fontFamily: "serif",
                    }}
                  >
                    ₱{qty * selected.price}
                  </Text>
                </View>

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "800",
                    color: "#9CA3AF",
                    textTransform: "uppercase",
                    letterSpacing: 1.5,
                    marginBottom: 12,
                  }}
                >
                  How will you get it?
                </Text>
                <View
                  style={{ flexDirection: "row", gap: 12, marginBottom: 16 }}
                >
                  {(["pickup", "delivery"] as const).map((p) => (
                    <TouchableOpacity
                      key={p}
                      onPress={() => {
                        setPref(p);
                        setDeliveryError("");
                      }}
                      style={{
                        flex: 1,
                        height: 56,
                        borderRadius: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: pref === p ? "#F0FDF4" : "#F9FAFB",
                        borderWidth: 2,
                        borderColor: pref === p ? "#166534" : "#E5E7EB",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: "600",
                          color: pref === p ? "#166534" : "#6B7280",
                        }}
                      >
                        {p === "pickup" ? "🏪 Farm pickup" : "🚴 Delivery"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {pref === "delivery" && (
                  <FormInput
                    label="Delivery address"
                    value={deliveryAddr}
                    onChangeText={(v) => {
                      setDeliveryAddr(v);
                      if (v.trim()) setDeliveryError("");
                    }}
                    placeholder="Street, barangay, city"
                    error={deliveryError}
                    hint="Delivery arrangements are settled directly with the farmer"
                  />
                )}

                {pref === "pickup" && (
                  <View
                    style={{
                      backgroundColor: "#F0FDF4",
                      borderRadius: 12,
                      padding: 16,
                      marginBottom: 16,
                      borderWidth: 1,
                      borderColor: "#DCFCE7",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "600",
                        color: "#166534",
                        lineHeight: 22,
                      }}
                    >
                      📍 Pickup at {selected.farmer?.farmName ?? "the farm"},
                      {"\n"}
                      {selected.farmer?.farmLoc ?? ""}
                    </Text>
                    <Text
                      style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}
                    >
                      Coordinate with the farmer for your preferred pickup time.
                    </Text>
                  </View>
                )}

                <PrimaryButton
                  label={
                    orderMutation.isPending
                      ? "Placing order..."
                      : `Place order · ₱${qty * selected.price}`
                  }
                  variant="amber"
                  onPress={handlePlaceOrder}
                  disabled={orderMutation.isPending}
                />
                <Text
                  style={{
                    fontSize: 13,
                    color: "#9CA3AF",
                    textAlign: "center",
                    marginTop: 12,
                    marginBottom: 40,
                  }}
                >
                  Payment settled directly with the farmer
                </Text>
              </View>
            </ScrollView>
          </View>
        )}
      </Modal>

      {/* Order confirmed modal */}
      <Modal visible={confirmVisible} animationType="fade" transparent>
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 24,
              width: "100%",
              overflow: "hidden",
            }}
          >
            <View
              style={{
                backgroundColor: "#166534",
                paddingVertical: 32,
                alignItems: "center",
              }}
            >
              <View
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  backgroundColor: "rgba(255,255,255,0.15)",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                }}
              >
                <Text style={{ fontSize: 36 }}>✅</Text>
              </View>
              <Text
                style={{
                  fontFamily: "serif",
                  fontSize: 24,
                  fontWeight: "700",
                  color: "#FFFFFF",
                  marginBottom: 4,
                }}
              >
                Order placed!
              </Text>
              <Text style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
                {lastOrder?.farm} will confirm shortly
              </Text>
            </View>

            <View style={{ padding: 20 }}>
              <View
                style={{
                  backgroundColor: "#F0FDF4",
                  borderRadius: 12,
                  padding: 14,
                  alignItems: "center",
                  marginBottom: 16,
                  borderWidth: 1,
                  borderColor: "#DCFCE7",
                }}
              >
                <Text
                  style={{ fontSize: 12, color: "#6B7280", marginBottom: 4 }}
                >
                  ORDER ID
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "800",
                    color: "#166534",
                    letterSpacing: 1,
                  }}
                >
                  {lastOrder?.id}
                </Text>
              </View>

              {lastOrder &&
                [
                  [
                    "Item",
                    `${lastOrder.item} × ${lastOrder.qty} ${lastOrder.unit}`,
                  ],
                  ["Farm", lastOrder.farm],
                  ["Preference", lastOrder.pref],
                  ["Total", `₱${lastOrder.total}`],
                ].map(([label, value], i) => (
                  <View
                    key={label}
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingVertical: 12,
                      borderBottomWidth: i < 3 ? 1 : 0,
                      borderBottomColor: "#F3F4F6",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#9CA3AF",
                        fontWeight: "500",
                      }}
                    >
                      {label}
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: label === "Total" ? "#166534" : "#111827",
                      }}
                    >
                      {value}
                    </Text>
                  </View>
                ))}

              <View
                style={{
                  backgroundColor: "#FFFBEB",
                  borderRadius: 12,
                  padding: 12,
                  marginTop: 16,
                  marginBottom: 20,
                  borderWidth: 1,
                  borderColor: "#FDE68A",
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    color: "#92400E",
                    textAlign: "center",
                    lineHeight: 20,
                  }}
                >
                  💳 Payment is settled directly with the farmer upon pickup or
                  delivery.
                </Text>
              </View>

              <PrimaryButton
                label="View my orders"
                onPress={() => setConfirmVisible(false)}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Auth sheet */}
      <AuthSheet
        visible={authVisible}
        onClose={() => setAuthVisible(false)}
        onSuccess={handleAuthSuccess}
        initialMode="register"
      />

      {/* Buyer profile modal */}
      <BuyerProfileModal
        visible={profileVisible}
        onClose={() => setProfile(false)}
        name={user?.name}
        phone={user?.phone}
        ordersCount={orders.length}
        onSignOut={() => {
          logout();
          setProfile(false);
        }}
      />
    </View>
  );
}
