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
        title="Delete your Rickshaw Rush online profile"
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
          <h2>Delete your profile in the game</h2>
          <p>
            {"If you can access your guest profile in Rickshaw Rush, open "}
            <strong>
              {"Competition → Competition privacy → Delete online profile"}
            </strong>
            {
              " and confirm. This deletes your guest profile and associated online competition records, including ranks and friend challenges. Your offline game progress stays on your phone."
            }
          </p>
        </section>
        <section className="legal-section">
          <h2>Remove only your recovery backup</h2>
          <p>
            Use Profile → Account recovery to see your latest backup, back up
            now, replace the recovery key or remove the backup. Restoration uses
            the last online backup. Device settings, an in-progress checkpoint
            and Google Play purchases are separate. Use Shop to restore eligible
            purchases.
          </p>
        </section>
        <section className="legal-section">
          <h2>Request deletion through support</h2>
          <p>
            {
              "If you lost access to the profile, or Pindi Cup is temporarily unavailable, "
            }
            <a href="mailto:support@blynite.com?subject=Rickshaw%20Rush%20Pindi%20Cup%20deletion%20request">
              {"email Blynite Support to request deletion"}
            </a>
            {
              ". Include your in-game nickname, if you remember it, and mention whether you still have the device used to join. Support may ask for more information to verify which profile belongs to you. Keep your private recovery key, passwords and sign-in tokens private."
            }
          </p>
        </section>
        <section className="legal-section">
          <h2>Privacy and retention</h2>
          <p>
            Clearing app storage or uninstalling can erase local progress. It
            does not delete an online profile, free a nickname or cancel
            purchases.
          </p>
          <p>
            Deleting a profile does not automatically identify and erase every
            separate analytics or diagnostic record. Contact us for help with a
            data request.
          </p>
          <p>
            {"For details about stored data and retention, see the "}
            <Link href="/apps/rickshaw-rush/privacy">
              {"Rickshaw Rush Privacy Policy"}
            </Link>
            {"."}
          </p>
        </section>
      </article>
    </>
  );
}
