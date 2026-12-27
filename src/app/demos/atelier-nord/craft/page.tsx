import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Craftsmanship & Materials | Atelier Nord",
  description:
    "Explore how Atelier Nord crafts furniture from FSC-certified European timber, Belgian flax linen, and traditional mortise-and-tenon joinery.",
};

export default function AtelierNordCraftPage() {
  return (
    <article className="bg-[#F5F1E8] py-16 text-[#1D1B18] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E755B] uppercase">
            Philosophy &amp; Materiality
          </p>
          <h1 className="mt-3 tracking-[-0.02em] text-4xl font-medium text-[#1D1B18] sm:text-6xl lg:leading-[1.06]">
            Crafted to Gain Character Over Decades.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#5C574F] sm:text-lg">
            Every Atelier Nord piece begins with honest raw materials—slow-grown
            European oak and ash, unbleached Belgian flax, and solid brushed
            brass. We avoid synthetic veneers and plastic coatings so each
            surface ages gracefully in natural light.
          </p>
        </div>

        {/* Full-width Architectural Image */}
        <div className="relative mt-14 aspect-[16/8] w-full overflow-hidden bg-[#EFECE4]">
          <Image
            src="/images/demos/atelier-nord/lookbook-dining.jpg"
            alt="Handcrafted Scandinavian dining room showing solid ash and travertine craftsmanship"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* 3-Column Material Breakdown */}
        <div className="mt-16 grid divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              num: "I.",
              title: "FSC-Certified European Timber",
              body: "We source kiln-dried oak and Danish ash from responsibly managed European forests. Timber is finished with breathable plant-based soaps and matte oils that preserve the tactile grain.",
            },
            {
              num: "II.",
              title: "Belgian Flax Linen & Bouclé",
              body: "Our upholstery textiles are woven in small batches from natural flax and wool blends—selected for breathability, soft drape, and multi-decade durability.",
            },
            {
              num: "III.",
              title: "Mortise & Tenon Joinery",
              body: "Load-bearing frames are joined using traditional interlocking wood-to-wood joinery, allowing seasonal movement without loosening or squeaking.",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="py-10 md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <span className="tracking-[-0.02em] text-base italic text-[#8E755B]">
                {item.num}
              </span>
              <h2 className="mt-4 tracking-[-0.02em] text-2xl font-medium text-[#1D1B18]">
                {item.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C574F]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Care Guide */}
        <div className="mt-16 grid gap-10 border-b border-[#D8D1C5] pb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="tracking-[-0.02em] text-2xl font-medium text-[#1D1B18]">
              Timber &amp; Linen Care
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-[#5C574F] md:col-span-8">
            <p>
              <strong className="text-[#1D1B18]">Oiled &amp; Soaped Wood:</strong>{" "}
              Wipe daily with a soft, barely damp cloth following the grain.
              Refresh with natural wood soap or maintenance oil once a year.
            </p>
            <p>
              <strong className="text-[#1D1B18]">Linen &amp; Bouclé:</strong>{" "}
              Vacuum gently with a soft brush attachment. Blot spills
              immediately with a clean dry linen cloth without rubbing.
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-between items-center">
          <Link
            href="/demos/atelier-nord/collection"
            className="inline-flex items-center gap-2 bg-[#1D1B18] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#3A4637]"
          >
            Explore the Collection
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
