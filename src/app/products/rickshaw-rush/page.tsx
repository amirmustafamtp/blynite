import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  MapPin,
  Star,
  WifiOff,
  Paintbrush,
} from "lucide-react";
import { publicProducts } from "@/data/catalog";
import { pageMetadata } from "@/lib/metadata";
import {
  ProductCard,
  StoreLink,
} from "@/components/marketing/product-showcase";
import { RickshawScene } from "./rickshaw-scene";
import styles from "./rickshaw-rush.module.css";

const game = publicProducts.find(
  (product) => product.slug === "rickshaw-rush",
)!;
const route = "/products/rickshaw-rush";
const baseMetadata = pageMetadata(game.name, game.description, route);
export const metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: "/products/rickshaw-rush/world.webp",
        width: 1600,
        height: 800,
        alt: "Rickshaw Rush — a colorful rickshaw on the streets of Rawalpindi",
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: ["/products/rickshaw-rush/world.webp"],
  },
};

const stops = [
  {
    place: "Raja Bazaar",
    title: "Chai waits for no one.",
    description:
      "Deliver chai and biryani through busy streets. Find a gap, keep your cargo safe, and chase that three-star finish.",
  },
  {
    place: "Murree Road",
    title: "The Metrobus has company.",
    description:
      "Weave past bikes and time your Boost. From a Metrobus race to a wedding procession, every mission brings a different kind of rush.",
  },
  {
    place: "Pindi Ki Sair",
    title: "No delivery. Just the drive.",
    description:
      "Set out for a longer run, collect fuel, dodge roadworks, and see how far you can go before the tank runs dry.",
  },
];
const captions = [
  "Find your way through Pindi",
  "Race the Metrobus",
  "Deliver the chai. Earn your stars.",
  "Make the rickshaw yours",
];

