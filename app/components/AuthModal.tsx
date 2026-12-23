"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";

export function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { login, register, isLoading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (isLogin) {
      if (!formData.email || !formData.password) {
        setError("Please fill in all fields");
        return;
      }
      login(formData.email, formData.password)
        .then(() => {
          setSuccess("Welcome back!");
          setTimeout(onClose, 1000);
        })
        .catch((err) => setError(err.message));
    } else {
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setError("Please fill in all fields");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      if (formData.password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      register({ name: formData.name, email: formData.email, password: formData.password, phone: formData.phone })
        .then(() => {
          setSuccess("Account created successfully!");
          setTimeout(onClose, 1000);
        })
        .catch((err) => setError(err.message));
    }
  }

  function handleSwitchMode() {
    setIsLogin(!isLogin);
    setError("");
    setSuccess("");
    setFormData({ name: "", email: "", password: "", confirmPassword: "", phone: "" });
  }

  if (!isOpen) return null;

  return (
    <>
      <div className="auth-overlay" onClick={onClose} aria-hidden="true" />
      <div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="auth-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="auth-header">
          <h2 id="auth-title">{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <p>
            {isLogin
              ? "Sign in to access your orders and saved addresses"
              : "Join Shiv Krupa Selection for a personalized experience"}
          </p>
        </div>

        {error && <div className="auth-error" role="alert">{error}</div>}
        {success && <div className="auth-success" role="status">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-row">
              <label>
                Full Name
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  required
                  disabled={isLoading}
                />
              </label>
            </div>
          )}

          <div className="form-row">
            <label>
              Email Address
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
                required
                disabled={isLoading}
                autoComplete={isLogin ? "email" : "email"}
              />
            </label>
          </div>

          {!isLogin && (
            <div className="form-row">
              <label>
                Phone Number (optional)
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  disabled={isLoading}
                />
              </label>
            </div>
          )}

          <div className="form-row">
            <label>
              Password
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                required
                disabled={isLoading}
                autoComplete={isLogin ? "current-password" : "new-password"}
              />
            </label>
          </div>

          {!isLogin && (
            <div className="form-row">
              <label>
                Confirm Password
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                  autoComplete="new-password"
                />
              </label>
            </div>
          )}

          <button type="submit" className="button-gold auth-submit" disabled={isLoading}>
            {isLoading ? "Please wait..." : isLogin ? "SIGN IN" : "CREATE ACCOUNT"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button type="button" onClick={handleSwitchMode} className="auth-switch">
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>

        <div className="auth-demo">
          <p className="demo-hint">Demo credentials:</p>
          <p className="demo-creds">demo@shivkrupa.com / demo123</p>
        </div>
      </div>
    </>
  );
}