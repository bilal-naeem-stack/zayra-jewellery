"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import Spinner from "@/components/Spinner";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { user, login, signup } = useStore();
  const router = useRouter();

  // Agar user pehle se logged in hai to /shop par redirect karein
  useEffect(() => {
    if (user) {
      router.replace("/shop");
    }
  }, [user, router]);

  // Redirect ke dauran spinner dikhayein
  if (user) {
    return <Spinner fullScreen text="Redirecting to shop..." />;
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      setError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);

    const result = isLogin
      ? login(formData.email, formData.password)
      : signup(formData.name, formData.email, formData.password);

    if (!result.success) {
      setError(result.message);
      setSubmitting(false);
      return;
    }

    router.replace("/shop");
  };

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] flex items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md bg-[#EAE5D9]/50 border border-[#0A2424]/20 p-8 md:p-10"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 text-center mb-2">
          Zayra Account
        </p>
        <h1 className="font-serif text-3xl text-center mb-8">
          {isLogin ? "Sign In" : "Create Account"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-[11px] uppercase tracking-widest mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full bg-transparent border border-[#0A2424]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#0A2424]"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] uppercase tracking-widest mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-transparent border border-[#0A2424]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#0A2424]"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-widest mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-transparent border border-[#0A2424]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#0A2424]"
            />
          </div>

          {error && (
            <p className="text-xs text-center py-2 px-3 bg-red-50 text-red-700 border border-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.25em] hover:bg-[#0A2424]/90 transition cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-[#F5F2EB]/40 border-t-[#F5F2EB] rounded-full animate-spin" />
                {isLogin ? "Signing In..." : "Creating Account..."}
              </>
            ) : isLogin ? (
              "Sign In"
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-[#0A2424]/70">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="underline underline-offset-4 text-[#0A2424] font-medium cursor-pointer"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-[11px] uppercase tracking-widest text-[#0A2424]/60 hover:text-[#0A2424]"
          >
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </main>
  );
}