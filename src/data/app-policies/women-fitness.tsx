import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy and app identity.
export const fitnessPolicy: AppPrivacyPolicy = {
  slug: "women-fitness",
  name: "Women Fitness – Women Workout",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Women Fitness – Women Workout — local fitness records, optional accounts and cloud backup, advertising choices, purchases, and support.",
  status: "published",
  effectiveDate: "2026-12-01",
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
              "This Privacy Policy explains how Women Fitness – Women Workout, previously displayed as Female Home Workout (Android package "
            }
            <code>{"com.womenfitness.womenworkout"}</code>
            {
              "), handles information when you use the app. “We,” “us,” and “our” refer to the app’s developer and operator."
            }
          </p>
        </>
      ),
    },
    {
      id: "information-stored-on-your-device",
      title: "Information stored on your device",
      content: (
        <>
          <p>
            {
              "The app stores the information needed to provide its fitness features locally on your device. Depending on which features you use, this includes your height and weight, BMI calculated from your entries, workout completion and progress, session start/end timestamps, routine names, completed exercise counts, active workout time, estimated calories, and preferences such as measurement units, rest duration, sound, and voice settings. Profile information saved by earlier versions may remain locally until you reset progress or clear app storage. It also stores whether you have seen the app’s privacy notice and a cached record of your ad-free purchase entitlement."
            }
          </p>
          <p>
            {
              "You do not need to create an account. Fitness records are not sent to advertising providers. Optional sign-in and manual cloud backup are described below. Signing in does not upload these records. The updated app excludes its local preference records from Android cloud backup and device transfer."
            }
          </p>
          <p>
            {
              "Fitness calculations and calorie values are estimates for general wellness. The app is not a medical device and does not diagnose, treat, cure, or prevent any medical condition. Consult a qualified healthcare professional for medical advice, diagnosis, or treatment and before starting an exercise program if you have health concerns."
            }
          </p>
        </>
      ),
    },
    {
      id: "optional-accounts",
      title: "Optional accounts",
      content: (
        <>
          <p>
            {
              "You can continue as a guest without creating an account. If you choose Google or email/password sign-in, Google Firebase Authentication processes your account identifier, email address, authentication credentials or tokens, and authentication-related technical and security information to create, secure, and manage your account. Google sign-in may also provide your name and profile-photo URL. We use this information for authentication and account management. We do not request access to your Google Drive files, contacts, calendar, or health records."
            }
          </p>
          <p>
            {
              "Email passwords are sent to Firebase Authentication for verification; the app does not log them or store a separate copy. Firebase manages the signed-in session on your device. Verification and password-reset emails are sent when you request these features or create an email account. See the "
            }
            <a href="https://firebase.google.com/support/privacy">
              {"Firebase privacy information"}
            </a>
            {" and "}
            <a href="https://policies.google.com/privacy">
              {"Google Privacy Policy"}
            </a>
            {
              " for the provider’s handling of authentication and security data."
            }
          </p>
          <p>
            {
              "Creating an account does not upload your local workouts, body measurements, preferences, or purchase entitlement. These records remain device-local and are not assigned to a different account when you sign in or out. Signing in alone does not provide cloud backup. Your existing ad-free purchase remains managed separately through Google Play."
            }
          </p>
          <p>
            {"To delete your sign-in account, open "}
            <strong>{"Profile → Your account → Delete account"}</strong>
            {
              " and confirm. A recent sign-in may be required for security. This removes your cloud backup before deleting the Firebase sign-in account; it does not delete local fitness records or cancel Google Play purchases. You can separately reset or remove local records as described below. You can also request account deletion outside the app by emailing "
            }
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {
              " with the subject “Women Fitness account deletion” and your account email. We will verify ownership before completing the request. Do not send your password. Firebase may retain security or operational records under its applicable retention policies."
            }
          </p>
        </>
      ),
    },
    {
      id: "optional-cloud-backup-and-restore",
      title: "Optional cloud backup and restore",
      content: (
        <>
          <p>
            {
              "Basic manual backup and restore are available without a paid purchase after Google or verified email sign-in, under "
            }
            <strong>{"Profile → Your account → Cloud backup"}</strong>
            {
              ". Guests do not see this option. Nothing uploads just because you create an account, sign in, or open the backup screen."
            }
          </p>
          <p>
            {"When you confirm "}
            <strong>{"Back up now"}</strong>
            {
              ", selected workout progress and workout-plan records are stored in Google Cloud Firestore in Frankfurt, Germany ("
            }
            <code>{"europe-west3"}</code>
            {
              "), associated with your Firebase account identifier. These can include recorded session history, active time, routine identifiers, completion status, daily workout time, session and exercise counts, estimated calories, legacy totals, full-body plan completion and onboarding plan selections. "
            }
            <strong>{"Body measurements are off by default"}</strong>
            {
              "; if you explicitly turn them on and confirm, height, weight, measurement units and dated weight entries are also included. Date of birth, passwords, authentication tokens, purchase records, advertising-consent flags and device voice-engine settings are excluded. We use this copy only to provide backup and restore, not advertising."
            }
          </p>
          <p>
            {
              "Each upload replaces that account's previous cloud copy. Only its verified signed-in owner can read or upload it. Restoring requires a preview and confirmation; selected categories replace local values rather than adding totals together. A private on-device rollback file supports undoing the last restore. That file is excluded from Android system backup and remains until replaced, app storage is cleared, or the app is uninstalled. Signing in or out does not automatically combine different accounts' records."
            }
          </p>
          <p>
            {"Use "}
            <strong>{"Cloud backup → Delete cloud backup"}</strong>
            {
              " to remove the stored copy while retaining local progress, or delete your account to remove both the cloud copy and sign-in account. Clearing local storage alone does not delete a cloud copy. Cloud records remain until replaced or deleted; Google may retain operational records according to its service policies. Firebase processes data as our infrastructure provider; see its "
            }
            <a href="https://firebase.google.com/support/privacy">
              {"privacy and security information"}
            </a>
            {"."}
          </p>
        </>
      ),
    },
    {
      id: "recipe-features",
      title: "Recipe features",
      content: (
        <>
          <p>
            {
              "Recipe searches and filters are processed on your device. Recipe Plus uses an offline starter catalogue and locally stored ingredient nutrition references; it does not need to send your searches to a nutrition service. Saved recipe bookmarks are kept in app-local storage and are not included in the current workout cloud-backup categories. Clearing app storage or uninstalling removes local bookmarks. Signing in or out does not upload them."
            }
          </p>
        </>
      ),
    },
    {
      id: "advertising-and-consent",
      title: "Advertising and consent",
      content: (
        <>
          <p>
            {
              "The app uses Google Mobile Ads to display advertisements to users who have not purchased ad-free access. Google's advertising services may collect and process IP addresses and approximate location inferred from them; device and advertising identifiers; information about the app, device, and operating system; ad interactions; and diagnostic, crash, and performance information. Google uses this information to deliver and measure ads, prevent fraud, maintain security, and improve its services. Personalized advertising, where enabled and permitted by your choices and applicable requirements, may use identifiers and other information to select relevant ads."
            }
          </p>
          <p>
            {
              "We do not provide your locally stored fitness records to the advertising SDK. Google's processing of advertising information is described in the "
            }
            <a href="https://policies.google.com/privacy">
              {"Google Privacy Policy"}
            </a>
            {" and "}
            <a href="https://policies.google.com/technologies/partner-sites">
              {
                "How Google uses information from sites or apps that use our services"
              }
            </a>
            {"."}
          </p>
          <p>
            {
              "The app uses Google's User Messaging Platform to request advertising privacy choices where required. Ad requests are gated by the platform's consent status. You can reopen available choices through "
            }
            <strong>{"Settings → Advertising privacy choices"}</strong>
            {
              ". Options depend on your region and the messages configured for the app. You can also manage advertising privacy settings in Android. Purchasing ad-free access disables ads in the app; Google Play still processes information necessary to manage the purchase."
            }
          </p>
        </>
      ),
    },
    {
      id: "purchases",
      title: "Purchases",
      content: (
        <>
          <p>
            {
              "Google Play processes payments for the app's optional ad-free purchase. We do not receive or store your payment-card details. The app receives purchase information from Google Play, such as the product identifier, purchase token, purchase status, and signed purchase data, to verify, acknowledge, and restore your entitlement. A local entitlement flag allows the app to remember ad-free access when offline. Google Play may retain transaction records under its own policies."
            }
          </p>
        </>
      ),
    },
    {
      id: "voice-guidance",
      title: "Voice guidance",
      content: (
        <>
          <p>
            {
              "Voice guidance uses the text-to-speech engine installed or selected on your device. The app supplies workout guidance text to that engine. An engine may use network services according to its settings and provider's policy. We do not record your voice or request microphone access for voice guidance."
            }
          </p>
        </>
      ),
    },
    {
      id: "support-messages",
      title: "Support messages",
      content: (
        <>
          <p>
            {
              "If you use the feedback option, the app opens your chosen email application. If you choose to send a message, we receive the information you include, such as your email address and message contents. We use it to respond to and investigate your request. Please avoid including sensitive health information unless necessary for your request."
            }
          </p>
        </>
      ),
    },
    {
      id: "sharing-and-purposes",
      title: "Sharing and purposes",
      content: (
        <>
          <p>
            {
              "We do not sell your locally stored fitness records or upload them for advertising. Information processed by Google advertising and billing services is handled by those providers for the purposes described above. A support request is processed through your email provider and the app's support mailbox. Those providers may process information in countries outside your own under their respective policies and applicable safeguards."
            }
          </p>
          <p>
            {
              "We may retain or disclose information we actually hold, such as support correspondence, where reasonably necessary to meet legal obligations, resolve disputes, protect rights, or address fraud and security issues."
            }
          </p>
        </>
      ),
    },
    {
      id: "retention-and-deletion",
      title: "Retention and deletion",
      content: (
        <>
          <p>
            {
              "Your local fitness records remain on your device until you reset them, clear the app's storage, or uninstall the app. "
            }
            <strong>{"Settings → Reset progress"}</strong>
            {
              " removes locally stored workout and profile information and preferences while preserving the local ad-free entitlement and privacy-notice flag. To remove all app-local records, clear the app's storage through Android settings or uninstall the app. Removing local records does not cancel or erase a transaction held by Google Play; an eligible purchase can be restored from your Google Play account."
            }
          </p>
          <p>
            {
              "You can ask us to delete support correspondence by contacting us. We retain correspondence only as needed to handle the request and associated support issues, or where a longer period is required for a legal obligation or dispute. Data collected by third-party services is retained according to their policies. Use those providers' privacy controls or contact them to exercise choices concerning information they hold."
            }
          </p>
        </>
      ),
    },
    {
      id: "your-choices-and-rights",
      title: "Your choices and rights",
      content: (
        <>
          <p>
            {
              "You may use the app without entering optional height and weight information, reset local progress, manage advertising privacy choices, choose an available ad-free purchase, and control the text-to-speech engine on your device. Depending on where you live, you may have rights to access, correct, delete, or restrict processing of personal information held about you, object to certain processing, or complain to a relevant privacy authority. Contact us about information we hold; for information held independently by Google, use Google's privacy and account controls."
            }
          </p>
        </>
      ),
    },
    {
      id: "children",
      title: "Children",
      content: (
        <>
          <p>
            {
              "The app is intended for a general adult fitness audience and is not directed to children under 13. We do not knowingly seek personal information from children under 13. If you believe a child has provided personal information to us through support, contact us so we can investigate and delete it where appropriate."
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
              "We use Android's app storage protections for local records and the security mechanisms provided by Google Play for purchases. No device, transmission method, or storage system is completely secure. Protect access to your device and Google Play account."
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
              "We may update this policy when the app or its information-handling practices change. The updated policy will show a revised date. Where required, we will provide additional notice or request new choices in the app."
            }
          </p>
        </>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      content: (
        <>
          <p>
            {"For privacy questions or requests, use "}
            <strong>{"Settings → Feedback"}</strong>
            {" in the app or email "}
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {"."}
          </p>
        </>
      ),
    },
  ],
};
