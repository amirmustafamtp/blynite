import Link from "next/link";
import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy including optional Pindi Cup competition.
export const rickshawRushPolicy: AppPrivacyPolicy = {
  slug: "rickshaw-rush",
  name: "Rickshaw Rush",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Rickshaw Rush — local saves, optional rewarded ads, Pindi Cup competition, online profile deletion, and support.",
  status: "published",
  effectiveDate: "2026-12-14",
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
              "This policy covers Blynite’s Rickshaw Rush for Android, including optional Pindi Cup competition, package "
            }
            <code>{"com.blynite.rickshawrush"}</code>
            {"."}
          </p>
        </>
      ),
    },
    {
      id: "offline-play-and-local-saves",
      title: "Offline play and local saves",
      content: (
        <>
          <p>
            {
              "You can play the game without signing in, using the internet, or enabling ads. The game saves settings, checkpoints, scores, achievements, earnings, reward records and garage choices in private app storage on your device. It uses the device’s date for daily challenges. Your custom number plate and offline scores stay local. Pindi Cup uses a separate online leaderboard. Please avoid putting personal information on a custom plate."
            }
          </p>
          <p>
            {
              "Android restricts access to the game’s private storage. Rickshaw Rush checks saved files for damage and keeps a local recovery copy. The game itself does not encrypt those files. It has no cloud save service. Android automatic backup is disabled for this app. Device manufacturers may offer separate device transfer tools."
            }
          </p>
          <p>
            {
              "The game keeps local records until it replaces or resets them, you clear the app’s storage or you uninstall the game. To delete them, open "
            }
            <strong>
              {
                "Android Settings → Apps → Rickshaw Rush → Storage → Clear storage"
              }
            </strong>
            {
              " or uninstall the game. This removes your progress on that device. Blynite has no remote copy to restore. The game uses vibration when enabled. Its maps do not use your GPS location."
            }
          </p>
        </>
      ),
    },
    {
      id: "optional-rewarded-ads",
      title: "Optional rewarded ads",
      content: (
        <>
          <p>
            {
              "If eligible, you may see an optional rewarded ad offer after a successful delivery. The game does not ask for your age or date of birth. Selecting it can earn 25 in-game rupees after Google confirms the reward. Those rupees can only be used in the game and cannot be transferred or exchanged for money. Choosing to skip or close an ad keeps your original delivery payout."
            }
          </p>
          <p>
            {
              "Blynite uses Google AdMob and the Google User Messaging Platform. When you play online, Google may receive data when the app checks whether a regional privacy choice is required, asks for your choice or prepares an eligible ad, including before you choose to watch an ad. Depending on the feature, Google may process your IP address and general location derived from it, ad or app interactions, diagnostics and device or account identifiers. Google uses this data to provide and measure ads, manage privacy choices and detect fraud. The app excludes the Android advertising ID permission, disables ad personalization and does not request device location or send your game saves or custom plate to Google. Google’s SDK can still process data for the purposes described here. Google explains its processing and retention in its "
            }
            <a href="https://policies.google.com/privacy">{"Privacy Policy"}</a>
            {"."}
          </p>
          <p>
            {"Open "}
            <strong>{"Settings → Credits & privacy → Ads & privacy"}</strong>
            {
              " for privacy information and, where Google provides the control, "
            }
            <strong>{"Google privacy choices"}</strong>
            {
              " to review or update your choices. The game displays Google’s privacy form when required by the SDK. You can skip every ad offer and play offline. Offline play prevents the game from making ad requests while disconnected."
            }
          </p>
        </>
      ),
    },
    {
      id: "optional-pindi-cup-competition",
      title: "Optional Pindi Cup competition",
      content: (
        <>
          <p>
            {
              "You can join Pindi Cup as a guest through the Competition menu. Firebase Authentication assigns a guest account ID. Firebase App Check and Google Play Integrity check that the request comes from the game. These services process authentication tokens and app or device integrity information. Our hosting provider may receive network request metadata, including IP addresses, when the app connects."
            }
          </p>
          <p>
            {
              "Blynite stores your preset nickname, guest identifier, competition scores, attempts, friend challenges, reports and information used to prevent abuse. When you submit a run, the server checks its game inputs to verify the result. It stores a digest of the inputs with the verified result. This is separate from your offline save and earned in-game rupees."
            }
          </p>
          <p>
            {
              "Other players can see your nickname, weekly best and rank on the leaderboard. A friend you challenge can see the relevant game result. A shared challenge link or share card can show your nickname and challenge score to people who receive it. Sharing through another app is your choice. That app handles the content under its own privacy policy."
            }
          </p>
          <p>
            {"You can request deletion in "}
            <strong>
              {"Competition → Competition privacy → Delete online profile"}
            </strong>
            {
              " when you are signed in and the service is available. You can also "
            }
            <Link href="/apps/rickshaw-rush/delete-account">
              {"request deletion on Blynite’s website"}
            </Link>
            {
              ". We check that the request applies to your profile before deleting it. Deletion covers your guest account and associated competition records. We may retain some information where necessary for security, fraud prevention or legal obligations. Online profile deletion leaves your offline progress on your device."
            }
          </p>
        </>
      ),
    },
    {
      id: "email-and-third-party-services",
      title: "Email and third-party services",
      content: (
        <>
          <p>
            {"For support or privacy questions, email "}
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {
              ". Please avoid including sensitive information. If you email us separately from the game, Blynite receives your email address, message and anything you choose to include. We use that information to respond and retain it as needed for follow-up, dispute resolution and legal obligations. Email providers process the message for delivery and storage. See Blynite’s "
            }
            <a href="https://www.blynite.com/privacy">
              {"website and contact privacy policy"}
            </a>
            {"."}
          </p>
          <p>
            {
              "Google Play, Android and your device manufacturer have their own privacy practices for the services they provide. If changes to Rickshaw Rush affect how it handles data, Blynite will update this policy."
            }
          </p>
        </>
      ),
    },
  ],
};
