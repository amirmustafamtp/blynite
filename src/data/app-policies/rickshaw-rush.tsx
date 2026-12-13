import type { AppPrivacyPolicy } from "./types";

// Owner-reviewed policy for the optional rewarded-ads edition.
export const rickshawRushPolicy: AppPrivacyPolicy = {
  slug: "rickshaw-rush",
  name: "Rickshaw Rush",
  platform: "Android",
  version: "0.1.0 (3)",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Rickshaw Rush — offline play, local saves, optional rewarded ads, Google privacy choices, and support.",
  status: "published",
  effectiveDate: "2026-12-13",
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
              "This policy covers the rewarded-ads edition of Blynite’s Rickshaw Rush for Android, version 0.1.0 (3), package "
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
              "You can play the game offline and without signing in. When online, the advertising services described below may make requests even if you do not choose to watch an ad. The game saves settings, checkpoints, scores, achievements, earnings, reward records and garage choices in private app storage on your device. It uses the device’s date for daily challenges. Your number plate and leaderboard stay local. Please avoid putting personal information on a custom plate."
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
              "Rewarded offers are available by default when eligible. Each video is optional and starts only after you select "
            }
            <strong>{"Watch ad"}</strong>
            {
              ". There is no custom adult checkbox or global enable-ads step, and the game does not ask for your date of birth. Rickshaw Rush is intended for players aged 13 and over. If eligible, you may see an offer after a successful delivery. Selecting it can earn 25 in-game rupees after Google confirms the reward. Those rupees can only be used in the game and cannot be transferred or exchanged for money. Choosing to skip or close an ad keeps your original delivery payout."
            }
          </p>
          <p>
            {
              "Blynite uses Google AdMob and the Google User Messaging Platform. Google's SDKs may make background consent-status and ad-loading requests even if you do not watch a video. Google may receive data when the app checks privacy requirements or requests, loads and displays ads. Depending on the feature, Google may process your IP address and general location derived from it, ad or app interactions, diagnostics and device or account identifiers. Google uses this data to provide and measure ads, manage privacy choices and detect fraud. The app excludes the Android advertising ID permission, uses nonpersonalized ad requests and does not request device location or send your game saves or custom plate to Google. Nonpersonalized ads can still involve data processing; skipping a video does not mean that no SDK data is sent. Google explains its processing and retention in its "
            }
            <a href="https://policies.google.com/privacy">{"Privacy Policy"}</a>
            {"."}
          </p>
          <p>
            {
              "Google's User Messaging Platform checks applicable regional privacy requirements and presents a privacy form where required. Ad availability depends on the SDK's eligibility result, your privacy choices, network access and the advertising provider. In "
            }
            <strong>{"Settings → Credits & privacy → Ads & privacy"}</strong>
            {", "}
            <strong>{"Google privacy choices"}</strong>
            {
              " is available where Google requires that control, so you can review or update those choices. Changing your choices does not erase information already processed by Google. You can continue playing without watching rewarded videos."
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
