import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:8000";

const LoginPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  // LOGIN
  const handleLogin = async () => {
    if (!formData.username || !formData.password) {
      setError("Username နှင့် Password ထည့်ပါ");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);
        navigate("/admin");
      } else {
        setError("Username သို့ Password မှားနေသည်");
      }
    } catch {
      setError("Server နဲ့ ချိတ်ဆက်မရပါ");
    } finally {
      setLoading(false);
    }
  };

  // REGISTER
  const handleRegister = async () => {
    if (!formData.username || !formData.password) {
      setError("အချက်အလက်များ ဖြည့်ပါ");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Password များ မတူညီပါ");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });
      if (res.ok) {
        setIsLogin(true);
        setError("");
        setFormData({ username: "", password: "", confirmPassword: "" });
      } else {
        const data = await res.json();
        setError(data.message || "Register မအောင်မြင်ပါ");
      }
    } catch {
      setError("Server နဲ့ ချိတ်ဆက်မရပါ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#1a1a28] to-[#2a1f3d] px-4">
      {/* Card */}
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md">
        {/* Logo / Title */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-lime-500">
            <span className="text-2xl font-black text-black">M</span>
          </div>
          <h1 className="text-2xl font-black text-white">
            {isLogin ? "Admin Login" : "Create Account"}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            {isLogin ? "Admin panel ဝင်ရောက်ရန်" : "အကောင့်အသစ် ဆောက်ရန်"}
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Username */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              USERNAME
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="new-password"
              autoComplete="off"
              className="h-11 w-full rounded-xl border border-white/10 bg-white/10 px-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-lime-500 focus:ring-1 focus:ring-lime-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              PASSWORD
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="new-password"
              className="h-11 w-full rounded-xl border border-white/10 bg-white/10 px-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-lime-500 focus:ring-1 focus:ring-lime-500"
            />
          </div>

          {/* Confirm Password — Register only */}
          {!isLogin && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-400">
                CONFIRM PASSWORD
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-white/10 bg-white/10 px-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-lime-500 focus:ring-1 focus:ring-lime-500"
              />
            </div>
          )}

          {/* Error */}
          {error && (
            <p className="rounded-lg bg-rose-500/10 px-4 py-2 text-sm text-rose-400 border border-rose-500/20">
              {error}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="button"
            onClick={isLogin ? handleLogin : handleRegister}
            disabled={loading}
            className="h-11 w-full rounded-xl bg-lime-500 text-sm font-black text-black transition hover:bg-lime-400 disabled:opacity-50"
          >
            {loading ? "Loading..." : isLogin ? "Login" : "Register"}
          </button>
        </div>

        {/* Toggle Login / Register */}
        <p className="mt-6 text-center text-sm text-zinc-400">
          {isLogin ? "အကောင့် မရှိသေးဘူးလား? " : "အကောင့် ရှိပြီးသားလား? "}
          <button
            type="button"
            onClick={() => {
              setIsLogin((prev) => !prev);
              setError("");
              setFormData({ username: "", password: "", confirmPassword: "" });
            }}
            className="font-semibold text-lime-400 hover:text-lime-300"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
