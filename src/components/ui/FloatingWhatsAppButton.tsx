"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WHATSAPP_URL } from "@/lib/site-config";

export function FloatingWhatsAppButton() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="fixed right-5 bottom-5 z-40 sm:right-6 sm:bottom-6">
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.35], opacity: [0.45, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeOut",
          }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
      )}

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#343B2F] active:scale-95"
      >
        <svg
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.002 3.2C8.936 3.2 3.2 8.935 3.2 16c0 2.256.59 4.46 1.71 6.4L3.08 28.8l6.56-1.72A12.75 12.75 0 0 0 16.002 28.8C23.065 28.8 28.8 23.065 28.8 16S23.065 3.2 16.002 3.2zm0 23.36a10.56 10.56 0 0 1-5.388-1.477l-.386-.23-3.892 1.02 1.038-3.795-.252-.4A10.54 10.54 0 0 1 5.44 16c0-5.825 4.737-10.56 10.562-10.56 5.823 0 10.558 4.735 10.558 10.56 0 5.824-4.735 10.56-10.558 10.56zm5.792-7.91c-.318-.16-1.88-.927-2.17-1.033-.29-.106-.502-.16-.714.16-.212.317-.82 1.033-1.005 1.245-.185.212-.37.238-.688.08-.317-.16-1.34-.494-2.552-1.575-.944-.842-1.58-1.882-1.766-2.2-.185-.317-.02-.488.14-.646.143-.142.317-.37.476-.555.158-.185.21-.317.317-.529.106-.212.053-.397-.027-.555-.08-.16-.714-1.72-.978-2.356-.258-.62-.52-.536-.714-.546h-.608c-.212 0-.556.08-.847.397-.29.317-1.11 1.084-1.11 2.644s1.136 3.068 1.295 3.28c.159.212 2.237 3.415 5.42 4.788.757.327 1.348.522 1.808.668.76.241 1.45.207 1.996.126.61-.091 1.88-.768 2.144-1.51.265-.742.265-1.378.185-1.51-.079-.133-.29-.212-.608-.37z" />
        </svg>
      </a>
    </div>
  );
}