export default function RickshawRushPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <Link className={styles.back} href="/products#games">
            <ArrowLeft size={16} aria-hidden="true" />
            All Games
          </Link>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <Image
                className={styles.wordmark}
                src="/products/rickshaw-rush/wordmark.webp"
                alt="Rickshaw Rush: Rawalpindi"
                width={600}
                height={327}
                priority
              />
              <h1>
                Small ride.
                <br />
                Big Pindi energy.
              </h1>
              <p>
                Dodge the traffic. Deliver the chai. Race the Metrobus. Your
                next adventure is a rickshaw ride through Rawalpindi.
              </p>
              <div className={styles.heroActions}>
                <StoreLink product={game} />
                <a className={styles.watchLink} href="#gameplay">
                  See the gameplay
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
              <p className={styles.heroNote}>
                <MapPin size={15} aria-hidden="true" />
                Rawalpindi, Pakistan <span>·</span> Arcade driving for Android
              </p>
            </div>
            <RickshawScene />
          </div>
        </div>
      </section>
      <div id="page-content">
        <div className={styles.ticketStrip}>
          <div className={`container ${styles.ticketGrid}`}>
            <div>
              <Star aria-hidden="true" />
              <p>
                <strong>17 missions</strong>
                <span>One city. Plenty of stories.</span>
              </p>
            </div>
            <div>
              <WifiOff aria-hidden="true" />
              <p>
                <strong>Take it offline</strong>
                <span>Play missions without an account.</span>
              </p>
            </div>
            <div>
              <Paintbrush aria-hidden="true" />
              <p>
                <strong>Your ride, your style</strong>
                <span>Truck art, lights, and custom plates.</span>
              </p>
            </div>
          </div>
        </div>
        <section id="features" className={styles.citySection}>
          <div className={`container ${styles.cityGrid}`}>
            <div className={styles.cityIntro}>
              <span className={styles.sectionLabel}>A city with character</span>
              <h2>
                Not your
                <br />
                average commute.
              </h2>
              <p>
                Hot chai. Busy bazaars. A baraat that has other plans. Get
                behind the wheel in a city where the next corner always has a
                story.
              </p>
              <p>
                Listen for Punjabi reactions along the way. Play in English,
                Urdu, or Roman Urdu.
              </p>
            </div>
            <div className={styles.stops}>
              {stops.map((stop) => (
                <div className={styles.stop} key={stop.place}>
                  <span className={styles.stopDot} />
                  <span className={styles.place}>{stop.place}</span>
                  <h3>{stop.title}</h3>
                  <p>{stop.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className={styles.world} aria-labelledby="rr-world-title">
          <Image
            src="/products/rickshaw-rush/world.webp"
            fill
            sizes="100vw"
            alt="A decorated green-and-yellow rickshaw driving through a sunlit Rawalpindi bazaar"
          />
          <div className={`container ${styles.worldCopy}`}>
            <span className={styles.sectionLabel}>
              Welcome to your neighborhood
            </span>
            <h2 id="rr-world-title">
              A little chaos.
              <br />A lot of Pindi.
            </h2>
            <p>From Raja Bazaar to Saddar, the journey is half the fun.</p>
          </div>
        </section>
        <section id="gameplay" className={styles.gameplay}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.sectionLabel}>
                  Inside Rickshaw Rush
                </span>
                <h2>This is how we roll.</h2>
              </div>
              <p>
                Real game screens from Google Play. Swipe or scroll to take a
                look.
              </p>
            </div>
            <div
              className={`product-gallery ${styles.gallery}`}
              role="region"
              aria-label="Rickshaw Rush: Rawalpindi screenshots"
              tabIndex={0}
            >
              {game.screenshots.map((shot, i) => (
                <figure key={shot.src}>
                  <Image
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    sizes="(max-width: 700px) 78vw, 280px"
                  />
                  <figcaption>{captions[i]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className={styles.garage}>
          <div className={`container ${styles.garageGrid}`}>
            <div className={styles.garageArt}>
              <Image
                src="/products/rickshaw-rush/rickshaw.webp"
                width={832}
                height={688}
                alt="Classic green Rickshaw Rush rickshaw with floral truck art, decorative lights, and a Pindi plate"
                sizes="(max-width: 700px) 90vw, 480px"
              />
              <span>Made for a little personality.</span>
            </div>
            <div>
              <span className={styles.sectionLabel}>Next stop: the garage</span>
              <h2>
                A little truck art.
                <br />A lot of you.
              </h2>
              <p>
                Put your earned Coins to work. Add truck art, lights, and a
                custom number plate, then head back out in a rickshaw that feels
                like yours.
              </p>
              <ul>
                <li>Make it shine with garage customizations.</li>
                <li>Replay missions for a three-star finish.</li>
                <li>
                  Complete all four weekly challenges to unlock Festival Paint.
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className={styles.faqSection}>
          <div className={`container ${styles.faqGrid}`}>
            <div>
              <span className={styles.sectionLabel}>
                Before you hit the road
              </span>
              <h2>Good to know.</h2>
              <p>Pick up a ride whenever you have a little time to play.</p>
            </div>
            <div className={`product-faq ${styles.faq}`}>
              {game.faq.map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className={`product-support ${styles.support}`}>
          <div className="container">
            <div>
              <h2>Need a hand?</h2>
              <p>Get help with Rickshaw Rush or manage your online profile.</p>
            </div>
            <div className="product-support-links">
              <a href="mailto:support@blynite.com">
                Contact support
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link href="/apps/rickshaw-rush/delete-account">
                Account deletion
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href={game.privacyPath}>
                Privacy policy
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
        <section className={styles.download}>
          <div className="container">
            <Image src={game.logo} width={76} height={76} alt="" />
            <p>Rickshaw Rush: Rawalpindi</p>
            <h2>
              Your city is calling.
              <br />
              Let’s take a ride.
            </h2>
            <StoreLink product={game} />
            <span>
              Available on Android · Contains ads and in-app purchases
            </span>
          </div>
        </section>
        <section className={styles.related}>
          <div className="container">
            <div className={styles.sectionHead}>
              <h2>More worlds to explore.</h2>
              <Link className={styles.allGames} href="/products#games">
                All Games
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="app-featured-grid">
              {publicProducts
                .filter((p) => p.group === "Games" && p.slug !== game.slug)
                .slice(0, 2)
                .map((p) => (
                  <ProductCard product={p} key={p.slug} />
                ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
