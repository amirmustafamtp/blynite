import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { ProductCollection } from "@/components/marketing/product-showcase";
import { publicProducts } from "@/data/catalog";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Apps & Games",
  "Explore Blynite’s Android apps and games. Discover home workouts, useful tools, calmer routines, colorful puzzles, and arcade driving adventures.",
  "/products",
);
export default function ProductsPage() {
  return (
    <>
      <section className="showcase-hero dark-section">
        <div className="container showcase-hero-grid">
          <div>
            <Eyebrow light>Our products · Apps &amp; Games</Eyebrow>
            <h1>
              Useful every day.
              <br />
              <span>Enjoyable every time.</span>
            </h1>
            <p>
              Explore apps that support your everyday routines and games that
              make room for a little discovery. Designed and built by Blynite.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="#apps">
                Explore Apps <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a className="button button-secondary" href="#games">
                Explore Games <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="showcase-meta">
              <span>
                {publicProducts.filter((p) => p.group === "Apps").length}{" "}
                everyday apps
              </span>
              <span>
                {publicProducts.filter((p) => p.group === "Games").length} games
                to discover
              </span>
              <span>Available on Android</span>
            </div>
          </div>
          <div className="showcase-icons" aria-label="Explore Blynite products">
            {publicProducts.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                aria-label={`Explore ${p.name}`}
                data-featured={p.slug === "rickshaw-rush" ? "true" : undefined}
                style={{ background: p.accent }}
              >
                <Image src={p.logo} width={112} height={112} alt="" />
                <span>{p.name.split(":")[0]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div id="page-content">
        <ProductCollection group="Apps" />
        <ProductCollection group="Games" />
      </div>
      <section className="product-catalog-footer">
        <div className="container">
          <Eyebrow>Thoughtfully built. Always evolving.</Eyebrow>
          <h2>Have a question or an idea?</h2>
          <p>
            We’d love to hear how you use our products and what you’d like to
            see next.
          </p>
          <Link href="/contact" className="text-link">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
