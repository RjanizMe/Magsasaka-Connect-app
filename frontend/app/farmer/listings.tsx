import { View, Text, ScrollView, TouchableOpacity, Modal } from "react-native";
import { useState } from "react";
import ScreenHeader from "../../src/components/ScreenHeader";
import AvatarButton from "../../src/components/AvatarButton";
import EmptyState from "../../src/components/EmptyState";
import PrimaryButton from "../../src/components/PrimaryButton";
import FormInput from "../../src/components/FormInput";
import FarmerProfileModal from "../../src/components/FarmerProfileModal";
import ConfirmModal from "../../src/components/ConfirmModal";

type Listing = {
  id: number;
  name: string;
  emoji: string;
  farm: string;
  loc: string;
  price: number;
  unit: string;
  qty: number;
  cat: string;
  posted: string;
  desc: string;
};

type FormData = {
  name: string;
  price: string;
  unit: string;
  qty: string;
  cat: string;
  desc: string;
};

const INITIAL_LISTINGS: Listing[] = [
  {
    id: 1,
    name: "Kangkong",
    emoji: "🥬",
    farm: "Padilla Farm",
    loc: "San Rafael, Bulacan",
    price: 12,
    unit: "bundle",
    qty: 80,
    cat: "Leafy",
    posted: "2h ago",
    desc: "Freshly harvested kangkong, pesticide-free.",
  },
  {
    id: 2,
    name: "Sitaw",
    emoji: "🫘",
    farm: "Padilla Farm",
    loc: "San Rafael, Bulacan",
    price: 18,
    unit: "bundle",
    qty: 60,
    cat: "Legume",
    posted: "3h ago",
    desc: "Young sitaw bundles. Crisp and tender.",
  },
];

const UNITS = ["bundle", "kg", "piece", "box", "sack"];
const CATEGORIES = [
  "Leafy",
  "Fruit veg",
  "Root crop",
  "Legume",
  "Herb",
  "Other",
];
const EMOJIS: Record<string, string> = {
  Leafy: "🥬",
  "Fruit veg": "🍅",
  "Root crop": "🥕",
  Legume: "🫘",
  Herb: "🌿",
  Other: "🌱",
};
const EMPTY_FORM: FormData = {
  name: "",
  price: "",
  unit: "bundle",
  qty: "",
  cat: "Leafy",
  desc: "",
};

const FARMER_NAME = "Rodel Padilla";
const FARM_NAME = "Padilla Farm";
const FARM_LOC = "San Rafael, Bulacan";
const INITIALS = "RP";

