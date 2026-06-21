import { LegalPageShell } from "../../app/components/legal-page-shell";

export default function TermsOfServicePage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Terms of Service"
      description="These terms govern your use of Chisaa, the Discord bot created by ZenithByte Group and supported by ModuLoad."
      lastUpdated="June 21, 2026"
    >
      <h2>1. Overview</h2>
      <p>
        Chisaa (&quot;the Bot&quot;) is a Discord bot operated by ZenithByte Group
        (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;). By adding or using
        Chisaa in your Discord server or account, you agree to these Terms of
        Service (&quot;Terms&quot;).
      </p>
      <p>
        If you do not agree to these Terms, please remove the Bot from your
        server and stop using its features.
      </p>

      <h2>2. Eligibility</h2>
      <p>
        You may only use Chisaa if you comply with{" "}
        <a href="https://discord.com/terms" target="_blank" rel="noreferrer">
          Discord&apos;s Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="https://discord.com/guidelines"
          target="_blank"
          rel="noreferrer"
        >
          Community Guidelines
        </a>
        . You are responsible for ensuring that all members of your server use
        the Bot in a lawful and appropriate manner [web:45][web:51].
      </p>

      <h2>3. Usage Rules</h2>
      <p>
        You agree not to use Chisaa for any activity that is illegal, harmful,
        or violates Discord&apos;s policies. This includes, but is not limited
        to:
      </p>
      <ul>
        <li>Harassment, hate speech, or targeted abuse.</li>
        <li>
          Sharing content that is sexually explicit, extremely violent, or
          otherwise inappropriate for minors.
        </li>
        <li>
          Attempting to exploit or interfere with the Bot, its infrastructure,
          or other Discord services.
        </li>
      </ul>

      <h2>4. Bot Features and Changes</h2>
      <p>
        Chisaa is provided &quot;as is&quot; and may be updated, improved,
        limited, or discontinued at any time without prior notice. We may add or
        remove commands, integrations, or features as we refine the experience.
      </p>

      <h2>5. Data and Privacy</h2>
      <p>
        Chisaa processes certain information in order to function (such as user
        IDs, message content where required for a command, and server metadata).
        Our data practices are described in more detail in the{" "}
        <a href="/privacy">Privacy Policy</a>. By using the Bot, you consent to
        these practices.
      </p>

      <h2>6. Server Owners and Administrators</h2>
      <p>
        If you are a server owner or administrator, you are responsible for:
      </p>
      <ul>
        <li>Configuring Chisaa&apos;s permissions and roles safely.</li>
        <li>
          Informing your members about how the Bot behaves in your server.
        </li>
        <li>
          Moderating any content created or automated by the Bot within your
          server.
        </li>
      </ul>

      <h2>7. Intellectual Property</h2>
      <p>
        Chisaa&apos;s branding, avatar, name, and underlying code are owned by
        ZenithByte Group and/or its contributors, unless stated otherwise. You
        may not impersonate the Bot or misrepresent affiliation with us.
      </p>

      <h2>8. Third-Party Services</h2>
      <p>
        Chisaa runs on top of the Discord platform and may integrate with other
        services. Your use of those services is governed by their respective
        terms and policies, which are separate from these Terms.
      </p>

      <h2>9. Disclaimer of Warranty</h2>
      <p>
        Chisaa is provided on an &quot;as is&quot; and &quot;as available&quot;
        basis, without warranties of any kind, either express or implied. We do
        not guarantee that the Bot will be error-free, uninterrupted, or secure.
      </p>

      <h2>10. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, we are not liable for any
        indirect, incidental, special, consequential, or punitive damages, or
        any loss of data or profits, arising from your use of Chisaa.
      </p>

      <h2>11. Termination</h2>
      <p>
        We may restrict or revoke access to Chisaa at any time if we believe
        that you or your server are misusing the Bot, violating these Terms, or
        violating Discord&apos;s policies.
      </p>

      <h2>12. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. When we make material
        changes, we will update the &quot;Last updated&quot; date at the top of
        this page. Continued use of Chisaa after changes take effect constitutes
        acceptance of the updated Terms.
      </p>

      <h2>13. Contact</h2>
      <p>
        If you have questions about these Terms, you can contact the team
        through:
      </p>
      <ul>
        <li>Your server&apos;s support channel or support server link.</li>
        <li>An email address or website contact form, if available.</li>
      </ul>
    </LegalPageShell>
  );
}