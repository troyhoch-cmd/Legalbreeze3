import PolicyLayout from './PolicyLayout';

export default function TermsOfService() {
  return (
    <PolicyLayout title="Terms of Service" lastUpdated="February 1, 2026">
      <p>
        These Terms of Service ("Terms") govern your access to and use of the LegalBreeze
        AI platform, including all related services, applications, and tools (collectively,
        the "Services") provided by LegalBreeze, Inc. ("LegalBreeze," "we," "us," or "our").
      </p>
      <p>
        By accessing or using the Services, you agree to be bound by these Terms. If you are
        using the Services on behalf of a law firm or organization, you represent that you
        have authority to bind that entity to these Terms.
      </p>

      <h2>1. Description of Services</h2>
      <p>
        LegalBreeze provides AI-powered legal technology tools including, but not limited to:
      </p>
      <ul>
        <li>AI-driven contract analysis and risk scoring</li>
        <li>Legal research with retrieval-augmented generation (RAG)</li>
        <li>Document drafting assistance</li>
        <li>Workflow automation for legal practices</li>
        <li>Practice analytics and reporting</li>
      </ul>
      <p>
        LegalBreeze syndicates its proprietary
        AI models, RAG pipeline, and related technology to its customers.
      </p>

      <h2>2. Eligibility and Account Registration</h2>
      <ul>
        <li>You must be at least 18 years old and legally able to enter into contracts.</li>
        <li>You must provide accurate and complete registration information.</li>
        <li>You are responsible for maintaining the security of your account credentials.</li>
        <li>You must promptly notify us of any unauthorized access to your account.</li>
        <li>One person or entity may not maintain multiple free accounts.</li>
      </ul>

      <h2>3. Acceptable Use</h2>
      <p>You agree to use the Services only for lawful purposes and in accordance with these Terms. You shall not:</p>
      <ul>
        <li>Use the Services to engage in unauthorized practice of law (if you are not a licensed attorney).</li>
        <li>Upload malicious content, malware, or content that infringes intellectual property rights.</li>
        <li>Attempt to reverse-engineer, decompile, or extract our AI models or proprietary algorithms.</li>
        <li>Share your account credentials or allow unauthorized access to your account.</li>
        <li>Use the Services to generate misleading, fraudulent, or deceptive legal documents.</li>
        <li>Exceed rate limits or attempt to circumvent usage restrictions.</li>
        <li>Use automated tools to scrape, harvest, or extract data from the Services.</li>
      </ul>

      <h2>4. AI-Generated Content Disclaimer</h2>
      <p>
        <strong>The Services provide AI-generated legal analysis, research, and drafting assistance.
        This output is not legal advice.</strong> All AI-generated content should be reviewed by a
        qualified legal professional before being relied upon or submitted in any legal proceeding.
      </p>
      <ul>
        <li>LegalBreeze does not guarantee the accuracy, completeness, or legal sufficiency of AI-generated content.</li>
        <li>AI outputs may contain errors, omissions, or outdated information.</li>
        <li>You are solely responsible for verifying all AI-generated citations, case references, and legal conclusions.</li>
        <li>Use of our Services does not create an attorney-client relationship between you and LegalBreeze.</li>
      </ul>

      <h2>5. Subscriptions and Payment</h2>
      <ul>
        <li><strong>Plans:</strong> Services are currently available through our early access program. Subscription tiers and pricing will be established at general availability.</li>
        <li><strong>Billing:</strong> When paid subscriptions become available, they will be billed in advance on a monthly or annual basis.</li>
        <li><strong>Early Access:</strong> Early access participants may receive preferential pricing when the platform reaches general availability.</li>
        <li><strong>Refunds:</strong> Subscription fees, once established, are generally non-refundable, except as required by applicable law.</li>
        <li><strong>Price Changes:</strong> We may change pricing with 30 days advance notice.</li>
      </ul>

      <h2>6. Intellectual Property</h2>
      <h3>6.1 Our IP</h3>
      <p>
        The Services, including all AI models, algorithms, RAG pipeline technology, software,
        designs, and documentation, are owned by LegalBreeze and protected by intellectual
        property laws. Your subscription grants a limited, non-exclusive, non-transferable
        license to use the Services.
      </p>
      <h3>6.2 Your Content</h3>
      <p>
        You retain ownership of documents and content you upload to the Services. You grant
        LegalBreeze a limited license to process your content solely for the purpose of
        providing the Services. We do not use your content to train our base AI models.
      </p>

      <h2>7. Confidentiality</h2>
      <p>
        We treat all documents, queries, and outputs processed through our Services as
        confidential. We maintain technical and organizational measures to protect
        confidentiality, including encryption, access controls, and audit logging.
      </p>

      <h2>8. Limitation of Liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, LEGALBREEZE SHALL NOT BE LIABLE FOR ANY
        INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR
        USE OF THE SERVICES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE
        SERVICES IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
      </p>

      <h2>9. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless LegalBreeze from claims arising from your
        use of the Services, your content, your violation of these Terms, or your violation
        of any rights of a third party.
      </p>

      <h2>10. Termination</h2>
      <ul>
        <li>You may terminate your account at any time through your account settings.</li>
        <li>We may suspend or terminate your access for violation of these Terms.</li>
        <li>Upon termination, your right to use the Services ceases immediately.</li>
        <li>We will make your data available for export for 30 days following termination.</li>
      </ul>

      <h2>11. Governing Law and Dispute Resolution</h2>
      <p>
        These Terms are governed by the laws of the State of Wyoming. Any disputes shall
        be resolved through binding arbitration in Sheridan, WY, except that either
        party may seek injunctive relief in state or federal courts.
      </p>

      <h2>12. Changes to Terms</h2>
      <p>
        We may update these Terms from time to time. Material changes will be communicated
        via email or in-app notification at least 30 days in advance. Continued use of the
        Services after changes take effect constitutes acceptance.
      </p>

      <h2>13. Contact</h2>
      <p>
        For questions about these Terms, contact us at{' '}
        <a href="mailto:legal@legalbreeze.com">legal@legalbreeze.com</a>.
      </p>
    </PolicyLayout>
  );
}
