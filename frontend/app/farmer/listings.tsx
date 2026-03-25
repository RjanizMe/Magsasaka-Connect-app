import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../src/context/AuthContext";
import ScreenHeader from "../../src/components/ScreenHeader";
import EmptyState from "../../src/components/EmptyState";
import PrimaryButton from "../../src/components/PrimaryButton";
import FormInput from "../../src/components/FormInput";
import FarmerProfileModal from "../../src/components/FarmerProfileModal";
import ConfirmModal from "../../src/components/ConfirmModal";
import AvatarButton from "../../src/components/AvatarButton";
import * as ImagePicker from "expo-image-picker";
import { Image } from "react-native";
import {
  fetchAllListings,
  fetchMyListings,
  createListing,
  updateListing,
  deleteListing,
} from "../../src/api/listings";

type FormData = {
  name: string;
  price: string;
  unit: string;
  qty: string;
  cat: string;
  desc: string;
};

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

const [photoUri, setPhotoUri] = useState<string | null>(null);

export default function FarmerListings() {
  const { user, token } = useAuth();
  const queryClient = useQueryClient();
  const [modalVisible, setModal] = useState(false);
  const [profileVisible, setProfile] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "F";

  // Fetch
  const { data, isLoading, isError } = useQuery({
    queryKey: ["myListings", token],
    queryFn: () => fetchMyListings(token!),
    enabled: !!token,
    select: (res) => res.data.data,
  });
  const listings = data ?? [];

  // Create
  const createMutation = useMutation({
    mutationFn: (payload: object) => createListing(payload, token!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myListings"] });
      setModal(false);
    },
    onError: (err: any) => {
      console.log(
        "CREATE ERROR:",
        JSON.stringify(err?.response?.data, null, 2),
      );
      setErrors({
        name:
          err?.response?.data?.error?.message ?? "Failed to create listing.",
      });
    },
  });

  // Update
  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: object }) =>
      updateListing(id.toString(), payload, token!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myListings"] });
      setModal(false);
    },
    onError: () => setErrors({ name: "Failed to update listing. Try again." }),
  });

  // Delete
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteListing(id, token!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myListings"] });
      setDeleteId(null);
    },
  });

  const set = (key: keyof FormData) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }));

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setPhotoUri(null);
    setModal(true);
  };

  const openEdit = (l: any) => {
    setEditingId(l.id);
    setForm({
      name: l.name,
      price: String(l.price),
      unit: l.unit,
      qty: String(l.quantity),
      cat: l.category,
      desc: l.description ?? "",
    });
    setErrors({});
    setPhotoUri(l.photo?.url ?? null);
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
    const payload = {
      name: form.name,
      price: +form.price,
      unit: form.unit,
      quantity: +form.qty,
      category: form.cat,
      description: form.desc,
    };
    if (editingId !== null) {
      updateMutation.mutate({ id: editingId, payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader
        title="My Listings"
        right={
          <AvatarButton initials={initials} onPress={() => setProfile(true)} />
        }
      />

      <ScrollView
        className="flex-1 px-5 pt-5"
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <ActivityIndicator color="#166534" style={{ marginTop: 40 }} />
        ) : isError ? (
          <EmptyState
            emoji="⚠️"
            title="Could not load listings"
            subtitle="Check your connection."
          />
        ) : listings.length === 0 ? (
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
            {listings.map((l: any) => (
              <View
                key={l.id}
                className="bg-white rounded-2xl border border-gray-100 mb-4 overflow-hidden"
              >
                <View
                  className="w-full items-center justify-center"
                  style={{ height: 140, backgroundColor: "#F0FDF4" }}
                >
                  <Text style={{ fontSize: 80 }}>
                    {EMOJIS[l.category] ?? "🌿"}
                  </Text>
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
                        backgroundColor: l.quantity > 0 ? "#DCFCE7" : "#FEF3C7",
                      }}
                    >
                      <Text
                        className="text-sm font-bold"
                        style={{
                          color: l.quantity > 0 ? "#166534" : "#92400E",
                        }}
                      >
                        {l.quantity > 0 ? `${l.quantity} left` : "Out of stock"}
                      </Text>
                    </View>
                  </View>

                  <Text className="text-sm text-gray-400 mb-3">
                    {user?.farmName ?? ""} · {user?.farmLoc ?? ""}
                  </Text>

                  <View className="flex-row items-center gap-2 mb-4">
                    <View className="bg-blue-50 rounded-lg px-3 py-1">
                      <Text className="text-xs font-bold text-blue-600">
                        {l.category}
                      </Text>
                    </View>
                    <Text className="text-sm text-gray-400">
                      {new Date(l.createdAt).toLocaleDateString("en-PH")}
                    </Text>
                  </View>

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
            <TouchableOpacity onPress={handleSave} disabled={isSaving}>
              <Text className="text-base font-bold text-green-700">
                {isSaving ? "Saving..." : editingId ? "Save" : "Publish"}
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
                Product photo{" "}
                <Text className="text-gray-400 font-normal normal-case text-sm">
                  (optional)
                </Text>
              </Text>
              <TouchableOpacity
                onPress={pickPhoto}
                style={{
                  height: photoUri ? undefined : 100,
                  borderWidth: 2,
                  borderStyle: photoUri ? "solid" : "dashed",
                  borderColor: photoUri ? "#166534" : "#D1D5DB",
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#F9FAFB",
                  overflow: "hidden",
                }}
                activeOpacity={0.7}
              >
                {photoUri ? (
                  <>
                    <Image
                      source={{ uri: photoUri }}
                      style={{ width: "100%", height: 160, borderRadius: 10 }}
                      resizeMode="cover"
                    />
                    <View
                      style={{
                        position: "absolute",
                        bottom: 8,
                        right: 8,
                        backgroundColor: "#166534",
                        borderRadius: 8,
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                      }}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 12,
                          fontWeight: "700",
                        }}
                      >
                        Change photo
                      </Text>
                    </View>
                  </>
                ) : (
                  <>
                    <Text style={{ fontSize: 28 }}>📷</Text>
                    <Text className="text-sm font-semibold text-gray-600 mt-1">
                      Tap to add photo
                    </Text>
                    <Text className="text-xs text-gray-400">JPG or PNG</Text>
                  </>
                )}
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
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId.toString())}
        onCancel={() => setDeleteId(null)}
      />

      <FarmerProfileModal
        visible={profileVisible}
        onClose={() => setProfile(false)}
        farmerName={user?.name ?? ""}
        farmName={user?.farmName ?? ""}
        farmLoc={user?.farmLoc ?? ""}
      />
    </View>
  );
}
