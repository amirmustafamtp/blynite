import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy and app identity.
export const fitnessPolicy: AppPrivacyPolicy = {
  slug: "women-fitness",
  name: "Women Fitness – Women Workout",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Women Fitness – Women Workout — local fitness records, advertising choices, purchases, voice guidance, and support.",
  status: "published",
  effectiveDate: "2026-11-30",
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
              "The app stores the information needed to provide its fitness features locally on your device. Depending on which features you use, this includes your height and weight, BMI calculated from your entries, workout completion and progress, workout time, estimated calories, and preferences such as measurement units, rest duration, sound, and voice settings. Profile information saved by earlier versions may remain locally until you reset progress or clear app storage. It also stores whether you have seen the app’s privacy notice and a cached record of your ad-free purchase entitlement."
            }
          </p>
          <p>
            {
              "You do not need to create an account. The app does not send your height, weight, BMI, or workout records to our servers or to advertising providers. We do not operate an account or cloud-sync service for this version of the app. The updated app excludes its local preference records from Android cloud backup and device transfer."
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
