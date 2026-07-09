import PolicyLayout from './PolicyLayout';

export default function CookiePolicy() {
  return (
    <PolicyLayout title="Cookie Policy" lastUpdated="February 1, 2026">
      <p>
        This Cookie Policy explains how LegalBreeze, Inc. ("LegalBreeze," "we," "us," or "our")
        uses cookies and similar tracking technologies when you visit our website and use
        our Services. This policy should be read alongside our Privacy Policy.
      </p>

      <h2>1. What Are Cookies?</h2>
      <p>
        Cookies are small text files placed on your device when you visit a website. They
        are widely used to make websites work efficiently, provide analytics, and deliver
        personalized experiences. Similar technologies include web beacons, pixel tags,
        and local storage.
      </p>

      <h2>2. Types of Cookies We Use</h2>
      <h3>2.1 Strictly Necessary Cookies</h3>
      <p>
        These cookies are essential for the operation of our Services. They enable core
        functionality such as authentication, session management, and security features.
        You cannot opt out of these cookies.
      </p>
      <ul>
        <li><strong>Authentication cookies:</strong> Maintain your login session securely.</li>
        <li><strong>Security cookies:</strong> Help detect and prevent fraudulent activity.</li>
        <li><strong>Load balancing cookies:</strong> Ensure optimal performance of our Services.</li>
      </ul>

      <h3>2.2 Performance and Analytics Cookies</h3>
      <p>
        These cookies help us understand how visitors interact with our Services by
        collecting usage data. This information is used to improve our platform.
      </p>
      <ul>
        <li>Page views and navigation paths</li>
        <li>Feature usage patterns</li>
        <li>Error rates and performance metrics</li>
        <li>Session duration and frequency</li>
      </ul>

      <h3>2.3 Functional Cookies</h3>
      <p>
        These cookies enable enhanced functionality and personalization, such as
        remembering your preferences, language settings, and display options.
      </p>

      <h3>2.4 Marketing Cookies</h3>
      <p>
        We may use marketing cookies to deliver relevant advertisements and track
        campaign effectiveness. These cookies may be set by our advertising partners
        and are used to build a profile of your interests.
      </p>

      <h2>3. Third-Party Cookies</h2>
      <p>
        Some cookies are placed by third-party services that appear on our pages.
        We use the following third-party services:
      </p>
      <ul>
        <li><strong>Analytics providers:</strong> To measure and analyze website traffic and usage.</li>
        <li><strong>Payment processors:</strong> To securely process subscription payments.</li>
        <li><strong>Customer support tools:</strong> To provide real-time chat and support functionality.</li>
      </ul>

      <h2>4. Managing Your Cookie Preferences</h2>
      <p>You can manage cookies through several methods:</p>
      <ul>
        <li><strong>Browser settings:</strong> Most browsers allow you to block or delete cookies through their settings.</li>
        <li><strong>Cookie consent banner:</strong> When you first visit our site, you can choose which categories of cookies to accept.</li>
        <li><strong>Opt-out links:</strong> Some third-party providers offer direct opt-out mechanisms.</li>
      </ul>
      <p>
        Note that blocking certain cookies may affect the functionality of our Services.
        Strictly necessary cookies cannot be disabled as they are required for the
        Services to function.
      </p>

      <h2>5. Cookie Retention</h2>
      <p>
        Session cookies are deleted when you close your browser. Persistent cookies
        remain on your device for a set period or until you delete them. Our cookies
        have the following typical retention periods:
      </p>
      <ul>
        <li><strong>Authentication:</strong> Duration of your session or up to 30 days for "remember me" functionality.</li>
        <li><strong>Analytics:</strong> Up to 24 months.</li>
        <li><strong>Preferences:</strong> Up to 12 months.</li>
        <li><strong>Marketing:</strong> Up to 12 months.</li>
      </ul>

      <h2>6. Updates to This Policy</h2>
      <p>
        We may update this Cookie Policy from time to time to reflect changes in
        technology, regulation, or our business practices. We will post the revised
        policy with an updated "Last updated" date.
      </p>

      <h2>7. Contact Us</h2>
      <p>
        If you have questions about our use of cookies, please contact us at{' '}
        <a href="mailto:privacy@legalbreeze.com">privacy@legalbreeze.com</a>.
      </p>
    </PolicyLayout>
  );
}
