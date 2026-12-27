export interface PackageItem {
  id: string;
  name: string;
  audience: string;
  priceLabel: string;
  popular?: boolean;
  features: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  business: string;
  role: string;
}

export const WHATSAPP_NUMBER = "923304341156";
export const WHATSAPP_PREFILLED_TEXT =
  "Assalam o Alaikum, I want a website for my business.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_PREFILLED_TEXT
)}`;

export const PHONE_DISPLAY = "03304341156";
export const PHONE_TEL = "tel:03304341156";
export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61597916406400";

export const PACKAGES_NOTE =
  "Final price depends on pages, products and features. Message me for an exact quote — free, no obligation. PKR payment accepted at the day's rate.";

export const PACKAGES: PackageItem[] = [
  {
    id: "catalogue-website",
    name: "Catalogue Website",
    audience: "For brands selling on social media & WhatsApp",
    priceLabel: "Starting from $199",
    popular: false,
    features: [
      "Product catalogue with prices",
      "WhatsApp order buttons",
      "Mobile-first design",
      "Basic SEO setup",
      "1 revision round",
    ],
  },
  {
    id: "online-store",
    name: "Online Store",
    audience: "Everything in Catalogue, plus full e-commerce",
    priceLabel: "Starting from $399",
    popular: true,
    features: [
      "Cart & checkout",
      "COD + advance payment options",
      "Order notifications",
      "Product search & filter",
      "2 revision rounds",
    ],
  },
  {
    id: "custom-web-app",
    name: "Custom Website / Web App",
    audience: "Tailored digital products & platforms",
    priceLabel: "Custom quote",
    popular: false,
    features: [
      "Dashboards & booking systems",
      "Custom features & workflows",
      "Database & auth (Supabase)",
      "Priority support",
    ],
  },
];

/**
 * Add real client testimonials here when available.
 * Leave empty ([]) to keep the Testimonials section hidden.
 *
 * Example entry shape:
 * {
 *   quote: "Working with Muhammad Ibrahim transformed our online orders.",
 *   name: "Client Name",
 *   business: "Business Name",
 *   role: "Founder",
 * }
 */
export const TESTIMONIALS: Testimonial[] = [];
