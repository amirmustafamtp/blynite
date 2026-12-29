import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy and section anchors.
export const fitnessPolicy: AppPrivacyPolicy = {
  slug: "women-fitness",
  name: "Women Fitness – Women Workout",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Women Fitness – Women Workout: local fitness records, optional accounts, cloud backup and usage analytics, advertising choices, purchases, subscription verification, and support.",
  status: "published",
  effectiveDate: "2026-12-30",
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
              {" Firebase privacy information "}
            </a>
            {" and "}
            <a href="https://policies.google.com/privacy">
              {" Google Privacy Policy "}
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
              " and confirm. A recent sign-in may be required for security. Where subscription verification is enabled, this removes live billing-verification records first, then cloud backup and the Firebase sign-in account. If billing-record deletion fails, account deletion stops so you can retry. In app versions without server billing, account deletion removes cloud backup and the sign-in account. It does not delete local fitness records or cancel Google Play subscriptions or purchases. You can separately reset or remove local records as described below. You can also request account deletion outside the app by emailing "
            }
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {
              " with the subject “Women Fitness account deletion” and your account email. We will verify ownership before completing the request. Do not send your password or purchase token. The billing security-guard and recovery-history limits in Retention and deletion also apply to outside-app requests. Firebase may retain security or operational records under its applicable retention policies."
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
              ", selected workout progress and workout-plan records are stored in Google Cloud Firestore in Frankfurt, Germany ( "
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
              {" privacy and security information "}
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
      id: "optional-usage-analytics",
      title: "Optional usage analytics",
      content: (
        <>
          <p>
            {
              "If you allow usage analytics, Women Fitness uses Google Analytics for Firebase to understand which screens and features people use, where they leave the app, and whether they return. We also use it to understand how ads and in-app purchases perform. Usage analytics can process screen views, app interactions, generic onboarding and workout workflow events, a pseudonymous app instance identifier, app and device information, approximate location derived from IP, engagement data, and ad or purchase events."
            }
          </p>
          <p>
            {
              "We use Google AdMob and Google Play integrations with Google Analytics to measure advertising and purchase revenue. Usage analytics does not receive your account ID, contact details, body measurements, fitness goals, medical information, workout records, exercise performance, or text you enter. We do not use fitness interactions to create advertising audiences."
            }
          </p>
          <p>
            {
              "Usage analytics is optional and starts only after you allow it. You can stop future collection and clear on-device analytics data under "
            }
            <strong>{"Profile → Usage analytics"}</strong>
            {". For information about previously processed data, see "}
            <a href="https://firebase.google.com/support/privacy">
              {"Firebase privacy and security"}
            </a>
            {". Advertising privacy choices are managed separately."}
          </p>
        </>
      ),
    },
    {
      id: "workout-notifications",
      title: "Workout notifications",
      content: (
        <>
          <p>
            Scheduled reminders run on your device. You can also turn on optional
            check-ins under <strong>Profile → Workout reminders</strong>. Google
            Firebase Cloud Messaging uses an app installation identifier, a
            registration token and device configuration to deliver a shared
            message. Your phone checks when you last opened the app, your reminder
            settings and your last check-in to decide whether to show a notification.
            The app keeps these checks on your phone and does not send workout
            history or activity dates to the messaging service. Check-ins work
            independently of usage analytics.
          </p>
          <p>
            To stop check-ins, turn off <strong>Optional check-ins</strong> and
            save. Your phone immediately stops showing them and requests
            unsubscription when connected. You can also manage notifications
            in Android settings.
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
            Women Fitness uses Google Mobile Ads to show ads through Google
            AdMob. Users with Premium or ad-free access do not see ads. Google
            Play still processes information needed to manage those purchases.
            The app remembers on your device whether an ad appeared so it can
            tailor the wording of the Remove ads offer.
          </p>
          <p>
            Meta Audience Network is configured as a bidding partner through
            Google AdMob Mediation.{" "}
            <strong>Meta bidding is paused as of this policy update.</strong> If
            bidding resumes, Meta may receive a request to bid for ad space
            before an ad is shown. Meta can receive that request even if it does
            not win the auction.
          </p>
          <p>
            Google may collect your IP address and use it to estimate your
            general location. It may also collect the Android advertising ID
            when available, the app set ID, device and operating system details,
            app launches, ad impressions, taps, video views, and diagnostics
            such as crashes and loading times.
          </p>
          <p>
            When Meta participates in bidding, it may receive the app name or
            package, device information, IP address, available advertising
            identifiers and privacy signals. If Meta serves an ad, it may also
            process ad views, clicks, video playback and technical diagnostics.
            These providers use advertising data to select, deliver and measure
            ads, troubleshoot performance, protect security and detect fraud.
            Ads may be personalized where permitted by your choices and
            applicable requirements.
          </p>
          <p>
            We do not share your fitness or health records, including body
            measurements, workout history or cloud backups, with Google or Meta
            for advertising. For details, see the{" "}
            <a href="https://policies.google.com/privacy">
              Google Privacy Policy
            </a>
            ,{" "}
            <a href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from partner apps
            </a>{" "}
            and the{" "}
            <a href="https://www.facebook.com/privacy/policy/">
              Meta Privacy Policy
            </a>
            .
          </p>
          <p>
            The app uses Google’s User Messaging Platform (UMP) to present
            privacy choices where required. It only requests ads when the UMP
            consent status allows it. In the European Economic Area, the United
            Kingdom and Switzerland, you may be asked for consent to store or
            access information on your device and to use personal data for
            personalized ads. In some US states, you may have choices to opt out
            of targeted advertising or the sale or sharing of personal
            information.
          </p>
          <p>
            The app is configured to send Meta’s Limited Data Use signal where
            applicable. In supported US states, this signal restricts how Meta
            uses the data it receives. It does not block all data transfers.
            Google’s own processing controls apply separately.
          </p>
          <p>
            To review or change available choices, open{" "}
            <strong>Settings → Advertising privacy choices</strong>. The options
            depend on your region and the messages available in the app. You can
            also reset or delete your advertising ID in Android settings. The
            separate <strong>Profile → Usage analytics</strong> setting controls
            optional usage analytics.
          </p>
        </>
      ),
    },
    {
      id: "purchases",
      title: "Purchases and subscription verification",
      content: (
        <>
          <p>
            {
              "Google Play processes payments for optional ad-free purchases and Premium subscriptions, where available. Premium availability depends on the app version and rollout; these subscription disclosures apply when the feature is enabled. We do not receive or store payment-card numbers. Google Play may retain its own transaction records under its policies."
            }
          </p>
          <p>
            {
              "For Premium subscription verification and Restore, the app sends Firebase sign-in and app-attestation tokens and the Google Play purchase token over HTTPS to our billing verifier. The verifier checks subscription status with Google Play before granting access and periodically reconciles changes such as renewal, expiry and refund. Background changes may take time to appear while the app is closed; foreground Premium access uses a short verification lease and requires successful verification. This subscription verification is separate from a legacy ad-free purchase stored on the device."
            }
          </p>
          <p>
            {
              "The billing verifier uses Cloudflare Workers and a separate EU-jurisdiction Cloudflare D1 database. It stores Firebase account ownership mappings, a one-way account identifier, encrypted Google Play purchase tokens, subscription plan and state, expiry and acknowledgement information, verification timestamps, and retry/scheduling metadata. Aggregate scheduler health counts contain no purchase tokens or raw account identifiers. EU database jurisdiction does not mean all request processing occurs only in the EU. Firebase Authentication and Google Play Integrity also process identity and app-attestation information."
            }
          </p>
          <p>
            {
              "We use billing-verification records to provide Premium, verify ownership, acknowledge purchases, restore eligible access, and prevent fraud and account misuse. We do not use purchase history for advertising. Google Play manages subscription payment, renewal and cancellation. Deleting an app account does not cancel a subscription: manage or cancel it in Google Play. A purchase bound to a deleted app account cannot automatically be transferred to a new app account."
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
              "We do not sell your locally stored fitness records or upload them for advertising. Google processes advertising and billing information for the purposes described above. If Meta bidding resumes, AdMob Mediation may share ad request information with Meta Audience Network to evaluate bids and deliver and measure ads. Google and Meta may process advertising information outside your country."
            }
          </p>
          <p>
            {
              "Firebase provides optional authentication and cloud backup; Cloudflare processes subscription verification records on our behalf. Google Analytics for Firebase processes optional usage data for product analytics and monetization reporting as described above. These providers may process identity, app-security or billing data outside your country. Billing records are used for app functionality and fraud prevention, not advertising. A support request is processed through your email provider and the app's support mailbox. Those providers may process information in countries outside your own under their respective policies and applicable safeguards."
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
          <p>
            {
              "Billing-verification records support ownership protection and Restore while your app account exists. Account deletion removes its live billing records as described under Optional accounts. A one-way account hash, without the raw Firebase UID or purchase details in its row, prevents in-flight requests from recreating records for 24 hours after deletion. The next successful scheduled cleanup removes it after that period; service outages can delay physical cleanup. This hash is a security identifier and is not claimed to be anonymous."
            }
          </p>
          <p>
            {
              "Cloudflare D1 recovery history can retain earlier encrypted database contents for up to seven days on the current Free plan. Only authorized operators may restore this history; intervening deletion requests must be reapplied before restored data serves users. A future hosting-plan change may change the recovery window and will require an updated disclosure. Google and Firebase may retain their own transaction, security or operational records under their policies."
            }
          </p>
          <p>
            <a href="https://developers.cloudflare.com/d1/reference/time-travel/">
              {"Cloudflare recovery-history information"}
            </a>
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
              "You may use the app without entering optional height and weight information, reset local progress, manage usage analytics and advertising privacy choices, choose an available ad-free purchase, and control the text-to-speech engine on your device. Depending on where you live, you may have rights to access, correct, delete, or restrict processing of personal information held about you, object to certain processing, or complain to a relevant privacy authority. Contact us about information we hold; for information held independently by Google or Meta, use that provider's privacy and account controls."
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
              "We use Android's app storage protections for local records, HTTPS for server verification, encrypted purchase-token storage, authenticated account ownership checks and app attestation where subscription verification is enabled, and the security mechanisms provided by Google Play for purchases. No device, transmission method, or storage system is completely secure. Protect access to your device and Google Play account."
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
