import Image from "next/image";
import Link from "next/link";

export default function TrekCard({
  title,
  slug,
  region,
  duration,
  cover,
}: {
  title: string;
  slug: string;
  region: string;
  duration: string;
  cover: string;
}) {
  return (
    <Link href={`/treks/${slug}`} className="group overflow-hidden rounded-3xl border border-white/10">
      <div className="relative">
        <Image src={cover} alt={title} width={960} height={640} className="h-56 w-full object-cover transition group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="text-white text-lg font-medium mb-1">{title}</div>
          <div className="text-white/70 text-sm">{region} • {duration}</div>
        </div>
      </div>
    </Link>
  );
}
