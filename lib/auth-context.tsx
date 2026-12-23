"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode, useState } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses?: Address[];
  orders?: Order[];
  createdAt: Date;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  createdAt: Date;
  deliveryAddress: Address;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  productPrice: number;
  quantity: number;
  size: string;
  customSize?: string;
  meters?: number;
  category: string;
  subCategory: string;
  fabricType?: string;
}

type AuthAction =
  | { type: "LOGIN"; payload: User }
  | { type: "LOGOUT" }
  | { type: "UPDATE_USER"; payload: Partial<User> }
  | { type: "SET_LOADING"; payload: boolean };

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, "id">) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload, isAuthenticated: true, isLoading: false };
    case "LOGOUT":
      return { ...state, user: null, isAuthenticated: false, isLoading: false };
    case "UPDATE_USER":
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
        isLoading: false,
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

// Demo users for testing (in production, this would be a backend API)
const DEMO_USERS: Record<string, { password: string; user: User }> = {
  "demo@shivkrupa.com": {
    password: "demo123",
    user: {
      id: "1",
      name: "Demo User",
      email: "demo@shivkrupa.com",
      phone: "9876543210",
      addresses: [
        {
          id: "addr-1",
          name: "Demo User",
          phone: "9876543210",
          address: "123 Main Street, Tankara",
          city: "Tankara",
          state: "Gujarat",
          pincode: "363650",
          isDefault: true,
        },
      ],
      orders: [],
      createdAt: new Date("2024-01-15"),
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = () => {
      const savedUser = localStorage.getItem("shiv-krupa-user");
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          dispatch({ type: "LOGIN", payload: { ...user, createdAt: new Date(user.createdAt) } });
        } catch (e) {
          localStorage.removeItem("shiv-krupa-user");
        }
      }
      dispatch({ type: "SET_LOADING", payload: false });
    };
    checkSession();
  }, []);

  const login = async (email: string, password: string) => {
    dispatch({ type: "SET_LOADING", payload: true });

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    const demoUser = DEMO_USERS[email.toLowerCase()];
    if (demoUser && demoUser.password === password) {
      const user = demoUser.user;
      localStorage.setItem("shiv-krupa-user", JSON.stringify(user));
      dispatch({ type: "LOGIN", payload: user });
    } else {
      dispatch({ type: "SET_LOADING", payload: false });
      throw new Error("Invalid email or password");
    }
  };

  const register = async (userData: RegisterData) => {
    dispatch({ type: "SET_LOADING", payload: true });

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (DEMO_USERS[userData.email.toLowerCase()]) {
      dispatch({ type: "SET_LOADING", payload: false });
      throw new Error("Email already registered");
    }

    const newUser: User = {
      id: String(Date.now()),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      addresses: [],
      orders: [],
      createdAt: new Date(),
    };

    DEMO_USERS[userData.email.toLowerCase()] = { password: userData.password, user: newUser };
    localStorage.setItem("shiv-krupa-user", JSON.stringify(newUser));
    dispatch({ type: "LOGIN", payload: newUser });
  };

  const logout = () => {
    localStorage.removeItem("shiv-krupa-user");
    dispatch({ type: "LOGOUT" });
  };

  const updateProfile = (data: Partial<User>) => {
    if (!state.user) return;
    const updatedUser = { ...state.user, ...data };
    localStorage.setItem("shiv-krupa-user", JSON.stringify(updatedUser));
    dispatch({ type: "UPDATE_USER", payload: data });
  };

  const addAddress = (address: Omit<Address, "id">) => {
    if (!state.user) return;
    const newAddress: Address = { ...address, id: `addr-${Date.now()}` };
    const addresses = state.user.addresses
      ? [...state.user.addresses, newAddress]
      : [newAddress];
    updateProfile({ addresses });
  };

  const updateAddress = (id: string, address: Partial<Address>) => {
    if (!state.user?.addresses) return;
    const addresses = state.user.addresses.map((a) => (a.id === id ? { ...a, ...address } : a));
    updateProfile({ addresses });
  };

  const deleteAddress = (id: string) => {
    if (!state.user?.addresses) return;
    const addresses = state.user.addresses.filter((a) => a.id !== id);
    updateProfile({ addresses });
  };

  const setDefaultAddress = (id: string) => {
    if (!state.user?.addresses) return;
    const addresses = state.user.addresses.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }));
    updateProfile({ addresses });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}