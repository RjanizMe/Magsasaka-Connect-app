import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserRole = "farmer" | "buyer";

export type User = {
  id: number;
  name: string;
  username: string;
  phone: string;
  email?: string;
  role: UserRole;
  farmName?: string;
  farmLoc?: string;
  produceFocus?: string[];
};

export type Order = {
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

type AuthContextType = {
  user: User | null;
  token: string | null;
  orders: Order[];
  isLoading: boolean;
  login: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  addOrder: (order: Order) => void;
  updateUser: (updates: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load saved session on app start
  useEffect(() => {
    const loadSession = async () => {
      try {
        const savedToken = await AsyncStorage.getItem("token");
        const savedUser = await AsyncStorage.getItem("user");
        const savedOrders = await AsyncStorage.getItem("orders");
        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
        }
        if (savedOrders) {
          setOrders(JSON.parse(savedOrders));
        }
      } catch (e) {
        console.error("Failed to load session:", e);
      } finally {
        setIsLoading(false);
      }
    };
    loadSession();
  }, []);

  const login = async (user: User, token: string) => {
    setUser(user);
    setToken(token);
    await AsyncStorage.setItem("token", token);
    await AsyncStorage.setItem("user", JSON.stringify(user));
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    setOrders([]);
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    await AsyncStorage.removeItem("orders");
  };

  const addOrder = async (order: Order) => {
    const updated = [order, ...orders];
    setOrders(updated);
    await AsyncStorage.setItem("orders", JSON.stringify(updated));
  };

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    await AsyncStorage.setItem("user", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        orders,
        isLoading,
        login,
        logout,
        addOrder,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
