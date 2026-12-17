import Link from "next/link";
import type { AppPrivacyPolicy } from "./types";

// Owner-supplied December 18, 2026 policy for Rickshaw Rush build 41.
export const rickshawRushPolicy: AppPrivacyPolicy = {
  slug: "rickshaw-rush",
  name: "Rickshaw Rush",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Rickshaw Rush: Rawalpindi — local progress, online profiles and scores, account recovery, ads and purchases, optional analytics and crash reports, and deletion choices.",
  status: "published",
  effectiveDate: "2026-12-18",
  dateLabel: "Last updated",
  hideDirectoryLink: true,
  sections: [
    {
      id: "about-this-policy",
      title: "About this policy",
      content: (
        <>
          <p>
            {
              "This policy covers Rickshaw Rush: Rawalpindi for Android, including guest play and optional online features."
            }
          </p>
          <p>
            {"Android package: "}
            <code>{"com.blynite.rickshawrush"}</code>
            {"."}
          </p>
        </>
      ),
    },
    {
      id: "playing-offline-and-saving-your-progress",
      title: "Playing offline and saving your progress",
      content: (
        <>
          <p>
            {
              "You can play offline without choosing a public nickname. Rickshaw Rush keeps progress, settings, Coins, rewards, vehicles, custom plates and checkpoints in the app’s private storage. We check saved files for damage and keep a local recovery copy. The game does not encrypt those files itself. Android automatic backup is disabled. Device transfer tools may operate separately. The game uses the device date for daily challenges and vibration when enabled. Its maps do not use GPS."
            }
          </p>
          <p>
            {
              "Clearing app storage or uninstalling can erase local progress. It does not delete an online profile, free a nickname or cancel purchases. If you want to keep your progress, enable Account recovery and check your latest backup first."
            }
          </p>
        </>
      ),
    },
    {
      id: "online-profile-scores-and-invitations",
      title: "Online profile, scores and invitations",
      content: (
        <>
          <p>
            {
              "You can choose a public nickname. Firebase Authentication provides a guest identifier. Firebase App Check and Google Play Integrity help verify requests. Our hosting provider may receive network information such as IP addresses. We process identifiers, nicknames, game results, attempts, invitations, referral credits, reports and anti-abuse records to operate these features."
            }
          </p>
          <p>
            {
              "New named profiles start with automatic score posting enabled. Your nickname, Overall XP, best eligible Pindi Rush scores and rankings can appear on public Weekly and All-Time boards. Offline results may sync when you reconnect. Turn off Auto-post in Profile to stop future automatic submissions. Previously posted results remain visible. Pindi Cup and friend challenges have separate standings. We check submitted runs using game inputs and keep a digest with the verified result."
            }
          </p>
          <p>
            {
              "Shared cards, codes or links can include a nickname, result, badge or invitation. Recipients can forward them. The app you share through handles that content under its own policy. We use invitation and installation referral information to open challenges and apply eligible in-game rewards. If you enable competition alerts, Firebase Cloud Messaging uses a registration token to deliver notifications. Manage alerts in Competition or Android notification settings."
            }
          </p>
        </>
      ),
    },
    {
      id: "optional-account-recovery",
      title: "Optional account recovery",
      content: (
        <>
          <p>
            {
              "If you enable backup, we store a copy of your game progress linked to your guest profile, including scores, Coins, rewards, Garage choices and custom plate. We also store your posting preference and a verification digest of your recovery key. Avoid personal information in nicknames and plates. Keep the key private. Someone with the key may be able to restore your profile. We will never ask you to email it."
            }
          </p>
          <p>
            {
              "Use Profile → Account recovery to see your latest backup, back up now, replace the recovery key or remove the backup. Restoration uses the last online backup. Device settings, an in-progress checkpoint and Google Play purchases are separate. Use Shop to restore eligible purchases."
            }
          </p>
        </>
      ),
    },
    {
      id: "ads-coins-and-google-play-purchases",
      title: "Ads, Coins and Google Play purchases",
      content: (
        <>
          <p>
            {
              "Coins are in-game currency with no cash value. The game can show banner ads and offer optional rewarded ads for benefits such as Coins or a wheel spin. Removing banners leaves optional rewarded ads available. Google Play processes real-money purchases. The game checks product identifiers, purchase status and tokens to verify and restore purchases. We do not ask you to enter card details in the game."
            }
          </p>
          <p>
            {
              "Google AdMob and Google’s User Messaging Platform may process IP-derived general location, interactions, device or account identifiers and diagnostic information, including crash information, to serve and measure ads, manage privacy choices and prevent fraud. This can occur before you select a reward. We disable ad personalization and exclude the Android advertising ID permission. Use Settings → Credits & privacy → Ads & privacy for available Google privacy controls. See "
            }
            <a href="https://policies.google.com/privacy">
              {"Google’s privacy policy"}
            </a>
            {"."}
          </p>
        </>
      ),
    },
    {
      id: "optional-gameplay-analytics-and-crash-reports",
      title: "Optional gameplay analytics and crash reports",
      content: (
        <>
          <p>
            {
              "Both options start off. Choose either, both or neither and change your choices on this device in Settings → Analytics & crashes. These controls are separate from advertising, account recovery and online play."
            }
          </p>
          <p>
            {
              "With gameplay analytics enabled, Google Analytics for Firebase receives app identifiers, device and session information, interactions, ride results, progression, rewards, purchases, ad events and performance measurements. We use them to understand where players return, encounter difficulty or experience slow performance. Our custom events exclude public nicknames, custom plate text, recovery keys, invitation codes and payment tokens."
            }
          </p>
          <p>
            {
              "With crash reporting enabled, Firebase Crashlytics helps diagnose failures using installation identifiers, device and app details, stack traces and game screen or script locations. Reports can be held locally and sent after a later launch. Turning reporting off requests removal of unsent crash reports. It cannot recall data already sent. Google’s services can process information under their own retention schedules."
            }
          </p>
        </>
      ),
    },
    {
      id: "deletion-and-support",
      title: "Deletion and support",
      content: (
        <>
          <p>
            {"Use the "}
            <Link href="/apps/rickshaw-rush/delete-account">
              {"account deletion instructions"}
            </Link>
            {
              " to remove an online profile or just its backup. Please use the privacy contact above for questions about information already sent to our services. Keep private keys and credentials out of support messages."
            }
          </p>
        </>
      ),
    },
    {
      id: "retention-service-providers-and-your-choices",
      title: "Retention, service providers and your choices",
      content: (
        <>
          <p>
            {
              "Local records remain until the game replaces them or you reset, clear or uninstall the app. We keep online profile data while the profile is active. You can remove your recovery backup separately. When we delete your profile, we remove associated online records. We may keep limited records for as long as needed to investigate abuse, resolve disputes or meet legal obligations. Deleting a profile does not automatically identify and erase every separate analytics or diagnostic record. Contact us for help with a data request."
            }
          </p>
          <p>
            {
              "Our hosting provider and Google services process data to support the features described above. The game uses encrypted connections for network transfers. Google applies its own retention practices to data it controls. Learn about "
            }
            <a href="https://firebase.google.com/support/privacy">
              {"Firebase privacy and security"}
            </a>
            {" and "}
            <a href="https://policies.google.com/technologies/partner-sites">
              {"how Google uses data from apps"}
            </a>
            {"."}
          </p>
          <p>
            {
              "If you email us, we receive your email address, message and any attachments you send. We use these to respond, verify requests and resolve issues. We keep correspondence as needed for follow-up, dispute resolution and legal obligations. Email providers process it for delivery and storage."
            }
          </p>
          <p>
            {"We update this page when our practices change. You can contact "}
            <a href="mailto:support@blynite.com">{"Blynite Support"}</a>
            {" about this policy or your data."}
          </p>
        </>
      ),
    },
  ],
};
