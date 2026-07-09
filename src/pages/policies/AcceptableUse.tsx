import PolicyLayout from './PolicyLayout';

export default function AcceptableUse() {
  return (
    <PolicyLayout title="Acceptable Use Policy" lastUpdated="February 1, 2026">
      <p>
        This Acceptable Use Policy ("AUP") governs your use of the LegalBreeze AI
        platform and Services. This AUP is incorporated by reference into our Terms
        of Service. Violation of this AUP may result in suspension or termination
        of your account.
      </p>

      <h2>1. Intended Use</h2>
      <p>
        LegalBreeze is designed for legitimate legal work by authorized
        legal professionals and their support staff. The Services are intended for:
      </p>
      <ul>
        <li>Licensed attorneys, law firms (solo to mid-size), and in-house counsel</li>
        <li>Paralegals and legal paraprofessionals working under attorney supervision</li>
        <li>Legal operations professionals and support staff</li>
        <li>Other authorized legal service providers</li>
      </ul>

      <h2>2. Prohibited Activities</h2>
      <h3>2.1 Unauthorized Legal Practice</h3>
      <ul>
        <li>Using AI-generated content as legal advice when you are not a licensed attorney.</li>
        <li>Representing AI-generated outputs as the work product of a licensed attorney when they are not.</li>
        <li>Providing legal services to the public without proper authorization or licensure.</li>
      </ul>

      <h3>2.2 Misuse of AI Capabilities</h3>
      <ul>
        <li>Submitting AI-generated legal documents to courts without proper attorney review and verification.</li>
        <li>Relying solely on AI risk scores or analysis without independent legal judgment.</li>
        <li>Using the Services to generate fraudulent, misleading, or deceptive legal documents.</li>
        <li>Attempting to manipulate AI outputs to produce intentionally inaccurate legal analysis.</li>
      </ul>

      <h3>2.3 Technical Misuse</h3>
      <ul>
        <li>Attempting to reverse-engineer, decompile, or extract our AI models, algorithms, or RAG pipeline.</li>
        <li>Using automated scripts, bots, or tools to access the Services beyond normal use patterns.</li>
        <li>Attempting to bypass rate limits, access controls, or security measures.</li>
        <li>Interfering with the performance, availability, or security of the Services.</li>
        <li>Uploading malware, viruses, or other malicious content.</li>
      </ul>

      <h3>2.4 Data and Content Misuse</h3>
      <ul>
        <li>Uploading documents you do not have the right to process (e.g., stolen or unauthorized materials).</li>
        <li>Scraping, harvesting, or bulk downloading content from the Services.</li>
        <li>Sharing confidential client documents with unauthorized parties through the platform.</li>
        <li>Using the Services to process or store content that violates applicable laws.</li>
      </ul>

      <h3>2.5 Account Misuse</h3>
      <ul>
        <li>Sharing account credentials with unauthorized individuals.</li>
        <li>Creating multiple accounts to circumvent usage limits or subscription restrictions.</li>
        <li>Impersonating another user, attorney, or organization.</li>
        <li>Using the Services in a manner that could damage LegalBreeze's reputation or operations.</li>
      </ul>

      <h2>3. Compliance with Professional Obligations</h2>
      <p>Users are expected to:</p>
      <ul>
        <li>Comply with all applicable bar association rules and professional conduct standards.</li>
        <li>Maintain appropriate oversight of AI-generated work product.</li>
        <li>Disclose the use of AI tools when required by applicable ethical rules or court orders.</li>
        <li>Ensure that use of the Services is consistent with duties of competence, diligence, and confidentiality.</li>
        <li>Keep abreast of technology-related ethical obligations in their jurisdiction.</li>
      </ul>

      <h2>4. Resource Usage</h2>
      <p>
        Fair use of platform resources ensures optimal performance for all users:
      </p>
      <ul>
        <li>Adhere to the API rate limits and document processing limits of your subscription tier.</li>
        <li>Do not attempt to consume disproportionate computing, storage, or bandwidth resources.</li>
        <li>Report any performance issues or bugs through proper support channels.</li>
      </ul>

      <h2>5. Reporting Violations</h2>
      <p>
        If you become aware of any violation of this AUP, please report it to{' '}
        <a href="mailto:abuse@legalbreeze.com">abuse@legalbreeze.com</a>.
        We investigate all reports and take appropriate action.
      </p>

      <h2>6. Enforcement</h2>
      <p>
        We reserve the right to investigate suspected violations and take appropriate
        action, which may include:
      </p>
      <ul>
        <li>Issuing warnings for minor or first-time violations.</li>
        <li>Temporarily suspending access to the Services.</li>
        <li>Permanently terminating your account for serious or repeated violations.</li>
        <li>Reporting illegal activity to appropriate law enforcement authorities.</li>
        <li>Cooperating with bar associations or regulatory bodies regarding professional conduct violations.</li>
      </ul>

      <h2>7. Contact</h2>
      <p>
        For questions about this Acceptable Use Policy, contact us at{' '}
        <a href="mailto:legal@legalbreeze.com">legal@legalbreeze.com</a>.
      </p>
    </PolicyLayout>
  );
}
