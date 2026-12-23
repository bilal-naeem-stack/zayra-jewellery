"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, clearCart, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-3">
          Shopping Bag
        </p>
        <h1 className="font-serif text-3xl md:text-4xl mb-4">
          Your Cart is Empty
        </h1>
        <p className="text-sm text-[#0A2424]/70 max-w-md mb-8">
          Explore our curated collection of timeless gold, silver, and diamond
          pieces.
        </p>
        <Link
          href="/shop"
          className="px-8 py-3.5 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.2em] hover:bg-[#0A2424]/90 transition"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#0A2424] px-6 py-12 md:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#0A2424]/20 pb-6 mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#0A2424]/60 mb-1">
              Shopping Bag
            </p>
            <h1 className="font-serif text-3xl md:text-4xl">Your Cart</h1>
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs uppercase tracking-widest text-[#0A2424]/60 hover:text-red-700 underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-5 pb-6 border-b border-[#0A2424]/15 items-start"
              >
                <Link
                  href={`/product/${item.id}`}
                  className="w-24 sm:w-28 aspect-[4/5] bg-[#EAE5D9] shrink-0 overflow-hidden"
                >
                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between min-h-[112px]">
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#0A2424]/60">
                        {item.category}
                      </p>
                      <Link
                        href={`/product/${item.id}`}
                        className="font-serif text-lg hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="text-sm text-[#0A2424]/80 mt-0.5">
                        ${item.price}
                      </p>
                    </div>
                    <p className="font-medium text-sm sm:text-base">
                      ${(item.price * item.qty).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-[#0A2424]/40">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="px-3 py-1 text-sm hover:bg-[#0A2424] hover:text-[#F5F2EB] transition cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 text-xs font-medium">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="px-3 py-1 text-sm hover:bg-[#0A2424] hover:text-[#F5F2EB] transition cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs uppercase tracking-widest text-[#0A2424]/60 hover:text-red-700 transition cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary */}
          <div className="bg-[#EAE5D9]/60 p-6 md:p-8 h-fit border border-[#0A2424]/15">
            <h2 className="font-serif text-xl mb-6">Order Summary</h2>

            <div className="space-y-3 text-sm border-b border-[#0A2424]/15 pb-5 mb-5">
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

            <Link
              href="/checkout"
              className="block w-full text-center py-4 bg-[#0A2424] text-[#F5F2EB] text-xs uppercase tracking-[0.25em] hover:bg-[#0A2424]/90 transition"
            >
              Proceed to Checkout
            </Link>

            <Link
              href="/shop"
              className="block text-center mt-4 text-xs uppercase tracking-widest text-[#0A2424]/70 hover:text-[#0A2424] underline underline-offset-4"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}