import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy for Pindi Express 3D.
export const pindiExpressPolicy: AppPrivacyPolicy = {
  slug: "pindi-express-3d",
  name: "Pindi Express 3D",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Pindi Express 3D — local game data, optional advertising, privacy choices, and support.",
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
              "This policy explains how Blynite handles information when you use "
            }
            <strong>{"Pindi Express 3D"}</strong>
            {" for Android (package "}
            <code>{"com.blynite.pindiexpress.corridor"}</code>
            {")."}
          </p>
        </>
      ),
    },
    {
      id: "game-data-on-your-device",
      title: "Game data on your device",
      content: (
        <>
          <p>
            {
              "You can play offline without creating a game account. The game stores your progress, settings, saved deliveries, unlocked vehicles and upgrades, in-game balance, and reward claims in its Android app storage. It keeps a local backup copy to help recover your progress. The game does not send your save files to Blynite or Google AdMob. In-game rupees are part of the game and have no cash value."
            }
          </p>
          <p>
            {
              "Your game data stays in app storage until you clear the app's storage or uninstall it. Either action can erase your progress and in-game balance."
            }
          </p>
        </>
      ),
    },
    {
      id: "optional-advertising",
      title: "Optional advertising",
      content: (
        <>
          <p>
            {
              "Ads start off each time you launch the game. You can enable them from "
            }
            <strong>{"Options → Optional ads"}</strong>
            {
              ". The City Journal can display a banner. After an eligible trip, you can choose to watch an ad for the specific in-game reward shown on the receipt. You can skip the offer and continue playing."
            }
          </p>
          <p>
            {"The game uses the "}
            <strong>{"Google Mobile Ads SDK (AdMob)"}</strong>
            {" to serve ads and "}
            <strong>{"Google User Messaging Platform"}</strong>
            {
              " to manage ad privacy choices. When you enable ads, the Google services can process and share information such as your IP address, approximate location inferred from it, app and ad interactions, technical diagnostics, and identifiers such as the app set ID. Google uses this information to deliver and measure ads, diagnose issues, and prevent fraud and abuse. The Android app does not request precise location or the Android advertising ID permission. Google encrypts data collected by the Mobile Ads SDK in transit."
            }
          </p>
          <p>
            {
              "Google handles information under its own policies, including its retention practices. "
            }
            <a href="https://policies.google.com/technologies/partner-sites">
              {"How Google uses information from apps that use its services"}
            </a>
            {" · "}
            <a href="https://policies.google.com/privacy">
              {"Google Privacy Policy"}
            </a>
          </p>
        </>
      ),
    },
    {
      id: "privacy-choices",
      title: "Privacy choices",
      content: (
        <>
          <p>
            {"You can turn ads off from "}
            <strong>{"Options → Optional ads"}</strong>
            {
              ". The game stops requesting ads when you turn them off. Where Google provides a privacy choices form, you can reopen it from "
            }
            <strong>{"Privacy choices"}</strong>
            {
              " in the same menu. You can also review ad personalization controls in your Google account. "
            }
            <a href="https://myadcenter.google.com/">{"Google My Ad Center"}</a>
          </p>
        </>
      ),
    },
    {
      id: "support-retention-and-privacy-requests",
      title: "Support, retention, and privacy requests",
      content: (
        <>
          <p>
            {
              "If you email Blynite, we receive your email address and the information you choose to include. We use it to respond, investigate your issue, and keep a record of the request as needed. We retain support correspondence as long as needed for those purposes and any applicable legal obligations."
            }
          </p>
          <p>
            {
              "You can contact us to ask about, access, correct, or request deletion of personal information Blynite holds about you, subject to applicable law. Parents or guardians can also use this contact to raise a concern about a child's information."
            }
          </p>
        </>
      ),
    },
    {
      id: "contact-and-changes",
      title: "Contact and changes",
      content: (
        <>
          <p>
            {"For privacy questions or requests, email Blynite at "}
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {
              ". If our practices change, we will update this policy and its date on this page."
            }
          </p>
        </>
      ),
    },
  ],
};
