import Link from "next/link";
import { PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Rickshaw Rush Account Deletion",
  "Delete your Rickshaw Rush online profile, remove a recovery backup, or contact Blynite Support to request deletion.",
  "/apps/rickshaw-rush/delete-account",
);

export default function RickshawRushDeleteAccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Rickshaw Rush · Account deletion"
        title="Rickshaw Rush Account Deletion"
        description="Remove your online profile or recovery backup, or request help from Blynite Support."
      />
      <article
        id="page-content"
        className="container narrow-content section app-policy"
      >
        <dl className="app-policy-details">
          <div>
            <dt>Publisher</dt>
            <dd>Blynite</dd>
          </div>
          <div>
            <dt>App</dt>
            <dd>Rickshaw Rush · Android</dd>
          </div>
          <div>
            <dt>Android package</dt>
            <dd>
              <code>com.blynite.rickshawrush</code>
            </dd>
          </div>
          <div>
            <dt>Privacy contact</dt>
            <dd>
              <a href="mailto:support@blynite.com">support@blynite.com</a>
            </dd>
          </div>
          <div>
            <dt>Last updated</dt>
            <dd>
              <time dateTime="2026-12-18">December 18, 2026</time>
            </dd>
          </div>
        </dl>
        <section className="legal-section">
          <h2>Delete your Rickshaw Rush profile or backup</h2>
          <p>
            <strong>{"Remove only the online backup."}</strong>
            {
              " Open Profile → Account recovery → Turn off backup → Remove backup. This removes the online snapshot and invalidates its recovery key. You keep your profile and local progress."
            }
          </p>
          <p>
            <strong>{"Delete your online guest profile."}</strong>
            {
              " Open Profile and select Change nickname. Choose Delete online profile, or Manage online profile if you joined Pindi Cup, then follow the deletion confirmation. Cup players can also open Competition → Competition privacy → Delete online profile. Connect to the internet and wait for confirmation before uninstalling."
            }
          </p>
          <p>
            {
              "Deletion removes the associated guest account, nickname reservation, recovery backup, online leaderboard and competition records and associated notification registrations. Local progress stays on your phone. Clearing storage erases local data. Uninstalling alone leaves the server profile in place. Google Play purchase records and copies of cards or messages already shared outside the game are managed separately."
            }
          </p>
          <p>
            <strong>{"Lost access?"}</strong>
            {" Email "}
            <a href="mailto:support@blynite.com?subject=Rickshaw%20Rush%20deletion%20request">
              {"Blynite Support"}
            </a>
            {
              " to request deletion without reinstalling the game. Tell us your nickname if known, whether you still have the device, and whether you want the backup or the entire online profile removed. We may ask for information to verify ownership. Never send a recovery key, password or authentication token."
            }
          </p>
        </section>
        <section className="legal-section">
          <h2>What may remain</h2>
          <p>
            {
              "We may retain limited security, fraud prevention, dispute or legal records for as long as those purposes require. Support correspondence may be retained to verify and follow up on your request. Contact us about separate analytics or diagnostic records. Google Play purchases can be restored through the Shop with the same Play account. Deleting a game profile does not request a refund."
            }
          </p>
          <p>
            {"Read the "}
            <Link href="/apps/rickshaw-rush/privacy">
              {"Rickshaw Rush Privacy Policy"}
            </Link>
            {" for details."}
          </p>
        </section>
      </article>
    </>
  );
}
