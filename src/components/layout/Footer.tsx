import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { InstagramIcon, YoutubeIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { Logo } from "@/components/brand/Logo";
import { SITE } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "All Finishes", href: "/shop" },
      { label: "Light Tones", href: "/shop?tone=light" },
      { label: "Warm Tones", href: "/shop?tone=warm" },
      { label: "Cool Tones", href: "/shop?tone=cool" },
      { label: "Dark Tones", href: "/shop?tone=dark" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Coverage Calculator", href: "/calculator" },
      { label: "Installation Guides", href: "/guides" },
      { label: "Project Gallery", href: "/gallery" },
      { label: "About Us", href: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Delivery & Returns", href: "/delivery-returns" },
      { label: "Warranty", href: "/warranty" },
      { label: "Trade & Wholesale", href: "/wholesale" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="hairline bg-surface">
      <div className="container-tf py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Logo variant="full" />
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Premium stone carpet and marble resin systems engineered for a
              flawless, seamless finish. Built to last. Designed to stand out.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-muted">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-fg"
              >
                <Mail width={15} height={15} /> {SITE.email}
              </a>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-fg"
              >
                <Phone width={15} height={15} /> {SITE.phone}
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-fg">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 border-t border-line pt-10 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-fg">
              Join the THINK FORTE list
            </h3>
            <p className="mt-2 text-sm text-muted">
              Be first to see new finishes, get expert install tips and early
              access to seasonal offers. No spam, ever.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p className="text-xs text-faint">
              &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-faint">
              <Link href="/privacy" className="transition-colors hover:text-fg">
                Privacy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-fg">
                Terms
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4 text-faint">
            <a href={SITE.social.instagram} aria-label="Instagram" className="transition-colors hover:text-fg">
              <InstagramIcon size={18} />
            </a>
            <a href={SITE.social.youtube} aria-label="YouTube" className="transition-colors hover:text-fg">
              <YoutubeIcon size={18} />
            </a>
            <a href={SITE.social.facebook} aria-label="Facebook" className="transition-colors hover:text-fg">
              <FacebookIcon size={18} />
            </a>
          </div>
          <div className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-faint">
            <span className="rounded-xs border border-line px-2 py-1">Visa</span>
            <span className="rounded-xs border border-line px-2 py-1">Mastercard</span>
            <span className="rounded-xs border border-line px-2 py-1">Amex</span>
            <span className="rounded-xs border border-line px-2 py-1">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
