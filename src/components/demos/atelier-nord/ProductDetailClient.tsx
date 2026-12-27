"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Check, Minus, Plus, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ATELIER_PRODUCTS, type AtelierProduct } from "@/data/atelier-nord-data";
import { cn } from "@/lib/utilities/cn";
import { useAtelierNordBag } from "./AtelierNordContext";
import { formatUsd } from "./AtelierNordShell";

export function ProductDetailClient({ product }: { product: AtelierProduct }) {
  const prefersReduced = useReducedMotion();
  const { addItem } = useAtelierNordBag();
  const [finishIndex, setFinishIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const related = ATELIER_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#F5F1E8] py-12 text-[#1D1B18] sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Breadcrumb */}
        <Link
          href="/demos/atelier-nord/collection"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#5C574F] uppercase hover:text-[#1D1B18]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Collection
        </Link>

        {/* Main Product Split */}
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#EFECE4]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8E755B] uppercase">
                {product.category}
              </p>
              <h1 className="mt-2 tracking-[-0.02em] text-3xl font-medium text-[#1D1B18] sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1 text-sm text-[#77786F]">{product.subtitle}</p>
              <p className="mt-5 text-2xl font-medium text-[#3A4637]">
                {formatUsd(product.price)}
              </p>

              <p className="mt-6 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                {product.description}
              </p>

              {/* Finish Selector */}
              <div className="mt-8 border-t border-[#D8D1C5] pt-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1D1B18] uppercase">
                  Select Finish —{" "}
                  <span className="font-normal text-[#5C574F]">
                    {product.finishes[finishIndex]?.name}
                  </span>
                </p>
                <div className="mt-3 flex gap-3">
                  {product.finishes.map((f, idx) => (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => setFinishIndex(idx)}
                      aria-label={`Select ${f.name}`}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border transition-transform",
                        finishIndex === idx
                          ? "scale-110 border-[#1D1B18]"
                          : "border-[#C9C1B2]"
                      )}
                      style={{ backgroundColor: f.hex }}
                    >
                      {finishIndex === idx && (
                        <Check className="h-3.5 w-3.5 text-white drop-shadow-xs" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Bag */}
              <div className="mt-8 flex items-center gap-3">
                <div className="flex items-center border border-[#D8D1C5] bg-[#FFFFFF] px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2 text-[#5C574F]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2 text-[#5C574F]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addItem(product, finishIndex, quantity)}
                  className="flex-1 bg-[#1D1B18] py-4 text-xs font-semibold tracking-[0.18em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#3A4637]"
                >
                  Add to Bag · {formatUsd(product.price * quantity)}
                </button>
              </div>

              {/* Specifications */}
              <div className="mt-10 divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] text-xs">
                <div className="flex justify-between py-3.5">
                  <span className="font-semibold tracking-wider text-[#1D1B18] uppercase">
                    Dimensions
                  </span>
                  <span className="text-[#5C574F]">{product.dimensions}</span>
                </div>
                <div className="flex justify-between gap-6 py-3.5">
                  <span className="font-semibold tracking-wider text-[#1D1B18] uppercase">
                    Materials
                  </span>
                  <span className="text-right text-[#5C574F]">
                    {product.materials}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider text-[#1D1B18] uppercase">
                    <Truck className="h-3.5 w-3.5 text-[#3A4637]" />
                    Delivery
                  </span>
                  <span className="text-[#5C574F]">
                    White-glove delivery · Made to order (3–4 weeks)
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pairs Well With */}
        <div className="mt-24 border-t border-[#D8D1C5] pt-14">
          <h2 className="tracking-[-0.02em] text-2xl font-medium text-[#1D1B18]">
            Pairs Well With
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/demos/atelier-nord/products/${item.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE4]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between border-b border-[#D8D1C5] pb-2">
                  <span className="tracking-[-0.02em] text-lg text-[#1D1B18]">
                    {item.name}
                  </span>
                  <span className="text-sm text-[#5C574F]">
                    {formatUsd(item.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
