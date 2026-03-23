import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
} from "react-native";
import { useState } from "react";
import ScreenHeader from "../../src/components/ScreenHeader";
import AvatarButton from "../../src/components/AvatarButton";
import EmptyState from "../../src/components/EmptyState";
import PrimaryButton from "../../src/components/PrimaryButton";
import FormInput from "../../src/components/FormInput";
import BuyerProfileModal from "../../src/components/BuyerProfileModal";
import AuthSheet from "../../src/components/AuthSheet";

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

type Order = {
  id: string;
  item: string;
  emoji: string;
  farm: string;
  qty: number;
  unit: string;
  total: number;
  status: string;
  date: string;
  pref: string;
};

type BuyerInfo = {
  name: string;
  phone: string;
  token: string;
  isLoggedIn: boolean;
};

const mockListings: Listing[] = [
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
    desc: "Freshly harvested kangkong, pesticide-free. Perfect for sinigang or adobo.",
  },
  {
    id: 2,
    name: "Kamatis",
    emoji: "🍅",
    farm: "Santos Farm",
    loc: "Taguig, Metro Manila",
    price: 35,
    unit: "kg",
    qty: 50,
    cat: "Fruit veg",
    posted: "5h ago",
    desc: "Ripe, firm native kamatis grown in raised beds.",
  },
  {
    id: 3,
    name: "Talong",
    emoji: "🍆",
    farm: "Reyes Organics",
    loc: "Pagsanjan, Laguna",
    price: 28,
    unit: "kg",
    qty: 30,
    cat: "Fruit veg",
    posted: "1d ago",
    desc: "Long variety talong. Chemical-free, harvested to order.",
  },
  {
    id: 4,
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
  {
    id: 5,
    name: "Pechay",
    emoji: "🥦",
    farm: "Santos Farm",
    loc: "Taguig, Metro Manila",
    price: 15,
    unit: "bundle",
    qty: 45,
    cat: "Leafy",
    posted: "6h ago",
    desc: "Bok choy pechay, crisp and green.",
  },
  {
    id: 6,
    name: "Ampalaya",
    emoji: "🥒",
    farm: "Reyes Organics",
    loc: "Pagsanjan, Laguna",
    price: 40,
    unit: "kg",
    qty: 20,
    cat: "Fruit veg",
    posted: "8h ago",
    desc: "Bitter melon, medium-sized. Good for pinakbet.",
  },
];

const CATEGORIES = ["All", "Leafy", "Fruit veg", "Legume", "Root crop"];

export default function BuyerFeed() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<Listing | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);
  const [authVisible, setAuthVisible] = useState(false);
  const [qty, setQty] = useState(1);
  const [pref, setPref] = useState<"pickup" | "delivery">("pickup");
  const [deliveryAddr, setDeliveryAddr] = useState("");
  const [buyer, setBuyer] = useState<BuyerInfo>({
    name: "",
    phone: "",
    token: "",
    isLoggedIn: false,
  });
  const [orders, setOrders] = useState<Order[]>([]);

  const initials = buyer.name
    ? buyer.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "GB";

  const shown = mockListings.filter((l) => {
    const matchCat = activeFilter === "All" || l.cat === activeFilter;
    const matchSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.farm.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openDetails = (l: Listing) => {
    setSelected(l);
    setQty(1);
    setPref("pickup");
    setDeliveryAddr("");
    setDetailVisible(true);
  };

  const handlePlaceOrder = () => {
    if (!selected) return;
    if (pref === "delivery" && !deliveryAddr.trim()) {
      Alert.alert("Missing address", "Please enter your delivery address.");
      return;
    }
    if (!buyer.isLoggedIn) {
      setAuthVisible(true);
      return;
    }
    confirmOrder();
  };

  const confirmOrder = () => {
    if (!selected) return;
    const oid = "ORD-" + Math.floor(Math.random() * 9000 + 1000);
    setOrders((prev) => [
      {
        id: oid,
        item: selected.name,
        emoji: selected.emoji,
        farm: selected.farm,
        qty,
        unit: selected.unit,
        total: qty * selected.price,
        status: "pending",
        date: "Just now",
        pref: pref === "pickup" ? "Farm pickup" : "Delivery",
      },
      ...prev,
    ]);
    setDetailVisible(false);
    Alert.alert(
      "Order placed! 🎉",
      `Your order for ${selected.name} has been sent to ${selected.farm}.`,
    );
  };

  const handleAuthSuccess = (
    user: { name: string; phone: string },
    token: string,
  ) => {
    setBuyer({
      ...buyer,
      name: user.name,
      phone: user.phone,
      token,
      isLoggedIn: true,
    });
    setAuthVisible(false);
  };
  confirmOrder();
}
