"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
export default function CheckoutPage() {
  const { cart, cartTotal, clearCart, user } = useStore();
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    paymentMethod: "COD",
  });

  const [error, setError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  // Agar user login nahi hai to /login par redirect karein
  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.city ||
      !formData.address
    ) {
      setError("Please fill in all required shipping details.");
      return;
    }

    setError("");
    const randomOrder = `ZYR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(randomOrder);
    setOrderPlaced(true);
    clearCart();
  };

  // Order Confirmation Screen
  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] flex items-center justify-center px-6 py-20">
        <div className="max-w-lg w-full text-center bg-[#EAE5D9]/60 border border-[#0A2424]/20 p-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-3">
            Thank You
          </p>
          <h1 className="font-serif text-3xl md:text-4xl mb-4">
            Order Confirmed
          </h1>
          <p className="text-sm text-[#0A2424]/80 mb-2">
            Your order <span className="font-semibold">{orderNumber}</span> has
            been placed successfully.
          </p>
          <p className="text-xs text-[#0A2424]/70 mb-8">
            We will deliver your jewellery to{" "}
            <span className="font-medium">{formData.city}</span> via{" "}
            {formData.paymentMethod === "COD"
              ? "Cash on Delivery"
              : "Online Payment"}
            .
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3.5 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.2em] hover:bg-[#0A2424]/90 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  // Empty Cart Guard
  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-3">
          Checkout
        </p>
        <h1 className="font-serif text-3xl md:text-4xl mb-4">
          Your Cart is Empty
        </h1>
        <p className="text-sm text-[#0A2424]/70 max-w-md mb-8">
          Add some pieces to your cart before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="px-8 py-3.5 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.2em] hover:bg-[#0A2424]/90 transition"
        >
          Explore Collection
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] px-6 py-12 md:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="border-b border-[#0A2424]/20 pb-6 mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-1">
            Secure Checkout
          </p>
          <h1 className="font-serif text-3xl md:text-4xl">Delivery Details</h1>
        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12"
        >
          {/* Left: Shipping Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] uppercase tracking-widest mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-transparent border border-[#0A2424]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#0A2424]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-widest mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX-XXXXXXX"
                  className="w-full bg-transparent border border-[#0A2424]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#0A2424]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] uppercase tracking-widest mb-2">
                  Email (Optional)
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
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Lahore, Karachi, Islamabad..."
                  className="w-full bg-transparent border border-[#0A2424]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#0A2424]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-widest mb-2">
                Full Shipping Address *
              </label>
              <textarea
                name="address"
                rows={3}
                value={formData.address}
                onChange={handleChange}
                placeholder="House / Street / Area"
                className="w-full bg-transparent border border-[#0A2424]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#0A2424]"
              />
            </div>

            {/* Payment Method */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-widest mb-3">
                Payment Method
              </p>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border border-[#0A2424]/30 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="COD"
                    checked={formData.paymentMethod === "COD"}
                    onChange={handleChange}
                    className="accent-[#0A2424]"
                  />
                  <span className="text-sm">Cash on Delivery (COD)</span>
                </label>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-4 py-2.5">
                {error}
              </p>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="bg-[#EAE5D9]/60 p-6 md:p-8 h-fit border border-[#0A2424]/15">
            <h2 className="font-serif text-xl mb-6">Order Summary</h2>

            <div className="space-y-4 border-b border-[#0A2424]/15 pb-5 mb-5">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.images?.[0]}
                      alt={item.name}
                      className="w-12 h-14 object-cover bg-[#EAE5D9]"
                    />
                    <div>
                      <p className="font-medium leading-tight">{item.name}</p>
                      <p className="text-xs text-[#0A2424]/60">
                        Qty: {item.qty}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0">
                    ${(item.price * item.qty).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm border-b border-[#0A2424]/15 pb-5 mb-5">
              <div className="flex justify-between">
                <span className="text-[#0A2424]/70">Subtotal</span>
                <span>${cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0A2424]/70">Shipping</span>
                <span className="text-xs uppercase tracking-wider">Free</span>
              </div>
            </div>

            <div className="flex justify-between font-medium text-base mb-8">
              <span>Total</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.25em] hover:bg-[#0A2424]/90 transition cursor-pointer"
            >
              Place Order
            </button>

            <Link
              href="/cart"
              className="block text-center mt-4 text-xs uppercase tracking-widest text-[#0A2424]/70 hover:text-[#0A2424] underline underline-offset-4"
            >
              ← Back to Cart
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}