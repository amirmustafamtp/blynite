import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy for the offline Android release.
export const rickshawRushPolicy: AppPrivacyPolicy = {
  slug: "rickshaw-rush",
  name: "Rickshaw Rush",
  platform: "Android",
  version: "0.1.0 (1)",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Rickshaw Rush — offline gameplay, local saves, device access, and support correspondence.",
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
            {"This policy covers Blynite’s "}
            <strong>{"Rickshaw Rush"}</strong>
            {" for Android, version 0.1.0 (1), package "}
            <code>{"com.blynite.rickshawrush"}</code>
            {"."}
          </p>
          <p>
            <strong>{"Rickshaw Rush works offline."}</strong>
            {
              " The game keeps your progress on your device and sends no player data to Blynite or third parties. You can play without an account. This version has no ads, analytics, tracking or real-money purchases."
            }
          </p>
        </>
      ),
    },
    {
      id: "what-the-game-saves-on-your-device",
      title: "What the game saves on your device",
      content: (
        <>
          <ul>
            <li>
              <strong>{"Preferences."}</strong>
              {
                " The game remembers your language, music, sound, voice and vibration settings, along with your tutorial progress."
              }
            </li>
            <li>
              <strong>{"Progress and customization."}</strong>
              {
                " Mission checkpoints, stars, coins, in-game earnings, vehicles and upgrades let you pick up where you left off. The game also saves your garage choices, including any custom number plate you enter. Please avoid putting personal information on your plate."
              }
            </li>
            <li>
              <strong>{"Challenges and scores."}</strong>
              {
                " The game uses your device’s date to refresh daily challenges. It keeps track of achievements and recent rewards to prevent duplicate payouts. Your best distances appear only on the local leaderboard."
              }
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "device-access",
      title: "Device access",
      content: (
        <>
          <p>
            {
              "The game uses vibration for feedback when you enable it. The streets and landmarks are part of the game. Rickshaw Rush does not access your location, contacts, photos, camera, microphone or advertising ID."
            }
          </p>
        </>
      ),
    },
    {
      id: "how-the-game-protects-and-retains-your-saves",
      title: "How the game protects and retains your saves",
      content: (
        <>
          <p>
            {
              "Android restricts access to the game’s private storage. Rickshaw Rush checks saved files for damage, keeps a local recovery copy and may create a temporary file while saving. These checks help detect corruption. The game does not encrypt save files itself."
            }
          </p>
          <p>
            {
              "Rickshaw Rush has no cloud save service. Android’s automatic backup is disabled for the app. Separate device-to-device transfer features may still be available depending on your phone and its settings."
            }
          </p>
          <p>
            {
              "Local records stay on your device until the game replaces or resets them, you clear the app’s storage or you uninstall the game."
            }
          </p>
        </>
      ),
    },
    {
      id: "how-to-delete-your-data",
      title: "How to delete your data",
      content: (
        <>
          <p>
            {
              "To remove your progress, settings and local recovery files, open "
            }
            <strong>
              {"Android Settings → Apps → Rickshaw Rush → Storage"}
            </strong>
            {" and select "}
            <strong>{"Clear data"}</strong>
            {" or "}
            <strong>{"Clear storage"}</strong>
            {". Menu names vary by device. You can also uninstall the game."}
          </p>
          <p>
            <strong>{"This deletes your progress on that device."}</strong>
            {" Blynite has no server copy and cannot restore it remotely."}
          </p>
        </>
      ),
    },
    {
      id: "teen-players-and-families",
      title: "Teen players and families",
      content: (
        <>
          <p>
            {
              "Rickshaw Rush is intended for players aged 13–15, 16–17 and 18 or older. The same offline privacy practices apply to everyone. There is no chat, public player profile or online score sharing. Parents and guardians are welcome to contact Blynite with privacy questions."
            }
          </p>
        </>
      ),
    },
    {
      id: "support-and-privacy-questions",
      title: "Support and privacy questions",
      content: (
        <>
          <p>
            {"Email Blynite at "}
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {
              " for help, privacy questions or requests about your correspondence. Please leave out sensitive information."
            }
          </p>
          <p>
            {
              "If you choose to email us outside the game, we receive your email address, message and any information you include. The game does not attach your save files automatically. Email providers process correspondence to deliver and store it. We use your message to respond and retain it as needed for follow-up, dispute resolution and legal obligations."
            }
          </p>
          <p>
            {"Blynite’s "}
            <a href="https://www.blynite.com/privacy">
              {"website and contact privacy policy"}
            </a>
            {
              " explains how we handle website visits and correspondence. Google Play, Android and your device manufacturer have their own privacy practices for the services they provide."
            }
          </p>
        </>
      ),
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to this policy",
      content: (
        <>
          <p>
            {
              "If a future release changes how Rickshaw Rush handles data, we will update this policy and the date above to reflect those changes."
            }
          </p>
        </>
      ),
    },
  ],
};
