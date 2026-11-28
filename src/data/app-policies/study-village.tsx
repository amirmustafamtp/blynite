import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy with Blynite’s established app support contact.
export const studyVillagePolicy: AppPrivacyPolicy = {
  slug: "study-village",
  name: "Study Village",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Study Village is developed by Blynite. This policy explains how the Study Village Android app (com.blynite.studyvillage) handles information. It describes the current offline app and does not describe every service or page on blynite.com.",
  status: "published",
  effectiveDate: "2026-11-28",
  dateLabel: "Last updated",
  hideDirectoryLink: true,
  sections: [
    {
      id: "information-stored-on-your-device",
      title: "Information stored on your device",
      content: (
        <>
          <p>
            {
              "Study Village does not require an account. The app stores information in its private storage on your Android device so its features can work and your progress can be recovered:"
            }
          </p>
          <ul>
            <li>
              {
                "Focus and break session state, including session identifiers, activity labels, timing information, completion or cancellation status and session history."
              }
            </li>
            <li>
              {
                "Timber balances, reward receipts and transaction identifiers used to prevent duplicate rewards or deductions. Timber is in-game currency, not payment information."
              }
            </li>
            <li>
              {
                "House and room progress, repairs, furniture inventory and placement, character location and relevant game state."
              }
            </li>
            <li>
              {
                "Preferences such as reduced motion, onboarding progress and notification-consent state."
              }
            </li>
            <li>
              {
                "Game resources and temporary files needed to run the illustrated environment."
              }
            </li>
          </ul>
          <p>
            {
              "Session and transaction identifiers identify local game records. They are not advertising identifiers. The app does not request your name, email address, date of birth or identity documents to play. It does not access your contacts, location, photos, microphone or camera."
            }
          </p>
        </>
      ),
    },
    {
      id: "how-information-is-used",
      title: "How information is used",
      content: (
        <>
          <p>
            {
              "Information stored locally is used to run and recover timers, maintain your history, calculate rewards once, remember your preferences and restore the house and character state. The current app does not send this information to a Blynite server or provide cloud synchronization."
            }
          </p>
          <p>
            {
              "The app may generate technical lifecycle or error messages in Android's local diagnostic logs. Detailed development-only timer traces and game-state export files are disabled in the non-debuggable production candidate. Blynite does not include an automatic crash-reporting or analytics upload service in this app."
            }
          </p>
        </>
      ),
    },
    {
      id: "permissions-and-notifications",
      title: "Permissions and notifications",
      content: (
        <>
          <p>
            {
              "Where Android requires consent, the app asks for notification permission and exact-alarm access to support focus and break alerts. An active, supported timer can use a foreground service with a visible ongoing notification. The service stops when the timer ends or is canceled; it is not used to keep the game rendering in the background."
            }
          </p>
          <p>
            {
              "Notifications may show timer status, completion and Timber earned. Android, your lock-screen preferences and manufacturer restrictions control where and when those notifications appear. You can manage notification and alarm access in Android Settings. If alerts are restricted or delayed, the app uses its saved timer state when you return."
            }
          </p>
        </>
      ),
    },
    {
      id: "sharing-advertising-and-third-party-services",
      title: "Sharing, advertising and third-party services",
      content: (
        <>
          <p>
            {
              "The current app does not sell personal information, use advertising or tracking SDKs, or send local game records to third parties for advertising or analytics. It has no advertisements, subscriptions or real-money purchases."
            }
          </p>
          <p>
            {
              "Study Village uses the Godot game engine and Android/AndroidX libraries, including Room, for rendering and local functionality. Those components are not configured as remote analytics or advertising services in this app."
            }
          </p>
          <p>
            {
              "Google Play and Android may independently process information when you download or update an app, manage permissions, or use operating-system diagnostics. Their handling of that information is governed by their own policies and settings. Blynite's app does not control those platform services. You can review "
            }
            <a href="https://policies.google.com/privacy">
              {"Google's Privacy Policy"}
            </a>
            {"."}
          </p>
        </>
      ),
    },
    {
      id: "storage-retention-and-deletion",
      title: "Storage, retention and deletion",
      content: (
        <>
          <p>
            {
              "Your local session history, transaction records and progress remain in the app's private storage until that data is removed. The app does not automatically delete your history after a fixed number of days. Its history screen may show only recent entries while older records remain stored."
            }
          </p>
          <p>
            {
              "To remove locally stored Study Village information, use Android Settings to clear the app's storage or uninstall the app. This removes local game progress and Timber and may be irreversible. Blynite cannot recover or remotely delete a local save that has never been sent to us. There is no Study Village account to delete."
            }
          </p>
          <p>
            {
              "The app disables Android's standard cloud Auto Backup and does not provide its own online backup. Some device manufacturers may handle device-to-device transfers differently despite that setting. Any separately retained device backup or transferred copy is managed through the relevant device or backup provider; deleting the app on one device may not remove such copies."
            }
          </p>
        </>
      ),
    },
    {
      id: "security",
      title: "Security",
      content: (
        <>
          <p>
            {
              "The app uses Android's app-private storage and operating-system access controls. Its local database is not separately encrypted by the app. Device security, including your screen lock, system updates and any device modifications, affects the protection of local information. No device or storage system can be guaranteed completely secure."
            }
          </p>
        </>
      ),
    },
    {
      id: "younger-users",
      title: "Younger users",
      content: (
        <>
          <p>
            {
              "Study Village is intended for users aged 13 and older and is not directed to children under 13. The current app does not collect dates of birth, verify ages or integrate an age-assurance service. If you have a concern about a younger user's information, contact Blynite using the contact details below. Local app data can be removed through Android Settings."
            }
          </p>
        </>
      ),
    },
    {
      id: "contact-and-voluntary-support-information",
      title: "Contact and voluntary support information",
      content: (
        <>
          <p>
            {"For privacy questions, contact "}
            <strong>{"Blynite"}</strong>
            {" at "}
            <strong>
              <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            </strong>
            {". Website: "}
            <a href="https://blynite.com">{"blynite.com"}</a>
            {"."}
          </p>
          <p>
            {
              "If you choose to contact us, the information you send may include your email address, message and any attachments. This is separate from normal offline app use. Please avoid sending sensitive personal information, full device logs or saved databases unless needed for your request. Blynite will use voluntarily supplied information to respond to and resolve the request, subject to applicable requirements."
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
              "We will update this page when the app's information practices change and revise the date above. Any future account, cloud, analytics, advertising, purchase or age-assurance feature would require a review of this policy and relevant disclosures before introduction."
            }
          </p>
        </>
      ),
    },
  ],
};
