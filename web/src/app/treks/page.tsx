import Image from "next/image";
import Link from "next/link";
import { getTreksContent } from "@/lib/content";
import TrekCard from "@/components/TrekCard";

export default async function TreksPage() {
  const treks = await getTreksContent();

  return (
    <div className="section container-px">
      <h1 className="text-3xl md:text-4xl font-semibold mb-2">All Treks</h1>
      <p className="text-muted-foreground mb-8">Curated Himalayan trekking experiences.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {treks.featured.map((trek) => (
          <TrekCard
            key={trek.slug}
            title={trek.name}
            slug={trek.slug}
            region={trek.region}
            duration={trek.duration}
            cover={trek.image}
          />
        ))}
      </div>
    </div>
  );
}
