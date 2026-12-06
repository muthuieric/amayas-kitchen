import Link from "next/link";
import { MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata = buildMetadata({
  title: "Gallery - Real Photos of Our Swahili Dishes",
  description:
    "A look inside Amayas Swahili Kitchen - real photos of our Swahili dishes, grills, sides and the moments we cook for in Kilimani, Nairobi.",
  path: "/gallery",
});

// All real photos served from /public (amaya-01.jpg … amaya-18.jpg).
const PHOTOS = [
  { src: "/amaya-01.jpg", alt: "Beef pilau with kachumbari salad served at Amayas Swahili Kitchen Kilimani" },
  { src: "/amaya-02.jpg", alt: "Chicken biryani with raita and fresh coriander garnish" },
  { src: "/amaya-03.jpg", alt: "Mbuzi wet fry (goat stew) with ugali and sautéed greens" },
  { src: "/amaya-04.jpg", alt: "Samaki wa kupaka (coconut fish curry) with lime and dhania" },
  { src: "/amaya-05.jpg", alt: "Mshikaki beef skewers grilled over charcoal with pili pili sauce" },
  { src: "/amaya-06.jpg", alt: "Chapati and mahamri (Swahili coconut donuts) with chai" },
  { src: "/amaya-07.jpg", alt: "Amayas Swahili Kitchen dining area in Kilimani Nairobi interior" },
  { src: "/amaya-08.jpg", alt: "Pilau rice close-up showing aromatic spices and tender meat" },
  { src: "/amaya-09.jpg", alt: "Beef samosas with tamarind dipping sauce on wooden board" },
  { src: "/amaya-10.jpg", alt: "Coconut bean stew (maharagwe ya nazi) with steamed rice" },
  { src: "/amaya-11.jpg", alt: "Grilled whole tilapia with kachumbari and lime wedges" },
  { src: "/amaya-12.jpg", alt: "Vegetable pilau with peas, carrots and potatoes - vegetarian option" },
  { src: "/amaya-13.jpg", alt: "Kaimati (sweet dumplings) drizzled with sugar syrup" },
  { src: "/amaya-14.jpg", alt: "Ugali served with sukuma wiki and beef stew traditional style" },
  { src: "/amaya-15.jpg", alt: "Chicken tikka masala Swahili style with naan bread" },
  { src: "/amaya-16.jpg", alt: "Fresh passion juice and tamarind cooler beverages" },
  { src: "/amaya-17.jpg", alt: "Restaurant exterior at Titan Complex Chaka Road Kilimani signage" },
  { src: "/amaya-18.jpg", alt: "Family dining at Amayas Swahili Kitchen sharing platters" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 sm:pt-16 text-center sm:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
          Our Gallery
        </span>
        <h1 className="mt-1 font-display text-3xl font-black sm:text-4xl md:text-5xl text-slate-900">
          Swahili flavors, in pictures
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Every plate is made fresh in our Kilimani kitchen - pilau, coconut
          curries, charcoal grills and warm moments at the table. Karibu.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* Dynamic grid with per-image shimmer placeholders while photos load */}
        <GalleryGrid photos={PHOTOS} />

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-orange-600 hover:shadow-lg active:scale-95"
          >
            <MapPin size={18} />
            <span>Contact & Visit Us in Kilimani</span>
          </Link>
        </div>
      </section>
    </>
  );
}