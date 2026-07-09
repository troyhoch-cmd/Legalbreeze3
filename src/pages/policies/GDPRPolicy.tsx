import PolicyLayout from './PolicyLayout';

export default function GDPRPolicy() {
  return (
    <PolicyLayout title="GDPR Compliance" lastUpdated="February 1, 2026">
      <p>
        LegalBreeze, Inc. ("LegalBreeze," "we," "us," or "our") is committed to compliance
        with the General Data Protection Regulation (EU) 2016/679 ("GDPR") and the UK GDPR.
        This document outlines our approach to data protection for users in the European
        Economic Area (EEA), United Kingdom, and Switzerland.
      </p>

      <h2>1. Data Controller</h2>
      <p>
        LegalBreeze, Inc. is the data controller for personal data collected through our
        Services. For data processing inquiries, contact our Data Protection Officer at{' '}
        <a href="mailto:dpo@legalbreeze.com">dpo@legalbreeze.com</a>.
      </p>

      <h2>2. Lawful Bases for Processing</h2>
      <p>We process personal data under the following lawful bases:</p>
      <ul>
        <li><strong>Contract Performance (Art. 6(1)(b)):</strong> Processing necessary to provide the Services you have subscribed to, including AI-powered document analysis, legal research, and drafting assistance.</li>
        <li><strong>Legitimate Interest (Art. 6(1)(f)):</strong> Processing for product improvement, security, fraud prevention, and analytics, where our interests are balanced against your rights.</li>
        <li><strong>Consent (Art. 6(1)(a)):</strong> For marketing communications, non-essential cookies, and optional data processing activities. You may withdraw consent at any time.</li>
        <li><strong>Legal Obligation (Art. 6(1)(c)):</strong> Processing required to comply with applicable laws and regulations.</li>
      </ul>

      <h2>3. Your Rights Under GDPR</h2>
      <p>As a data subject, you have the following rights:</p>
      <ul>
        <li><strong>Right of Access (Art. 15):</strong> Request a copy of your personal data and information about how it is processed.</li>
        <li><strong>Right to Rectification (Art. 16):</strong> Request correction of inaccurate or incomplete personal data.</li>
        <li><strong>Right to Erasure (Art. 17):</strong> Request deletion of your personal data, subject to legal retention requirements.</li>
        <li><strong>Right to Restriction (Art. 18):</strong> Request limitation of processing in certain circumstances.</li>
        <li><strong>Right to Data Portability (Art. 20):</strong> Receive your data in a structured, machine-readable format.</li>
        <li><strong>Right to Object (Art. 21):</strong> Object to processing based on legitimate interests, including direct marketing.</li>
        <li><strong>Rights Related to Automated Decision-Making (Art. 22):</strong> Right not to be subject to decisions based solely on automated processing that produce legal effects.</li>
      </ul>
      <p>
        To exercise any of these rights, contact us at{' '}
        <a href="mailto:dpo@legalbreeze.com">dpo@legalbreeze.com</a>. We will respond
        within 30 days (extendable by 60 days for complex requests).
      </p>

      <h2>4. Data Processing for AI Services</h2>
      <p>
        Our AI services, including our multi-tier AI models and RAG pipeline, process
        legal documents and queries as follows:
      </p>
      <ul>
        <li>Documents are processed in real-time for the specific service requested.</li>
        <li>Processing is limited to the purpose for which documents are submitted.</li>
        <li>We do not use submitted documents to train base AI models.</li>
        <li>AI outputs are generated on-demand and can be deleted upon request.</li>
        <li>Automated risk scoring is supplementary and does not constitute a solely automated decision with legal effects.</li>
      </ul>

      <h2>5. International Data Transfers</h2>
      <p>
        Your data may be transferred to and processed in the United States. We ensure
        adequate protection through:
      </p>
      <ul>
        <li><strong>Standard Contractual Clauses (SCCs):</strong> We use the European Commission's approved SCCs for cross-border transfers.</li>
        <li><strong>Supplementary Measures:</strong> Including encryption in transit and at rest, access controls, and regular security assessments.</li>
        <li><strong>Data Processing Agreements:</strong> All sub-processors are bound by DPAs that include GDPR-compliant data protection obligations.</li>
      </ul>

      <h2>6. Data Protection Impact Assessments</h2>
      <p>
        We conduct Data Protection Impact Assessments (DPIAs) for processing activities
        that are likely to result in high risk to individuals, including our AI processing
        capabilities. DPIAs are reviewed annually and whenever significant changes are
        made to our processing activities.
      </p>

      <h2>7. Sub-Processors</h2>
      <p>
        We engage the following categories of sub-processors. A complete list is
        available upon request:
      </p>
      <ul>
        <li><strong>Cloud Infrastructure:</strong> Hosting and computing services.</li>
        <li><strong>Payment Processing:</strong> Secure subscription billing.</li>
        <li><strong>Analytics:</strong> Aggregated usage analytics.</li>
        <li><strong>Customer Support:</strong> Help desk and communication tools.</li>
      </ul>

      <h2>8. Data Breach Notification</h2>
      <p>
        In the event of a personal data breach that is likely to result in a risk to
        your rights and freedoms, we will:
      </p>
      <ul>
        <li>Notify the relevant supervisory authority within 72 hours of becoming aware of the breach.</li>
        <li>Notify affected individuals without undue delay if the breach is likely to result in a high risk.</li>
        <li>Document all breaches and remedial actions taken.</li>
      </ul>

      <h2>9. Data Protection Officer</h2>
      <p>
        Our Data Protection Officer can be reached at{' '}
        <a href="mailto:dpo@legalbreeze.com">dpo@legalbreeze.com</a>.
      </p>

      <h2>10. Supervisory Authority</h2>
      <p>
        You have the right to lodge a complaint with your local data protection
        supervisory authority if you believe that our processing of your personal
        data infringes the GDPR.
      </p>
    </PolicyLayout>
  );
}
