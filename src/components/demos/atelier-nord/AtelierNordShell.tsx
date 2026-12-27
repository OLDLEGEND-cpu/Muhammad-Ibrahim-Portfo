"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";
import { useAtelierNordBag } from "./AtelierNordContext";

const STORE_NAV = [
  { href: "/demos/atelier-nord", label: "Home" },
  { href: "/demos/atelier-nord/collection", label: "Collection" },
  { href: "/demos/atelier-nord/craft", label: "Craftsmanship" },
  { href: "/demos/atelier-nord/showroom", label: "Showroom" },
];

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function AtelierNordShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const {
    items,
    bagOpen,
    setBagOpen,
    updateQuantity,
    removeItem,
    clearBag,
    totalItems,
    subtotal,
  } = useAtelierNordBag();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"bag" | "form" | "confirmed">(
    "bag"
  );
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");

  const freeShippingThreshold = 2500;
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCheckoutStep("confirmed");
    clearBag();
  }

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#181818]"
      style={{ fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif" }}
    >
      {/* Top Return Bar */}
      <div className="border-b border-[#E7E5E0] bg-[#F6F5F2] px-4 py-2 text-[11px] font-medium text-[#5E5B55]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            href="/work/atelier-nord-furniture"
            className="inline-flex items-center gap-1.5 text-[#181818] transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <span className="hidden md:inline">
            Free white-glove delivery on orders over $2,500 · Concept Storefront
          </span>
          <span>Copenhagen</span>
        </div>
      </div>

      {/* Crisp Gallery Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7E5E0] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link
            href="/demos/atelier-nord"
            className="text-base font-semibold tracking-[0.16em] text-[#181818] uppercase"
          >
            Atelier Nord
          </Link>

          <nav
            aria-label="Atelier Nord Navigation"
            className="hidden items-center gap-8 text-sm font-medium md:flex"
          >
            {STORE_NAV.map((item) => {
              const active =
                item.href === "/demos/atelier-nord"
                  ? pathname === item.href
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    active
                      ? "text-[#181818] underline decoration-[#181818] underline-offset-8"
                      : "text-[#6E6B65] hover:text-[#181818]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCheckoutStep("bag");
                setBagOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-md border border-[#E7E5E0] bg-[#F6F5F2] px-3.5 py-2 text-xs font-medium text-[#181818] transition-colors hover:border-[#181818]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bag ({totalItems})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-label="Toggle store menu"
              className="p-1.5 text-[#181818] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#E7E5E0] bg-[#FFFFFF] md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-3">
                {STORE_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-sm font-medium text-[#181818]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div className="flex-1">{children}</div>

      {/* Minimal Scandinavian Footer */}
      <footer className="border-t border-[#E7E5E0] bg-[#F6F5F2] py-14 text-[#181818]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-base font-semibold tracking-[0.16em] uppercase">
                Atelier Nord
              </p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6E6B65]">
                Concept Scandinavian furniture storefront built by Muhammad
                Ibrahim. Products, specs, and checkout are demonstration data.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#181818]">Navigation</p>
              <ul className="mt-3 space-y-2 text-xs text-[#5E5B55]">
                {STORE_NAV.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-[#181818]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#181818]">Portfolio</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs font-medium">
                <Link
                  href="/work/atelier-nord-furniture"
                  className="border border-[#181818]/25 bg-white px-4 py-2 text-[#181818] hover:border-[#181818]"
                >
                  Read Case Study
                </Link>
                <Link
                  href="/contact"
                  className="bg-[#181818] px-4 py-2 text-white hover:bg-[#333333]"
                >
                  Contact Muhammad Ibrahim
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Slide-Over Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
            onClick={() => setBagOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col bg-[#FFFFFF] text-[#181818] shadow-2xl"
              aria-label="Shopping Bag"
            >
              <div className="flex items-center justify-between border-b border-[#E7E5E0] px-6 py-5">
                <h2 className="text-base font-semibold">
                  {checkoutStep === "bag"
                    ? `Shopping Bag (${totalItems})`
                    : checkoutStep === "form"
                      ? "Concept Checkout"
                      : "Order Confirmed"}
                </h2>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close bag"
                  className="p-1 text-[#5E5B55] hover:text-[#181818]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {checkoutStep === "bag" && (
                <div className="border-b border-[#E7E5E0] bg-[#F6F5F2] px-6 py-3">
                  <div className="flex items-center gap-2 text-xs text-[#181818]">
                    <Truck className="h-4 w-4 text-[#5E5B55]" />
                    {subtotal >= freeShippingThreshold ? (
                      <span>Complimentary white-glove delivery unlocked.</span>
                    ) : (
                      <span>
                        Add{" "}
                        <strong>
                          {formatUsd(freeShippingThreshold - subtotal)}
                        </strong>{" "}
                        for free delivery.
                      </span>
                    )}
                  </div>
                  <div className="mt-2 h-1 w-full bg-[#E7E5E0]">
                    <div
                      className="h-full bg-[#181818] transition-all duration-300"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-6">
                {checkoutStep === "confirmed" ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <CheckCircle2 className="h-10 w-10 text-[#181818]" />
                    <h3 className="mt-4 text-xl font-semibold">
                      Thank you, {customerName || "Guest"}.
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-[#6E6B65]">
                      Concept checkout complete. No payment was processed.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setBagOpen(false);
                        setCheckoutStep("bag");
                      }}
                      className="mt-6 bg-[#181818] px-6 py-2.5 text-xs font-medium text-white"
                    >
                      Continue Browsing
                    </button>
                  </div>
                ) : checkoutStep === "form" ? (
                  <form
                    id="concept-checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    className="space-y-4"
                  >
                    <p className="bg-[#F6F5F2] p-3 text-xs text-[#5E5B55]">
                      Demo Notice: Simulated checkout only.
                    </p>
                    <div>
                      <label className="block text-xs font-medium text-[#181818]">
                        Full Name
                      </label>
                      <input
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="mt-1.5 w-full border border-[#E7E5E0] px-3.5 py-2.5 text-sm focus:border-[#181818] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#181818]">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="mt-1.5 w-full border border-[#E7E5E0] px-3.5 py-2.5 text-sm focus:border-[#181818] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#181818]">
                        Delivery Address
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="14 Nordic Way, Copenhagen"
                        className="mt-1.5 w-full border border-[#E7E5E0] px-3.5 py-2.5 text-sm focus:border-[#181818] focus:outline-none"
                      />
                    </div>
                  </form>
                ) : items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag className="h-8 w-8 text-[#9E9B95]" />
                    <p className="mt-3 text-sm font-medium">Your bag is empty</p>
                    <Link
                      href="/demos/atelier-nord/collection"
                      onClick={() => setBagOpen(false)}
                      className="mt-3 text-xs font-medium underline underline-offset-4"
                    >
                      Browse Collection
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-[#E7E5E0]">
                    {items.map((item) => (
                      <div key={item.key} className="flex gap-4 py-4 first:pt-0">
                        <div className="relative h-20 w-20 shrink-0 bg-[#F6F5F2]">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/demos/atelier-nord/products/${item.product.id}`}
                                onClick={() => setBagOpen(false)}
                                className="text-sm font-medium text-[#181818] hover:underline"
                              >
                                {item.product.name}
                              </Link>
                              <p className="mt-0.5 text-xs text-[#6E6B65]">
                                {item.finishName}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.product.name}`}
                              className="text-[#9E9B95] hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#E7E5E0] px-1.5 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, -1)}
                                className="p-1 text-[#5E5B55]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, 1)}
                                className="p-1 text-[#5E5B55]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-medium">
                              {formatUsd(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && checkoutStep !== "confirmed" && (
                <div className="border-t border-[#E7E5E0] bg-[#FFFFFF] p-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#6E6B65]">Subtotal</span>
                    <span className="text-base font-semibold">
                      {formatUsd(subtotal)}
                    </span>
                  </div>
                  {checkoutStep === "bag" ? (
                    <button
                      type="button"
                      onClick={() => setCheckoutStep("form")}
                      className="mt-4 w-full bg-[#181818] py-3.5 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#333333]"
                    >
                      Proceed to Checkout
                    </button>
                  ) : (
                    <div className="mt-4 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep("bag")}
                        className="border border-[#E7E5E0] px-5 py-3 text-xs font-medium"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        form="concept-checkout-form"
                        className="flex-1 bg-[#181818] py-3 text-xs font-medium text-white hover:bg-[#333333]"
                      >
                        Complete Order
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
