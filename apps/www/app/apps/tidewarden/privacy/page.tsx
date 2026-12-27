import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tidewarden Privacy Policy",
  description: "Privacy information for the Android game Tidewarden.",
  path: "/apps/tidewarden/privacy",
  noIndex: true,
});

export default function TidewardenPrivacy() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:px-12">
      <h1 className="text-4xl tracking-tight text-[var(--color-fg)]">Tidewarden Privacy Policy</h1>
      <div className="prose-legal mt-10">
          <p>Roncyo LLC publishes Tidewarden for Android. This policy covers the Google Play edition of the game.</p>
          <h2>Game progress</h2>
          <p>Tidewarden stores progress, unlocked items, settings, and reward limits on your device. The game does not require an account or send your saved progress to Roncyo. You can clear local data in Android settings or by uninstalling the game.</p>
          <h2>Optional rewarded ads</h2>
          <p>Google AdMob supplies the rewarded ads. Google may collect and share your IP address, app interactions, diagnostics, and device or account identifiers for advertising, analytics, and fraud prevention. Google may use the IP address to estimate your general location. Google encrypts SDK data in transit.</p>
          <p>
            See <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a> and{" "}
            <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use its services</a>.
            Use Ad privacy in the game’s Options menu when available to review or change consent. You can skip rewarded ads and continue playing.
          </p>
          <h2>Support, retention, and privacy requests</h2>
          <p>If you email us, we use your address and message to respond. We retain correspondence as needed to resolve the request or comply with legal obligations. Google manages retention for data it handles under its privacy policy.</p>
          <p>For support or privacy requests, including access or deletion requests, contact <a href="mailto:hello@roncyo.com">hello@roncyo.com</a>.</p>
      </div>
    </section>
  );
}
