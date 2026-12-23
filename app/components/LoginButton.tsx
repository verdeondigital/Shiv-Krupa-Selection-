"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { AuthModal } from "./AuthModal";

export function LoginButton() {
  const { isAuthenticated, user, logout, isLoading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  if (isAuthenticated && user) {
    return (
      <div className="user-menu">
        <button className="user-avatar" onClick={() => setShowAuth(true)} aria-label="User menu">
          {user.name.charAt(0).toUpperCase()}
        </button>
        <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
        <div className="user-dropdown">
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <span className="user-email">{user.email}</span>
          </div>
          <hr />
          <a href="/account" className="dropdown-item">My Account</a>
          <a href="/orders" className="dropdown-item">My Orders</a>
          <a href="/addresses" className="dropdown-item">Saved Addresses</a>
          <hr />
          <button className="dropdown-item logout" onClick={logout}>Sign Out</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <button className="nav-cta auth-btn" onClick={() => setShowAuth(true)}>
        {isLoading ? "Loading..." : "SIGN IN"}
      </button>
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
}