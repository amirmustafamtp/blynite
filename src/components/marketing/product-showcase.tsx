import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { publicProducts, type Product } from "@/data/catalog";
import { Eyebrow, TextLink } from "@/components/ui";

export function StoreLink({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  return (
    <a
      className={
        compact ? "store-link-small" : "button button-primary store-button"
      }
      href={product.url}
      aria-label={`Get ${product.name} on Google Play`}
    >
      <Download size={compact ? 16 : 20} aria-hidden="true" />
      {compact ? "Google Play" : "Get it on Google Play"}
      {!compact && <ArrowUpRight size={18} aria-hidden="true" />}
    </a>
  );
}
export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className="app-card"
      style={{ "--product-tint": product.accent } as CSSProperties}
    >
      <Link
        href={`/products/${product.slug}`}
        className="app-card-art"
        aria-label={`Explore ${product.name}`}
      >
        <span className="app-card-category">{product.category}</span>
        <Image
          className="app-card-icon"
          src={product.logo}
          width={96}
          height={96}
          alt=""
        />
        <div className="app-card-screen">
          <Image
            src={product.screenshots[0].src}
            alt={product.screenshots[0].alt}
            width={product.screenshots[0].width}
            height={product.screenshots[0].height}
            sizes="(max-width: 700px) 170px, 220px"
          />
        </div>
        <span className="app-card-open">
          <ArrowUpRight size={21} aria-hidden="true" />
        </span>
      </Link>
      <div className="app-card-copy">
        <span className="app-platform">
          Android · {product.group === "Apps" ? "App" : "Game"}
        </span>
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{product.description}</p>
        <div className="app-card-links">
          <TextLink href={`/products/${product.slug}`}>View details</TextLink>
          <StoreLink product={product} compact />
        </div>
      </div>
    </article>
  );
}
export function ProductCollection({ group }: { group: "Apps" | "Games" }) {
  return (
    <section
      className={`section app-collection ${group === "Games" ? "soft-section" : ""}`}
      id={group.toLowerCase()}
    >
      <div className="container">
        <div className="section-head-row">
          <div>
            <Eyebrow>
              {group === "Apps"
                ? "Apps · Everyday, made easier"
                : "Games · A little room to play"}
            </Eyebrow>
            <h2>
              {group === "Apps"
                ? "Tools for your everyday."
                : "Find your next little adventure."}
            </h2>
          </div>
          <p>
            {group === "Apps"
              ? "Make space for movement, better routines, and the things you need to get done."
              : "Drive through Pindi, sort colorful puzzles, or practice your numbers. Find a world you’ll want to return to."}
          </p>
        </div>
        <div className="app-grid">
          {publicProducts
            .filter((p) => p.group === group)
            .map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
        </div>
      </div>
    </section>
  );
}
export function ProductPreview() {
  const featured = [
    publicProducts.find((p) => p.slug === "women-fitness")!,
    publicProducts.find((p) => p.slug === "hearth-and-hue")!,
  ];
  return (
    <>
      <div className="section-head-row">
        <div>
          <Eyebrow>Apps &amp; Games by Blynite</Eyebrow>
          <h2>
            Made by Blynite.
            <br />
            Ready to explore.
          </h2>
        </div>
        <div>
          <p>
            Practical apps. Playful worlds.
            <br />
            Discover what we’re building.
          </p>
          <TextLink href="/products">Explore all Apps &amp; Games</TextLink>
        </div>
      </div>
      <div className="app-featured-grid">
        {featured.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
export function ProductSupport({ product }: { product: Product }) {
  return (
    <section className="product-support soft-section">
      <div className="container">
        <div>
          <Eyebrow>Here to help</Eyebrow>
          <h2>Questions about {product.name.split(":")[0]}?</h2>
          <p>
            Get help with the app or find out how your information is handled.
          </p>
        </div>
        <div className="product-support-links">
          <a href={`mailto:${product.supportEmail}`}>
            Contact support <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <Link href={product.privacyPath}>
            Privacy policy <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
