import type { AppPrivacyPolicy } from "./types";

// Owner-supplied policy with confirmed publisher and display name.
export const mathsUpPolicy: AppPrivacyPolicy = {
  slug: "mathsup",
  name: "Maths Up",
  platform: "Android",
  contactEmail: "support@blynite.com",
  summary:
    "Privacy information for Maths Up — the current ad-free release, local progress and backups, earlier advertising versions, and support.",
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
            <strong>
              {
                "Current ad-free release: version 1.4.1 (version code 7) and later, unless a later policy states otherwise."
              }
            </strong>
          </p>
          <p>
            {
              "Blynite provides Maths Up, the Android math practice game identified by "
            }
            <code>{"com.creativeappshut.mathsfun"}</code>
            {". Contact us at "}
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {" for privacy questions."}
          </p>
        </>
      ),
    },
    {
      id: "playing-without-an-account",
      title: "Playing without an account",
      content: (
        <>
          <p>
            {
              "Maths Up does not require an account, login, name, email address, or date of birth to play. Version 1.4.1 removes Google AdMob and contains no advertising, analytics, account service, or in-app purchases. Its app code does not send gameplay information to Blynite or an advertising service. The app does not request internet, network-state, advertising-ID, camera, microphone, contacts, or location permissions."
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
              "The game stores correct and incorrect answer counts, levels, game progress, sound preferences, timer settings, and multiplication-table selections in Android app storage. These settings support gameplay and remain on your device. Android backup and restore may include app data depending on your device and backup settings; the game allows Android backups."
            }
          </p>
        </>
      ),
    },
    {
      id: "earlier-versions-with-advertising",
      title: "Earlier versions with advertising",
      content: (
        <>
          <p>
            {
              "Earlier releases included Google AdMob. Until you update to version 1.4.1 or later, your installed version may still request advertising. Google's advertising services may process IP addresses, approximate location inferred from IP addresses, device and advertising identifiers, advertising interactions, and diagnostic information. See "
            }
            <a href="https://policies.google.com/privacy">
              {"Google's Privacy Policy"}
            </a>
            {" and "}
            <a href="https://policies.google.com/technologies/partner-sites">
              {"Google's partner-services information"}
            </a>
            {
              ". Updating the app stops its older advertising integration but does not delete information already held by Google. Google's own policies and privacy tools govern that information."
            }
          </p>
        </>
      ),
    },
    {
      id: "website-links-and-support",
      title: "Website links and support",
      content: (
        <>
          <p>
            {
              "Opening the privacy-policy link takes you to your browser. The website and browser may process ordinary web-request information independently of the offline game."
            }
          </p>
          <p>
            {
              "If you email us, we receive your email address, message, and any attachments you choose to send. We use them to respond, provide support, and address privacy requests. Please avoid sending unnecessary sensitive information or personal details about a child. Email providers process correspondence to deliver and store messages. We may disclose support information when required by law or necessary to address security incidents or protect legal rights. Blynite does not sell personal information."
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
              "Game progress and preferences remain in local storage until reset, cleared, or removed. The Grades screen can reset the selected operation's progress. To remove all local app data, clear the game's storage in Android settings or uninstall it. Manage backup copies separately through your device or backup provider's settings."
            }
          </p>
          <p>
            {
              "We retain support correspondence for as long as needed to handle the inquiry and meet applicable obligations. Request deletion of information held by Blynite by emailing "
            }
            <a href="mailto:support@blynite.com">{"support@blynite.com"}</a>
            {"."}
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
              "Maths Up may be used by children. The current ad-free game does not ask children to provide personal details, create profiles, make purchases, or interact with advertising. Parents and guardians can manage local game data and Android backups using the controls described above. If you believe a child has sent personal information directly to Blynite, contact us so we can investigate and take appropriate action."
            }
          </p>
        </>
      ),
    },
    {
      id: "security-and-your-choices",
      title: "Security and your choices",
      content: (
        <>
          <p>
            {
              "Local data relies on Android's app-storage protections and your device and backup settings. Support email and backup providers may process information outside your country. No storage or transmission method is completely secure. Contact us to request access, correction, or deletion of support information in our control. Requests about information held by Google or another provider should also be directed to that provider."
            }
          </p>
        </>
      ),
    },
    {
      id: "policy-changes",
      title: "Policy changes",
      content: (
        <>
          <p>
            {
              "We may update this policy if the game's features or privacy practices change. We will publish the revised policy with an updated date and provide additional notice where required."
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
            <strong>{"App: Maths Up"}</strong>
            <br />
            <strong>
              {"Website: "}
              <a href="https://www.blynite.com/">{"blynite.com"}</a>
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