export default function FarmerListings() {
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [modalVisible, setModal] = useState(false);
  const [profileVisible, setProfile] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const set = (key: keyof FormData) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }));

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setModal(true);
  };

  const openEdit = (l: Listing) => {
    setEditingId(l.id);
    setForm({
      name: l.name,
      price: String(l.price),
      unit: l.unit,
      qty: String(l.qty),
      cat: l.cat,
      desc: l.desc,
    });
    setErrors({});
    setModal(true);
  };

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Product name is required";
    if (!form.price || isNaN(Number(form.price)))
      e.price = "Valid price is required";
    if (!form.qty || isNaN(Number(form.qty)))
      e.qty = "Valid quantity is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    if (editingId !== null) {
      setListings((prev) =>
        prev.map((l) =>
          l.id === editingId
            ? {
                ...l,
                name: form.name,
                price: +form.price,
                qty: +form.qty,
                unit: form.unit,
                cat: form.cat,
                desc: form.desc,
                emoji: EMOJIS[form.cat] || "🌿",
              }
            : l,
        ),
      );
    } else {
      const maxId = listings.length
        ? Math.max(...listings.map((l) => l.id))
        : 0;
      setListings((prev) => [
        ...prev,
        {
          id: maxId + 1,
          name: form.name,
          price: +form.price,
          qty: +form.qty,
          unit: form.unit,
          cat: form.cat,
          desc: form.desc,
          emoji: EMOJIS[form.cat] || "🌿",
          farm: FARM_NAME,
          loc: FARM_LOC,
          posted: "Just now",
        },
      ]);
    }
    setModal(false);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      setListings((prev) => prev.filter((l) => l.id !== deleteId));
      setDeleteId(null);
    }
  };

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader
        title="My Listings"
        right={
          <AvatarButton initials={INITIALS} onPress={() => setProfile(true)} />
        }
      />

      <ScrollView
        className="flex-1 px-5 pt-5"
        showsVerticalScrollIndicator={false}
      >
        {listings.length === 0 ? (
          <EmptyState
            emoji="🌿"
            title="No listings yet"
            subtitle={`Add your first produce listing to\nstart receiving orders from buyers.`}
            buttonLabel="+ Add first listing"
            buttonVariant="amber"
            onPress={openCreate}
          />
        ) : (
          <>
            <PrimaryButton
              label="+ Add new listing"
              variant="amber"
              onPress={openCreate}
              style={{ marginBottom: 20 }}
            />

            {listings.map((l) => (
              <View
                key={l.id}
                className="bg-white rounded-2xl border border-gray-100 mb-4 overflow-hidden"
              >
                {/* Thumbnail */}
                <View
                  className="w-full items-center justify-center"
                  style={{ height: 140, backgroundColor: "#F0FDF4" }}
                >
                  <Text style={{ fontSize: 80 }}>{l.emoji}</Text>
                  <View
                    className="absolute top-3 right-3 rounded-full px-4 py-1.5"
                    style={{ backgroundColor: "#166534" }}
                  >
                    <Text className="text-white font-bold text-sm">
                      ₱{l.price}/{l.unit}
                    </Text>
                  </View>
                </View>

                <View className="p-5">
                  {/* Name + stock */}
                  <View className="flex-row items-start justify-between gap-2 mb-2">
                    <Text
                      className="text-xl font-bold text-gray-900 flex-1"
                      style={{ fontFamily: "serif" }}
                    >
                      {l.name}
                    </Text>
                    <View
                      className="rounded-lg px-3 py-1"
                      style={{
                        backgroundColor: l.qty > 0 ? "#DCFCE7" : "#FEF3C7",
                      }}
                    >
                      <Text
                        className="text-sm font-bold"
                        style={{ color: l.qty > 0 ? "#166534" : "#92400E" }}
                      >
                        {l.qty > 0 ? `${l.qty} left` : "Out of stock"}
                      </Text>
                    </View>
                  </View>

                  <Text className="text-sm text-gray-400 mb-3">
                    {l.farm} · {l.loc}
                  </Text>

                  <View className="flex-row items-center gap-2 mb-4">
                    <View className="bg-blue-50 rounded-lg px-3 py-1">
                      <Text className="text-xs font-bold text-blue-600">
                        {l.cat}
                      </Text>
                    </View>
                    <Text className="text-sm text-gray-400">{l.posted}</Text>
                  </View>

                  {/* Edit + Delete */}
                  <View className="flex-row gap-3">
                    <TouchableOpacity
                      onPress={() => openEdit(l)}
                      activeOpacity={0.8}
                      style={{
                        flex: 1,
                        height: 52,
                        borderRadius: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#F0FDF4",
                        borderWidth: 1.5,
                        borderColor: "#DCFCE7",
                      }}
                    >
                      <Text
                        style={{
                          color: "#166534",
                          fontWeight: "700",
                          fontSize: 15,
                        }}
                      >
                        Edit listing
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setDeleteId(l.id)}
                      activeOpacity={0.8}
                      style={{
                        flex: 1,
                        height: 52,
                        borderRadius: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#FEF2F2",
                        borderWidth: 1.5,
                        borderColor: "#FECACA",
                      }}
                    >
                      <Text
                        style={{
                          color: "#DC2626",
                          fontWeight: "700",
                          fontSize: 15,
                        }}
                      >
                        Delete
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}
        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Create / Edit Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View className="flex-1 bg-white">
          <View
            className="flex-row items-center justify-between px-5 border-b border-gray-100"
            style={{ paddingTop: 56, paddingBottom: 16 }}
          >
            <TouchableOpacity onPress={() => setModal(false)}>
              <Text className="text-base font-semibold text-gray-500">
                Cancel
              </Text>
            </TouchableOpacity>
            <Text className="text-base font-bold text-gray-900">
              {editingId ? "Edit Listing" : "New Listing"}
            </Text>
            <TouchableOpacity onPress={handleSave}>
              <Text className="text-base font-bold text-green-700">
                {editingId ? "Save" : "Publish"}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 px-5 pt-6">
            <FormInput
              label="Product name"
              value={form.name}
              onChangeText={set("name")}
              placeholder="e.g. Kangkong, Kamatis, Sitaw"
              error={errors.name}
            />
            <FormInput
              label="Price (₱)"
              value={form.price}
              onChangeText={set("price")}
              placeholder="0"
              keyboardType="numeric"
              error={errors.price}
            />

            {/* Unit selector */}
            <View className="mb-5">
              <Text className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">
                Unit
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row gap-2">
                  {UNITS.map((u) => (
                    <TouchableOpacity
                      key={u}
                      onPress={() => setForm((f) => ({ ...f, unit: u }))}
                      style={{
                        height: 48,
                        paddingHorizontal: 18,
                        borderRadius: 10,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor:
                          form.unit === u ? "#166534" : "#F9FAFB",
                        borderWidth: 1.5,
                        borderColor: form.unit === u ? "#166534" : "#E5E7EB",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          fontWeight: "600",
                          color: form.unit === u ? "#FFFFFF" : "#374151",
                        }}
                      >
                        {u}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            <FormInput
              label="Qty available"
              value={form.qty}
              onChangeText={set("qty")}
              placeholder="0"
              keyboardType="numeric"
              error={errors.qty}
            />

            {/* Category selector */}
            <View className="mb-5">
              <Text className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">
                Category
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <TouchableOpacity
                    key={c}
                    onPress={() => setForm((f) => ({ ...f, cat: c }))}
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 10,
                      borderRadius: 10,
                      backgroundColor: form.cat === c ? "#F0FDF4" : "#F9FAFB",
                      borderWidth: 2,
                      borderColor: form.cat === c ? "#166534" : "#E5E7EB",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "700",
                        color: form.cat === c ? "#166534" : "#374151",
                      }}
                    >
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Photo upload */}
            <View className="mb-5">
              <Text className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">
                Product photo
              </Text>
              <TouchableOpacity
                style={{
                  height: 100,
                  borderWidth: 2,
                  borderStyle: "dashed",
                  borderColor: "#D1D5DB",
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#F9FAFB",
                }}
                activeOpacity={0.7}
              >
                <Text style={{ fontSize: 28 }}>📷</Text>
                <Text className="text-sm font-semibold text-gray-600 mt-1">
                  Tap to add photo
                </Text>
                <Text className="text-xs text-gray-400">
                  Cloudinary · Free tier
                </Text>
              </TouchableOpacity>
            </View>

            <FormInput
              label="Description"
              value={form.desc}
              onChangeText={set("desc")}
              placeholder="Freshly harvested, pesticide-free..."
              multiline
              optional
            />

            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </Modal>

      {/* Delete confirmation */}
      <ConfirmModal
        visible={deleteId !== null}
        title="Delete listing"
        message="Are you sure you want to remove this listing? This cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />

      {/* Profile modal */}
      <FarmerProfileModal
        visible={profileVisible}
        onClose={() => setProfile(false)}
        farmerName={FARMER_NAME}
        farmName={FARM_NAME}
        farmLoc={FARM_LOC}
      />
    </View>
  );
}
