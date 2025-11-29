import Image from "next/image";
import Link from "next/link";
import { Mountain, Camera, Map, Phone, Mail } from "lucide-react";
import Hero from "@/components/Hero";
import GradientText from "@/components/GradientText";
import TrekCard from "@/components/TrekCard";
import FAQ from "@/components/FAQ";
import PlanForm from "@/components/PlanForm";
import MasonryGallery from "@/components/MasonryGallery";
import { getHomeContent, getContactContent, getTreksContent, getToursContent, getGalleryContent } from "@/lib/content";

const iconFor = (name: string) => {
  switch (name) {
    case "Trekking":
      return <Mountain className="size-5" />;
    case "Cultural Tours":
      return <Camera className="size-5" />;
    default:
      return <Map className="size-5" />;
  }
};

export default async function Home() {
  const [home, contact, treks, tours, gallery] = await Promise.all([
    getHomeContent(),
    getContactContent(),
    getTreksContent(),
    getToursContent(),
    getGalleryContent(),
  ]);

  const featuredTreks = treks.featured.filter((t) => t.featured);
  const featuredTours = tours.featured;

  return (
    <div className="min-h-screen bg-noise">
      {/* Hero */}
      <section className="section container-px">
        <Hero
          title={home.hero.title}
          subtitle={home.hero.subtitle}
          image="/assets/images/hero.png"
          primaryHref="#trekking"
          secondaryHref="#tours"
        />
      </section>

      {/* Activities */}
      <section className="section container-px">
        <div className="grid gap-3 sm:grid-cols-3">
          {home.activities.map((a) => (
            <div key={a.name} className="glass rounded-2xl p-5 flex items-center gap-3">
              <div className="text-primary">{iconFor(a.name)}</div>
              <div>
                <div className="text-sm font-medium">{a.name}</div>
                <div className="text-xs text-muted-foreground">{a.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="section container-px">
        <div className="grid gap-3 sm:grid-cols-4">
          {home.stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 p-5">
              <div className="text-2xl font-semibold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Treks */}
      <section id="trekking" className="section container-px">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-semibold">{home.sections.treks.title}</h2>
          <Link href="/treks" className="text-sm text-muted-foreground hover:text-foreground">
            {home.sections.treks.viewAll}
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredTreks.map((trek) => (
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
      </section>

      {/* Cultural Tours */}
      <section id="tours" className="section container-px">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-semibold">{home.sections.tours.title}</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredTours.map((tour) => (
            <Link key={tour.slug} href={`/tours/${tour.slug}`} className="group overflow-hidden rounded-3xl border border-white/10">
              <div className="relative">
                <Image src={tour.image} alt={tour.name} width={960} height={600} className="h-56 w-full object-cover transition group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-white text-lg font-medium">{tour.name}</div>
                  <div className="text-white/70 text-xs">{tour.duration}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section container-px">
        <div className="grid gap-4 md:grid-cols-2">
          {home.testimonials.map((t) => (
            <div key={t.name} className="glass rounded-2xl p-6">
              <blockquote className="text-balance text-lg">&ldquo;{t.text}&rdquo;</blockquote>
              <div className="mt-3 text-sm text-muted-foreground">— {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="section container-px">
        <h2 className="text-2xl md:text-3xl font-semibold">
          <GradientText>{home.sections.gallery.title}</GradientText>
        </h2>
        <div className="mt-4">
          <MasonryGallery images={gallery.images} />
        </div>
      </section>

      {/* Why AirPlus */}
      <section className="section container-px">
        <h2 className="text-2xl md:text-3xl font-semibold">{home.sections.why.title}</h2>
        <div className="grid gap-4 md:grid-cols-2 mt-4">
          {home.sections.why.features.map((feature) => (
            <div key={feature.title} className="glass rounded-2xl p-6 space-y-2">
              <div className="text-lg font-medium">{feature.title}</div>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section container-px">
        <div className="rounded-3xl border border-white/10 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-primary/10 to-accent/10">
          <div>
            <div className="text-2xl font-semibold">{home.sections.cta.title}</div>
            <div className="text-sm text-muted-foreground">{home.sections.cta.description}</div>
          </div>
          <Link href="#contact" className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition">
            {home.sections.cta.button}
          </Link>
        </div>
      </section>

      {/* Reviews */}
      <section className="section container-px pb-16">
        <div className="glass rounded-3xl p-6 flex items-center justify-between">
          <div>
            <div className="text-2xl font-semibold">Rated {home.sections.reviews.score} / 5</div>
            <div className="text-sm text-muted-foreground">{home.sections.reviews.count}</div>
          </div>
          <Link href="/contact" className="px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-medium hover:opacity-90 transition">
            {home.sections.reviews.button}
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section container-px">
        <h2 className="text-2xl md:text-3xl font-semibold">FAQ</h2>
        <div className="mt-3">
          <FAQ />
        </div>
      </section>

      {/* Plan Your Trek */}
      <section id="contact" className="section container-px pb-24">
        <h2 className="text-2xl md:text-3xl font-semibold">{home.sections.plan.title}</h2>
        <p className="text-sm text-muted-foreground mt-1">{home.sections.plan.description}</p>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <PlanForm />
          </div>
          <div className="space-y-3">
            <div className="glass rounded-2xl p-6 space-y-2">
              <div className="text-lg font-medium">Contact</div>
              <div className="text-sm text-muted-foreground">{contact.office.name}</div>
              <div className="text-sm text-muted-foreground">{contact.office.address}</div>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <div className="inline-flex items-center gap-2">
                  <Phone className="size-4" /> {contact.office.phones.join(", ")}
                </div>
                <div className="inline-flex items-center gap-2">
                  <Mail className="size-4" />{" "}
                  <a className="underline" href={`mailto:${contact.office.email}`}>
                    {contact.office.email}
                  </a>
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="font-medium mb-2">{contact.whyUs.title}</div>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                {contact.whyUs.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
