import PolicyLayout from './PolicyLayout';

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="February 26, 2026">
      <p>
        LegalBreeze, Inc. ("LegalBreeze," "we," "us," or "our") is committed to protecting
        the privacy of our users. This Privacy Policy explains how we collect, use, disclose,
        and safeguard your information when you use our AI-powered legal technology platform,
        including our website, applications, and related services (collectively, the "Services").
      </p>
      <p>
        LegalBreeze provides an AI-powered legal technology platform to legal professionals,
        including lawyers, law firms, paralegals, and legal paraprofessionals.
      </p>

      <h2>Definitions</h2>
      <p>
        <strong>Customer Content</strong> means: (a) legal documents and files you upload to the
        Services; (b) text you submit to the Services, including prompts, queries, matter notes,
        and instructions; and (c) AI-generated outputs returned by the Services that are based
        on your inputs.
      </p>

      <h2>1. Information We Collect</h2>
      <h3>1.1 Information You Provide</h3>
      <ul>
        <li><strong>Account Information:</strong> Name, email address, phone number, firm name, role, and professional credentials.</li>
        <li><strong>Billing Information:</strong> Payment card details (processed through our PCI-compliant payment processor), billing address, and subscription details.</li>
        <li><strong>Customer Content:</strong> Documents you upload for AI analysis, prompts and queries you submit, and AI-generated outputs — as defined above.</li>
        <li><strong>Communications:</strong> Messages you send to us, support requests, and feedback.</li>
      </ul>

      <h3>1.2 Information Collected Automatically</h3>
      <ul>
        <li><strong>Usage Data (metadata):</strong> Pages viewed, features used, clicks, session duration, and interaction patterns.</li>
        <li><strong>Device and Network Data:</strong> IP address, browser type, operating system, device identifiers, and approximate location derived from IP address.</li>
        <li><strong>Cookies and Tracking:</strong> We use cookies and similar technologies as described in our Cookie Policy.</li>
        <li><strong>Log Data:</strong> Server logs including access times, error logs, and referring URLs.</li>
      </ul>
      <p>
        Note: If you submit Customer Content into AI features (for example, a prompt, query, or
        uploaded document), that content is handled under Sections 1.1 and 3 below.
      </p>

      <h2>2. How We Use Your Information</h2>
      <p>We use information we collect to operate, maintain, and secure the Services:</p>
      <ul>
        <li><strong>Service Delivery:</strong> To provide, maintain, and operate the Services, including AI-powered features you request.</li>
        <li><strong>AI Processing (to deliver the service):</strong> To analyze documents, perform research tasks you request, generate drafts, and provide contract review outputs.</li>
        <li><strong>Account and Subscription Management:</strong> To manage your account, process subscriptions and payments, and provide customer support.</li>
        <li><strong>Security and Abuse Prevention:</strong> To detect, prevent, and respond to fraud, unauthorized access, misuse, and security incidents.</li>
        <li><strong>Product Analytics and Reliability (without using Customer Content for training):</strong> To understand feature adoption and system performance — for example, latency, error rates, and uptime — and improve service reliability. We may use aggregated and/or de-identified usage metrics for these purposes.</li>
        <li><strong>Communications:</strong> To send service messages (for example, invoices, security alerts, and operational notices) and, where permitted, marketing communications with your consent where required.</li>
        <li><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and lawful requests.</li>
        <li><strong>No Model Training (core promise):</strong> We do not use Customer Content to train LegalBreeze's models, including any training or fine-tuning of foundation models.</li>
      </ul>

      <h2>3. Data Protection for Customer Content</h2>
      <p>
        We understand the sensitive nature of legal work product and implement protections designed
        for legal use cases:
      </p>
      <ul>
        <li><strong>Encryption:</strong> Customer Content is encrypted in transit (TLS 1.3) and at rest (AES-256 or equivalent controls).</li>
        <li><strong>Isolation:</strong> Customer Content is logically isolated so one customer's content is not accessible to another customer.</li>
        <li><strong>Role-Based Access Controls:</strong> Access to Customer Content within your firm is governed by the permissions configured by your firm administrator.</li>
        <li><strong>No Model Training — Ever:</strong> LegalBreeze does not use Customer Content (including uploaded documents, prompts/queries, or outputs) to train models — ever.</li>
        <li><strong>Third-Party AI Providers (No-Training Terms):</strong> Where we use third-party AI model providers to process Customer Content for requested AI features, we select providers that offer contractual no-training commitments for customer content and require confidentiality and security obligations consistent with providing the Services.</li>
        <li><strong>Attorney Review and Professional Judgment:</strong> AI outputs are generated to assist legal work. You are responsible for attorney oversight, review, and professional judgment before relying on or distributing outputs.</li>
        <li><strong>Attorney-Client Privilege and Confidentiality:</strong> Our Services are designed to support confidentiality and controlled access. Use of the Services does not, by itself, change your professional responsibilities; you should evaluate privilege and confidentiality requirements for your matters and jurisdiction.</li>
      </ul>

      <h2>4. Information Sharing and Disclosure</h2>
      <p>We do not sell your personal information. We may disclose information as follows:</p>
      <ul>
        <li><strong>Service Providers / Subprocessors:</strong> We use third-party vendors (for example, hosting, payment processing, analytics, and AI processing providers) to operate the Services. These vendors act on our behalf and are bound by contractual obligations to protect your data, including confidentiality and security requirements. Where applicable, we require no-training commitments for Customer Content used in AI processing.</li>
        <li><strong>Within Your Firm:</strong> Your firm's authorized users may access Customer Content and account information as configured by your firm administrator.</li>
        <li><strong>Legal Requirements:</strong> We may disclose information if required by law or a valid legal process (for example, subpoena or court order).</li>
        <li><strong>Business Transfers:</strong> If we are involved in a merger, acquisition, financing, reorganization, or sale of assets, information may be transferred as part of that transaction, subject to appropriate confidentiality protections and notice where required.</li>
        <li><strong>Subprocessors List:</strong> We make information about our subprocessors available via our Trust Center and/or upon request.</li>
      </ul>

      <h2>5. Data Retention</h2>
      <p>We retain information only as long as necessary to provide the Services and for legitimate business and legal purposes:</p>
      <ul>
        <li><strong>Customer Content:</strong> Retained while your account is active and as needed to provide the Services. You may request deletion of Customer Content, subject to applicable law and limited technical constraints (for example, backup retention).</li>
        <li><strong>Operational and Security Logs:</strong> Retained for a limited period to maintain security, prevent abuse, and ensure reliability.</li>
        <li><strong>After Account Deletion:</strong> We delete or de-identify information within a reasonable period, except where we must retain certain data for legal compliance, dispute resolution, billing/tax obligations, or security purposes. Where feasible, operational data is typically retained no longer than 90 days, unless a longer period is required for legal or security reasons.</li>
      </ul>

      <h2>6. Your Rights</h2>
      <p>Depending on your jurisdiction, you may have the right to:</p>
      <ul>
        <li>Access your personal information</li>
        <li>Correct inaccurate or incomplete information</li>
        <li>Delete your personal information</li>
        <li>Restrict or object to processing</li>
        <li>Data portability</li>
        <li>Withdraw consent</li>
        <li>Lodge a complaint with a supervisory authority</li>
      </ul>
      <p>
        To exercise these rights, contact us at <a href="mailto:privacy@legalbreeze.com">privacy@legalbreeze.com</a>.
      </p>

      <h2>7. Security Measures</h2>
      <p>
        We maintain an information security program designed to protect the confidentiality,
        integrity, and availability of the Services. Security measures may include:
      </p>
      <ul>
        <li>Encryption in transit and at rest</li>
        <li>Role-based access controls</li>
        <li>Multi-factor authentication support</li>
        <li>Vulnerability management and security monitoring</li>
        <li>Logging and auditing capabilities</li>
        <li>Periodic security testing and reviews</li>
      </ul>
      <p>
        Compliance status: SOC 2 Type II is in progress (target timeline available in our Trust
        Center). We may also pursue additional certifications or attestations over time.
      </p>

      <h2>8. Children's Privacy</h2>
      <p>
        Our Services are not intended for individuals under 18 years of age. We do not
        knowingly collect personal information from children.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you of material
        changes by email or through the Services. Your continued use after such notification
        constitutes acceptance of the updated policy.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        For questions about this Privacy Policy or our data practices, contact us at:
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:privacy@legalbreeze.com">privacy@legalbreeze.com</a></li>
        <li><strong>Address:</strong> LegalBreeze, Inc., 30 N Gould St, Ste R, Sheridan, WY 82801</li>
        <li><strong>Data Protection Officer:</strong> <a href="mailto:dpo@legalbreeze.com">dpo@legalbreeze.com</a></li>
      </ul>
    </PolicyLayout>
  );
}
