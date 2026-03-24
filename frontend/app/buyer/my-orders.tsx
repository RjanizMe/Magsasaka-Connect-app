import { View, Text, ScrollView } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { useAuth } from "../../src/context/AuthContext";
import ScreenHeader from "../../src/components/ScreenHeader";
import AvatarButton from "../../src/components/AvatarButton";
import StatusBadge from "../../src/components/StatusBadge";
import PrimaryButton from "../../src/components/PrimaryButton";
import BuyerProfileModal from "../../src/components/BuyerProfileModal";
import AuthSheet from "../../src/components/AuthSheet";

const STATUS_GUIDE = [
  { status: "pending", desc: "Awaiting farmer confirmation" },
  { status: "confirmed", desc: "Farmer accepted your order" },
  { status: "ready", desc: "Ready for pickup or delivery" },
  { status: "completed", desc: "Transaction complete" },
];

export default function BuyerMyOrders() {
  const { user, token, orders, logout } = useAuth();
  const isLoggedIn = !!token && !!user;

  const [profileVisible, setProfile] = useState(false);
  const [authVisible, setAuthVisible] = useState(false);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "GB";

  return (
    <View style={{ flex: 1, backgroundColor: "#F3F4F6" }}>
      <ScreenHeader
        title="My Orders"
        right={
          <AvatarButton
            initials={initials}
            onPress={() => setProfile(true)}
            bgColor="#16A34A"
            textColor="#FFFFFF"
          />
        }
      />

      <ScrollView
        style={{ flex: 1, paddingHorizontal: 20, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Not logged in */}
        {!isLoggedIn && (
          <View
            style={{
              alignItems: "center",
              paddingTop: 80,
              paddingHorizontal: 8,
            }}
          >
            <Text style={{ fontSize: 56 }}>📋</Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color: "#374151",
                marginTop: 16,
                textAlign: "center",
                fontFamily: "serif",
              }}
            >
              See your order history
            </Text>
            <Text
              style={{
                fontSize: 15,
                color: "#9CA3AF",
                marginTop: 8,
                textAlign: "center",
                lineHeight: 24,
              }}
            >
              Log in to view your past orders{"\n"}and track your current
              deliveries.
            </Text>
            <View style={{ width: "100%", marginTop: 24 }}>
              <PrimaryButton
                label="Log in to my account"
                onPress={() => setAuthVisible(true)}
              />
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                marginVertical: 20,
                width: "100%",
              }}
            >
              <View
                style={{ flex: 1, height: 1, backgroundColor: "#E5E7EB" }}
              />
              <Text style={{ fontSize: 13, color: "#9CA3AF" }}>or</Text>
              <View
                style={{ flex: 1, height: 1, backgroundColor: "#E5E7EB" }}
              />
            </View>

            <View
              style={{
                backgroundColor: "#F0FDF4",
                borderRadius: 16,
                padding: 16,
                width: "100%",
                borderWidth: 1,
                borderColor: "#DCFCE7",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#166534",
                  textAlign: "center",
                  lineHeight: 22,
                }}
              >
                🌱 New here?{"\n"}
                <Text style={{ fontWeight: "400", color: "#16A34A" }}>
                  Your first order will create your account automatically. Just
                  browse and tap Place order.
                </Text>
              </Text>
            </View>
          </View>
        )}

        {/* Logged in — no orders */}
        {isLoggedIn && orders.length === 0 && (
          <View
            style={{
              alignItems: "center",
              paddingTop: 80,
              paddingHorizontal: 8,
            }}
          >
            <Text style={{ fontSize: 56 }}>🛒</Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color: "#374151",
                marginTop: 16,
                textAlign: "center",
                fontFamily: "serif",
              }}
            >
              No orders yet
            </Text>
            <Text
              style={{
                fontSize: 15,
                color: "#9CA3AF",
                marginTop: 8,
                textAlign: "center",
                lineHeight: 24,
              }}
            >
              Browse the marketplace and place{"\n"}your first order from a
              local farm.
            </Text>
            <View style={{ width: "100%", marginTop: 24 }}>
              <PrimaryButton
                label="Browse listings"
                onPress={() => router.push("/buyer/feed")}
              />
            </View>
          </View>
        )}

        {isLoggedIn && orders.length > 0 && (
          <>
            {orders.map((o) => (
              <View
                key={o.id}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: "#F3F4F6",
                  marginBottom: 16,
                  padding: 20,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <Text style={{ fontSize: 44 }}>{o.emoji}</Text>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontSize: 16,
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      {o.item} × {o.qty} {o.unit}
                    </Text>
                    <Text
                      style={{ fontSize: 14, color: "#9CA3AF", marginTop: 4 }}
                    >
                      {o.farm} · ₱{o.total}
                    </Text>
                    <Text
                      style={{ fontSize: 13, color: "#9CA3AF", marginTop: 2 }}
                    >
                      #{o.id} · {o.date}
                    </Text>
                  </View>
                  <StatusBadge status={o.status} />
                </View>
              </View>
            ))}

            <Text
              style={{
                fontSize: 12,
                fontWeight: "800",
                color: "#9CA3AF",
                textTransform: "uppercase",
                letterSpacing: 1.5,
                marginBottom: 12,
                marginTop: 8,
              }}
            >
              Status guide
            </Text>
            <View
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                borderWidth: 1,
                borderColor: "#F3F4F6",
                overflow: "hidden",
                marginBottom: 32,
              }}
            >
              {STATUS_GUIDE.map(({ status, desc }, i) => (
                <View
                  key={status}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                    paddingHorizontal: 20,
                    paddingVertical: 16,
                    borderBottomWidth: i < STATUS_GUIDE.length - 1 ? 1 : 0,
                    borderBottomColor: "#F3F4F6",
                  }}
                >
                  <View style={{ minWidth: 100 }}>
                    <StatusBadge status={status} />
                  </View>
                  <Text style={{ fontSize: 14, color: "#6B7280", flex: 1 }}>
                    {desc}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      <AuthSheet
        visible={authVisible}
        onClose={() => setAuthVisible(false)}
        onSuccess={() => setAuthVisible(false)}
        initialMode="login"
      />

      {/* Profile modal */}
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
