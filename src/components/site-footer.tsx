import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram } from "lucide-react";
import logoCreamAsset from "@/assets/logo-cream.png.asset.json";


export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="mt-24 bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <img
              src={logoCreamAsset.url}
              alt="Livssentials.co"
              className="h-7 w-auto"
            />

            <p className="mt-4 text-xs leading-relaxed text-cream/60">
              Where fashion meets lifestyle. Contemporary essentials made in
              small runs in Accra, Ghana.
            </p>
            <div className="mt-8">
              <p className="eyebrow text-cream/50">Join the list</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSent(true);
                }}
                className="mt-4 flex max-w-xs items-center gap-2 border-b border-cream/25 pb-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent text-xs tracking-[0.08em] text-cream placeholder:text-cream/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-cream/70 hover:text-cream"
                >
                  Sign up
                </button>
              </form>
              {sent ? (
                <p className="mt-3 text-[11px] text-cream/60">
                  Thank you — we'll be in touch.
                </p>
              ) : null}
            </div>
          </div>

          <FooterCol title="Shop">
            <FooterLink to="/shop">All pieces</FooterLink>
            <FooterLink to="/collections">Collections</FooterLink>
            <FooterLink to="/shop">New arrivals</FooterLink>
          </FooterCol>

          <FooterCol title="House">
            <FooterLink to="/about">Our story</FooterLink>
            <FooterLink to="/journal">Journal</FooterLink>
            <FooterLink to="/about">Sustainability</FooterLink>
          </FooterCol>

          <FooterCol title="Care">
            <FooterLink to="/about">Shipping</FooterLink>
            <FooterLink to="/about">Returns</FooterLink>
            <FooterLink to="/about">Contact</FooterLink>
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-cream/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] uppercase tracking-[0.2em] text-cream/40">
            © {new Date().getFullYear()} Livssentials.co · Accra, Ghana
          </p>
          <a
            href="https://www.instagram.com/livssentials.co/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-cream/60 hover:text-cream"
          >
            <Instagram className="h-4 w-4" strokeWidth={1.25} />
            @livssentials.co
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="eyebrow text-cream/50">{title}</p>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  to,
  children,
}: {
  to: "/shop" | "/collections" | "/about" | "/journal";
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        to={to}
        className="text-xs text-cream/70 transition-colors hover:text-cream"
      >
        {children}
      </Link>
    </li>
  );
}
