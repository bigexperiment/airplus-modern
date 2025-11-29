import Link from "next/link";
import { getContactContent } from "@/lib/content";
import { Patrick_Hand } from "next/font/google";

const hand = Patrick_Hand({ subsets: ["latin"], weight: "400", variable: "--font-hand" });

export default async function Footer() {
  const year = new Date().getFullYear();
  const contact = await getContactContent();

  return (
    <footer className="mt-10 border-t border-white/10">
      <div className="container-px py-8 text-sm text-muted-foreground flex flex-col gap-4">
        <div className={`${hand.className} text-base md:text-lg text-foreground/90`}>
          <Link href="/director" className="hover:underline">
            &ldquo;Welcome to AirPlus Nepal — seamless, memorable adventures.&rdquo;{" "}
            <span className="text-muted-foreground">— Director</span>
          </Link>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div>
            © {year} AirPlus Nepal • Reg: {contact.company.registered} • License: {contact.company.tourismLicense} • VAT:{" "}
            {contact.company.vat}
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/treks" className="hover:text-foreground">
              Treks
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
