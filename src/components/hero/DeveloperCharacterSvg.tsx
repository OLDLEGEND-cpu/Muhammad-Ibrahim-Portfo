"use client";

import { motion } from "framer-motion";

export function DeveloperCharacterSvg({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 420 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of Muhammad Ibrahim, a young male web developer holding a laptop"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      className={className}
    >
      {/* Back Hair / Neck Shadow */}
      <ellipse cx="210" cy="148" rx="82" ry="86" fill="#2E2621" />

      {/* Ears */}
      <ellipse cx="128" cy="168" rx="14" ry="20" fill="#F2C6A7" />
      <ellipse cx="129" cy="169" rx="7" ry="11" fill="#E3AD8B" />
      <ellipse cx="292" cy="168" rx="14" ry="20" fill="#F2C6A7" />
      <ellipse cx="291" cy="169" rx="7" ry="11" fill="#E3AD8B" />

      {/* Neck */}
      <path
        d="M188 232H232V278C232 290 222 298 210 298C198 298 188 290 188 278V232Z"
        fill="#F2C6A7"
      />
      <path
        d="M188 238C195 247 203 251 210 251C217 251 225 247 232 238V254C223 262 197 262 188 254V238Z"
        fill="#E3AD8B"
      />

      {/* Torso / Cream T-Shirt */}
      <path
        d="M106 320C112 284 146 266 188 262H232C274 266 308 284 314 320L326 440H94L106 320Z"
        fill="#FBF8F1"
      />

      {/* Shirt Collar */}
      <path
        d="M184 262C190 278 199 286 210 286C221 286 230 278 236 262"
        stroke="#C9D2B8"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Forest / Deep Olive Jacket — Left & Right Panels */}
      <path
        d="M100 322C106 280 142 262 182 260L172 440H80L100 322Z"
        fill="#465441"
      />
      <path
        d="M320 322C314 280 278 262 238 260L248 440H340L320 322Z"
        fill="#465441"
      />

      {/* Jacket Lapels */}
      <path d="M182 260L156 306L174 322L172 440" fill="#343B2F" />
      <path d="M238 260L264 306L246 322L248 440" fill="#343B2F" />

      {/* Jacket Sleeve Shading */}
      <path
        d="M100 322L80 440H112L126 340L100 322Z"
        fill="#343B2F"
        fillOpacity="0.4"
      />
      <path
        d="M320 322L340 440H308L294 340L320 322Z"
        fill="#343B2F"
        fillOpacity="0.4"
      />

      {/* Head / Face */}
      <path
        d="M134 152C134 102 166 72 210 72C254 72 286 102 286 152V178C286 224 252 252 210 252C168 252 134 224 134 178V152Z"
        fill="#F7D2B8"
      />

      {/* Subtle Cheek Warmth */}
      <ellipse
        cx="158"
        cy="192"
        rx="13"
        ry="7"
        fill="#E99A86"
        fillOpacity="0.35"
      />
      <ellipse
        cx="262"
        cy="192"
        rx="13"
        ry="7"
        fill="#E99A86"
        fillOpacity="0.35"
      />

      {/* Stylish Natural Boyish Hair */}
      <path
        d="M126 158C124 104 156 54 212 52C264 50 296 92 294 156C290 132 276 114 258 106C240 122 212 128 184 124C164 121 146 130 134 148L126 158Z"
        fill="#2E2621"
      />
      <path
        d="M156 88C178 68 218 64 248 80C234 94 206 104 178 102C168 101 160 95 156 88Z"
        fill="#3E342D"
      />
      <path
        d="M250 104C266 110 278 122 284 138"
        stroke="#3E342D"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Eyebrows */}
      <path
        d="M158 144C166 138 178 138 186 142"
        stroke="#2E2621"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M234 142C242 138 254 138 262 144"
        stroke="#2E2621"
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      {/* Expressive Friendly Eyes with Natural Periodic Blink */}
      <motion.g
        style={{ transformOrigin: "172px 166px" }}
        animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{
          duration: 4.6,
          times: [0, 0.92, 0.96, 1, 1],
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <circle cx="172" cy="166" r="13.5" fill="#FFFFFF" />
        <circle cx="173" cy="166" r="9" fill="#2E2621" />
        <circle cx="176" cy="162" r="3" fill="#FFFFFF" />
      </motion.g>

      <motion.g
        style={{ transformOrigin: "248px 166px" }}
        animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{
          duration: 4.6,
          times: [0, 0.92, 0.96, 1, 1],
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <circle cx="248" cy="166" r="13.5" fill="#FFFFFF" />
        <circle cx="247" cy="166" r="9" fill="#2E2621" />
        <circle cx="250" cy="162" r="3" fill="#FFFFFF" />
      </motion.g>

      {/* Nose */}
      <path
        d="M208 176C205 186 207 192 214 193"
        stroke="#DBA17F"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Confident Warm Smile */}
      <path
        d="M192 211C200 220 220 220 228 211"
        stroke="#925D4A"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Laptop Held in Front */}
      <rect x="126" y="336" width="168" height="96" rx="10" fill="#343B2F" />
      <rect x="132" y="342" width="156" height="84" rx="6" fill="#292B27" />

      {/* Animated Code / UI Lines on Laptop Lid */}
      <motion.rect
        x="144"
        y="356"
        width="26"
        height="8"
        rx="4"
        fill="#C9D2B8"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.rect
        x="176"
        y="356"
        width="44"
        height="8"
        rx="4"
        fill="#899477"
        animate={{ opacity: [1, 0.55, 1] }}
        transition={{
          duration: 2.4,
          delay: 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.rect
        x="144"
        y="372"
        width="64"
        height="6"
        rx="3"
        fill="#465441"
        animate={{ width: [64, 78, 64] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.rect
        x="144"
        y="384"
        width="48"
        height="6"
        rx="3"
        fill="#465441"
        animate={{ width: [48, 38, 48] }}
        transition={{
          duration: 3.2,
          delay: 0.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Laptop Base */}
      <rect x="116" y="424" width="188" height="14" rx="7" fill="#F5F1E8" />
      <rect
        x="116"
        y="424"
        width="188"
        height="14"
        rx="7"
        stroke="#C9D2B8"
        strokeWidth="2"
      />

      {/* Hands Holding Laptop */}
      <rect x="122" y="392" width="26" height="32" rx="13" fill="#F2C6A7" />
      <rect x="272" y="392" width="26" height="32" rx="13" fill="#F2C6A7" />
    </motion.svg>
  );
}
