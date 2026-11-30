import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy with confirmed publisher and display name.
export const mathsUpPolicy: AppPrivacyPolicy = {
  slug: "mathsup",
  name: "Maths Up",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Maths Up — local game progress, advertising, device permissions, and your choices.",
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
              "Blynite develops and provides Maths Up, also displayed as “Math Up” within the app. This Privacy Policy explains how information is handled when you use our Android math practice game, identified on Google Play by the package name "
            }
            <code>{"com.creativeappshut.mathsfun"}</code>
            {"."}
          </p>
          <p>
            {"For privacy questions or requests, contact "}
            <strong>
              <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            </strong>
            {"."}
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
              "Maths Up does not require an account, login, name, email address, or date of birth to play."
            }
          </p>
          <p>
            {
              "The game saves information on your device to provide its features, including:"
            }
          </p>
          <ul>
            <li>
              {
                "Correct and incorrect answer counts, levels, and progress for math activities."
              }
            </li>
            <li>
              {
                "Music and sound preferences, playback position, and timer settings."
              }
            </li>
            <li>
              {
                "Selected multiplication tables and whether introductory guidance has been shown."
              }
            </li>
          </ul>
          <p>
            {
              "The game's own code does not send these saved scores or preferences to a Blynite server. Android's backup and restore features may include app data, depending on your device and backup settings."
            }
          </p>
        </>
      ),
    },
    {
      id: "advertising-and-information-handled-by-google",
      title: "Advertising and information handled by Google",
      content: (
        <>
          <p>
            {
              "Maths Up uses Google AdMob, through the Google Mobile Ads SDK, to request and display advertising. Advertising services may collect and process information such as:"
            }
          </p>
          <ul>
            <li>
              {
                "Your IP address, which can be used to estimate approximate location."
              }
            </li>
            <li>
              {
                "Device and advertising identifiers, including the Android advertising ID when available."
              }
            </li>
            <li>
              {
                "App and advertising interactions, such as app launches, taps, and ad views."
              }
            </li>
            <li>
              {
                "Diagnostic and performance information, such as crash reports and information about the advertising SDK's operation."
              }
            </li>
          </ul>
          <p>
            {
              "Google uses advertising-related information to deliver and measure ads, support advertising analytics, maintain its services, and detect or prevent fraud and abuse. The information processed depends on the SDK version, device settings, and advertising configuration. Advertising-related information is sent to Google; the game is therefore not a service that collects no data."
            }
          </p>
          <p>
            {"For more information, see "}
            <a href="https://policies.google.com/privacy">
              {"Google's Privacy Policy"}
            </a>
            {" and "}
            <a href="https://policies.google.com/technologies/partner-sites">
              {
                "How Google uses information from sites or apps that use its services"
              }
            </a>
            {"."}
          </p>
        </>
      ),
    },
    {
      id: "device-permissions",
      title: "Device permissions",
      content: (
        <>
          <p>
            {
              "The game uses internet access and network-state information to support online services such as advertising. It also declares permission to use device vibration. It does not request access to your camera, microphone, contacts, photos, or precise device location."
            }
          </p>
          <p>
            {
              "An advertising service may estimate approximate location from your IP address without requesting precise location permission."
            }
          </p>
        </>
      ),
    },
    {
      id: "information-you-provide-when-contacting-us",
      title: "Information you provide when contacting us",
      content: (
        <>
          <p>
            {
              "If you email Blynite, we receive your email address, message, and any information or attachments you choose to send. We use this information to respond to your inquiry, provide support, and address privacy requests. Please avoid sending unnecessary sensitive information, particularly information about a child."
            }
          </p>
        </>
      ),
    },
    {
      id: "sharing-of-information",
      title: "Sharing of information",
      content: (
        <>
          <p>
            {
              "Advertising-related information is handled by Google as described above. Email providers process support correspondence to deliver and store messages. We may disclose support information where required by law or necessary to address fraud, security incidents, or protect legal rights."
            }
          </p>
          <p>
            {
              "Blynite does not sell personal information. Advertising-related processing and sharing by Google are described in Google's linked policies."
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
              "Saved game progress and preferences remain in the app's local storage until reset, cleared, or removed. The Grades screen lets you reset the displayed operation's scores and progression. To remove all local app data, use Android's app storage settings to clear the game's storage or uninstall the game. Android backups may retain copies separately; manage these through your device or Google backup settings."
            }
          </p>
          <p>
            {
              "We retain support correspondence only as long as needed to handle the inquiry and meet applicable legal obligations. You may request deletion of support correspondence by emailing us. Google determines retention and deletion for information it processes under its own policies; clearing game storage does not delete information already held by Google."
            }
          </p>
        </>
      ),
    },
    {
      id: "your-choices",
      title: "Your choices",
      content: (
        <>
          <p>
            {
              "You can manage advertising-ID and advertising-privacy controls through your Android settings, where available. Available controls and menu names vary by device and Android version. Google also provides information about "
            }
            <a href="https://policies.google.com/technologies/ads">
              {"advertising technologies and controls"}
            </a>
            {"."}
          </p>
          <p>
            {
              "Depending on where you live, you may have rights to access, correct, or delete personal information, or to object to or restrict certain processing. Contact us about information in Blynite's control. Requests concerning information controlled by Google can be made through Google's privacy tools."
            }
          </p>
        </>
      ),
    },
    {
      id: "children-s-privacy",
      title: "Children's privacy",
      content: (
        <>
          <p>
            {
              "Maths Up is a math practice game and may be used by children. The game does not ask children to submit names, contact details, photos, or account profiles. Parents and guardians should review the advertising information in this policy because third-party advertising services can process device and interaction information."
            }
          </p>
          <p>
            {
              "If you believe a child has provided personal information directly to Blynite, contact us at "
            }
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {
              " so we can investigate and take appropriate action, including deletion where applicable."
            }
          </p>
        </>
      ),
    },
    {
      id: "security-and-international-processing",
      title: "Security and international processing",
      content: (
        <>
          <p>
            {
              "Local app data is held in Android's app storage and is subject to the device's security and backup settings. Third-party services may process information in countries other than your own, as described in their policies. No method of storage or transmission can be guaranteed completely secure."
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
              "We may update this policy when the game's features, service providers, or privacy practices change. Updates will be published on this page with a revised date. Where required, we will provide additional notice or obtain consent."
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
            <strong>{"Developer: Blynite"}</strong>
            <br />
            <strong>{"App: Maths Up / Math Up"}</strong>
            <br />
            <strong>
              {"Website: "}
              <a href="http://blynite.com/">{"blynite.com"}</a>
            </strong>
            <br />
            <strong>
              {"Email: "}
              <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            </strong>
          </p>
        </>
      ),
    },
  ],
};
