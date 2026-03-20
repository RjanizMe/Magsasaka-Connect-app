import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useAuth } from "../src/context/AuthContext";

export default function SplashScreen() {
  const { user, token } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      eyebrow: "The Problem",
      eyebrowColor: "#DC2626",
      heading: "Farmers earn only\n20–30% of the price",
      body: "Middlemen and traders take most of the profit — leaving farmers underpaid and buyers overpaying for produce that is already days old.",
      illus: "😔",
      bg: "#FEF2F2",
    },
    {
      eyebrow: "The Solution",
      eyebrowColor: "#16A34A",
      heading: "Direct from farm\nto your table",
      body: "Magsasaka Connect removes the middleman entirely. Farmers list their own produce, set their own price, and sell directly to buyers — no traders, no markups.",
      illus: "🌾",
      bg: "#F0FDF4",
    },
    {
      eyebrow: "How It Works",
      eyebrowColor: "#D97706",
      heading: "Simple for farmers,\nfresh for buyers",
      body: "Farmers list produce with photos and a location pin. Buyers browse nearby farms, order directly, and arrange pickup or delivery — all in one place.",
      illus: "🤝",
      bg: "#FFFBEB",
    },
  ];

  useEffect(() => {
    // Auto-navigate if already logged in
    if (token && user) {
      if (user.role === "farmer") {
        router.replace("/farmer/home");
      } else {
        router.replace("/buyer/feed");
      }
    }
  }, []);

  // Onboarding carousel screen
  if (showOnboarding) {
    const slide = slides[currentSlide];
    const isLast = currentSlide === slides.length - 1;

    return (
      <View className="flex-1 bg-white">
        <View className="flex-row justify-between items-center px-5 pt-14 pb-2">
          <TouchableOpacity
            onPress={() => {
              if (currentSlide === 0) setShowOnboarding(false);
              else setCurrentSlide(currentSlide - 1);
            }}
          >
            <Text className="text-sm font-semibold text-gray-400">← Back</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.replace("/role-select")}>
            <Text className="text-sm font-semibold text-gray-400">Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Illustration */}
        <View className="flex-1 items-center justify-center px-7">
          <View
            className="w-52 h-52 rounded-full items-center justify-center mb-8"
            style={{ backgroundColor: slide.bg }}
          >
            <Text className="text-8xl">{slide.illus}</Text>
          </View>

          <Text
            className="text-xs font-bold uppercase tracking-widest text-center mb-3"
            style={{ color: slide.eyebrowColor }}
          >
            {slide.eyebrow}
          </Text>

          <Text
            className="text-2xl font-bold text-gray-900 text-center leading-8 mb-4"
            style={{ fontFamily: "serif" }}
          >
            {slide.heading.replace("\\n", "\n")}
          </Text>

          <Text className="text-sm text-gray-500 text-center leading-7 max-w-xs">
            {slide.body}
          </Text>
        </View>

        {/* Dots */}
        <View className="flex-row justify-center gap-2 pb-4">
          {slides.map((_, i) => (
            <View
              key={i}
              className="h-2 rounded-full"
              style={{
                width: i === currentSlide ? 24 : 8,
                backgroundColor: i === currentSlide ? "#166534" : "#D6D3D1",
              }}
            />
          ))}
        </View>

        {/* Button */}
        <View className="px-5 pb-12">
          <TouchableOpacity
            className="bg-green-800 rounded-xl items-center justify-center py-4"
            onPress={() => {
              if (isLast) {
                router.replace("/role-select");
              } else {
                setCurrentSlide(currentSlide + 1);
              }
            }}
            activeOpacity={0.8}
          >
            <Text className="text-white font-bold text-base">
              {isLast ? "Get started →" : "Next →"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Main splash screen
  return (
    <View className="flex-1 bg-green-800 items-center justify-center px-8">
      <View
        className="absolute rounded-full bg-green-700"
        style={{ width: 320, height: 320, top: -100, right: -80, opacity: 0.5 }}
      />

      <View
        className="absolute rounded-full bg-green-700"
        style={{
          width: 100,
          height: 100,
          top: 800,
          right: 40,
          opacity: 0.5,
        }}
      />

      <View
        className="absolute rounded-full bg-green-700"
        style={{
          width: 180,
          height: 180,
          bottom: -40,
          left: -50,
          opacity: 0.4,
        }}
      />

      <Text
        className="text-white font-bold text-center
      "
        style={{
          fontFamily: "serif",
          fontSize: 46,
          letterSpacing: -1,
          lineHeight: 52,
        }}
      >
        Magsasaka
      </Text>
      <Text
        className="font-bold text-center"
        style={{
          fontFamily: "serif",
          fontSize: 46,
          letterSpacing: -1,
          color: "#D97706",
        }}
      >
        Connect
      </Text>

      <Text
        className="text-white/60 text-sm mt-3 mb-10 tracking-widest "
        style={{ fontSize: 18 }}
      >
        Direkta sa magsasaka · Walang middleman
      </Text>

      {/* Buttons */}
      <View className="w-full gap-3">
        <TouchableOpacity
          className="bg-amber-500 rounded-xl items-center justify-center py-4"
          onPress={() => router.replace("/role-select")}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-base">Get started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="rounded-xl items-center justify-center py-4 border border-white/20"
          onPress={() => setShowOnboarding(true)}
          activeOpacity={0.8}
        >
          <Text className="text-white/70 font-semibold text-base">
            Learn more →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
