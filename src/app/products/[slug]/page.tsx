import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDown } from "lucide-react";
import type { CSSProperties } from "react";
import { publicProducts } from "@/data/catalog";
import { Eyebrow } from "@/components/ui";
import {
  ProductCard,
  ProductSupport,
  StoreLink,
} from "@/components/marketing/product-showcase";
import { pageMetadata } from "@/lib/metadata";
export function generateStaticParams() {
  return publicProducts
    .filter((p) => p.slug !== "rickshaw-rush")
    .map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = publicProducts.find((p) => p.slug === slug);
  return p ? pageMetadata(p.name, p.description, `/products/${slug}`) : {};
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = publicProducts.find((p) => p.slug === slug);
  if (!p) notFound();
  const related = publicProducts
    .filter((item) => item.group === p.group && item.slug !== p.slug)
    .slice(0, 2);
  return (
    <>
      <section
        className="product-detail-hero dark-section"
        style={{ "--product-tint": p.accent } as CSSProperties}
      >
        <div className="container">
          <Link
            className="product-back"
            href={`/products#${p.group.toLowerCase()}`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All {p.group}
          </Link>
          <div className="product-detail-grid">
            <div className="product-detail-copy">
              <div className="product-identity">
                <Image src={p.logo} width={76} height={76} alt="" />
                <div>
                  <p className="app-platform">{p.category} · Android</p>
                  <p className="product-name">{p.name}</p>
                </div>
              </div>
              <h1>{p.headline}</h1>
              <p className="product-detail-description">{p.description}</p>
              <div className="button-row">
                <StoreLink product={p} />
                <a href="#features" className="product-explore">
                  Explore the {p.group === "Games" ? "game" : "app"}
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="product-byline">Designed and built by Blynite</p>
            </div>
            <div className="product-device-stage">
              <div className="product-stage-orbit" />
              <Image
                className="product-hero-shot shot-back"
                src={p.screenshots[1].src}
                width={p.screenshots[1].width}
                height={p.screenshots[1].height}
                alt={p.screenshots[1].alt}
                sizes="(max-width: 700px) 150px, 230px"
                priority
              />
              <Image
                className="product-hero-shot shot-front"
                src={p.screenshots[0].src}
                width={p.screenshots[0].width}
                height={p.screenshots[0].height}
                alt={p.screenshots[0].alt}
                sizes="(max-width: 700px) 170px, 260px"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      <div id="page-content">
        <section className="section" id="features">
          <div className="container">
            <div className="product-intro">
              <Eyebrow>
                {p.group === "Games" ? "Meet your next game" : "A closer look"}
              </Eyebrow>
              <div>
                <h2>
                  {p.group === "Games"
                    ? "A world worth returning to."
                    : "Made to fit into your day."}
                </h2>
                <p>{p.intro}</p>
              </div>
            </div>
            <div className="product-benefits">
              {p.features.map((f, i) => (
                <div key={f.title}>
                  <span className="mono">0{i + 1}</span>
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section soft-section product-gallery-section">
          <div className="container">
            <div className="section-head-row">
              <div>
                <Eyebrow>
                  {p.group === "Games" ? "Inside the game" : "See it in action"}
                </Eyebrow>
                <h2>Take a look around.</h2>
              </div>
              <p>Real screenshots from {p.name} on Google Play.</p>
            </div>
            <div
              className="product-gallery"
              role="region"
              aria-label={`${p.name} screenshots`}
              tabIndex={0}
            >
              {p.screenshots.map((shot, i) => (
                <figure key={shot.src}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 700px) 75vw, 280px"
                  />
                  <figcaption>
                    0{i + 1} / {p.name.split(":")[0]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <Eyebrow>Getting started</Eyebrow>
            <h2>A few simple steps.</h2>
            <div className="product-steps">
              {p.steps.map((s, i) => (
                <div key={s.title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section product-faq-section">
          <div className="container product-faq-grid">
            <div>
              <Eyebrow>Good to know</Eyebrow>
              <h2>A little more detail.</h2>
              <p>{p.note}</p>
            </div>
            <div className="product-faq">
              {p.faq.map((f) => (
                <details key={f.question}>
                  <summary>
                    {f.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <ProductSupport product={p} />
        <section className="section product-download dark-section">
          <div className="container">
            <Image src={p.logo} width={80} height={80} alt="" />
            <Eyebrow light>Ready when you are</Eyebrow>
            <h2>
              {p.group === "Games"
                ? "Your next adventure starts here."
                : "Make it part of your day."}
            </h2>
            <p>Discover {p.name} on Android.</p>
            <StoreLink product={p} />
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="section-head-row">
              <div>
                <Eyebrow>More from Blynite</Eyebrow>
                <h2>Keep exploring.</h2>
              </div>
              <Link href="/products" className="text-link">
                All Apps &amp; Games <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="app-featured-grid">
              {related.map((r) => (
                <ProductCard product={r} key={r.slug} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
