import { LegalPageShell } from "../../app/components/legal-page-shell";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      description="This Privacy Policy explains how Chisaa collects, uses, and protects information when you interact with the bot on Discord."
      lastUpdated="June 21, 2026"
    >
      <h2>1. Who we are</h2>
      <p>
        Chisaa is a Discord bot created by ZenithByte Group and supported by
        ModuLoad (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;). This
        Policy applies only to the data processed by the Bot and related
        services that we operate.
      </p>

      <h2>2. Information we receive</h2>
      <p>
        When you or your server use Chisaa, we may receive certain information
        from Discord&apos;s APIs and from your interaction with the Bot. This
        typically includes:
      </p>
      <ul>
        <li>
          Basic Discord metadata such as user IDs, server IDs, channel IDs, and
          role IDs.
        </li>
        <li>
          Message content when it is required to process a command (for example,
          to respond to a prompt or execute a feature).
        </li>
        <li>
          Configuration data, such as server settings, feature toggles, or
          preferences associated with your server or Discord account.
        </li>
        <li>
          Technical information such as timestamps, error logs, and usage
          metrics used to keep the Bot stable and improve its features.
        </li>
      </ul>

      <h2>3. How we use information</h2>
      <p>We use the information we receive to:</p>
      <ul>
        <li>Provide and operate the Bot&apos;s features.</li>
        <li>
          Maintain reliability, security, and performance of the Bot, including
          debugging and preventing abuse.
        </li>
        <li>
          Improve existing features and plan future updates based on aggregated
          usage patterns.
        </li>
      </ul>
      <p>
        We do not sell your personal information to third parties [web:51].
      </p>

      <h2>4. Data storage and retention</h2>
      <p>
        Data processed by the Bot may be temporarily logged in order to provide
        functionality and to investigate issues. Configuration data may be
        stored longer so that your server-specific settings persist across
        restarts and updates.
      </p>
      <p>
        Where possible, we store only the minimum amount of information needed
        and keep it for no longer than necessary for the purposes described in
        this Policy.
      </p>

      <h2>5. Third-party services</h2>
      <p>
        Chisaa runs on Discord and may integrate with other platforms or APIs.
        Your use of those services is subject to their own privacy policies, for
        example:
      </p>
      <ul>
        <li>
          <a
            href="https://discord.com/privacy"
            target="_blank"
            rel="noreferrer"
          >
            Discord Privacy Policy
          </a>
          .
        </li>
      </ul>

      <h2>6. Children</h2>
      <p>
        Chisaa is intended for communities that comply with Discord&apos;s age
        requirements. We do not knowingly target or collect data from users
        under the minimum age allowed by Discord or applicable law.
      </p>

      <h2>7. Your choices and rights</h2>
      <p>Depending on your location, you may have rights such as:</p>
      <ul>
        <li>Requesting access to personal data we hold about you.</li>
        <li>Requesting correction or deletion of certain data.</li>
        <li>
          Limiting how we process certain information where legally required.
        </li>
      </ul>
      <p>
        If you want to exercise these rights, you can contact us using the
        methods described below. In many cases, simply removing Chisaa from your
        server will stop further data processing for that server.
      </p>

      <h2>8. Data security</h2>
      <p>
        We use reasonable technical and organizational measures to help protect
        the information we process through Chisaa, such as restricting access to
        infrastructure and monitoring for abuse [web:48].
      </p>
      <p>
        However, no system is perfectly secure, and we cannot guarantee absolute
        security of your information.
      </p>

      <h2>9. International data transfers</h2>
      <p>
        Depending on where you and our infrastructure are located, your
        information may be processed in countries that may have different data
        protection laws than your country of residence. We take steps to handle
        data in accordance with this Policy and applicable law.
      </p>

      <h2>10. Changes to this Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. When we make
        material changes, we will update the &quot;Last updated&quot; date at
        the top of this page. Continued use of Chisaa after changes take effect
        means you accept the revised Policy.
      </p>

      <h2>11. Contact</h2>
      <p>
        If you have questions about this Policy or our data practices related to
        Chisaa, please contact:
      </p>
      <ul>
        <li>Your official Discord support server or ticket system.</li>
        <li>An email address you control for privacy or support inquiries.</li>
      </ul>
      <p>
        Please do not share passwords, tokens, or other sensitive credentials in
        support requests.
      </p>
    </LegalPageShell>
  );
}