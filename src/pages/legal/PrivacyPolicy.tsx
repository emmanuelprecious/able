import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="w-screen flex flex-col bg-black">
      <Header />
      <main className="min-h-screen bg-black text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-400 mb-8">Last Updated: February 5, 2026</p>
          
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-gray-300 mb-8">
              AbleHQ Ltd ("we", "us", "our") operates the website https://ablehq.org and the Salad service (collectively, the "Services"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Services.
            </p>
            <p className="text-gray-300 mb-8">
              Please read this Privacy Policy carefully. By using our Services, you agree to the collection and use of information in accordance with this policy.
            </p>

            {/* Section 1 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">1.1 Personal Information</h3>
              <p className="text-gray-300 mb-4">We collect information that identifies you as an individual, including:</p>
              
              <p className="text-gray-300 font-medium mb-2">Account Information:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Full name</li>
                <li>Email address</li>
                <li>Password (encrypted)</li>
                <li>Company name (if applicable)</li>
              </ul>

              <p className="text-gray-300 font-medium mb-2">Billing Information:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Payment card details (processed securely by our payment processor, Paddle)</li>
                <li>Billing address</li>
                <li>Transaction history</li>
                <li>Invoice information</li>
              </ul>

              <p className="text-gray-300 font-medium mb-2">Profile Information:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>User preferences and settings</li>
                <li>Profile pictures or avatars (if uploaded)</li>
                <li>Communication preferences</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">1.2 User Content</h3>
              <p className="text-gray-300 mb-4">We collect and store content you create, upload, or share through our Services, including:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Files and documents</li>
                <li>Text, images, and other media</li>
                <li>Project data and configurations</li>
                <li>Collaboration content</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">1.3 Usage Data</h3>
              <p className="text-gray-300 mb-4">We automatically collect information about how you interact with our Services:</p>
              
              <p className="text-gray-300 font-medium mb-2">Technical Information:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device type and operating system</li>
                <li>Unique device identifiers</li>
                <li>Referral source</li>
              </ul>

              <p className="text-gray-300 font-medium mb-2">Usage Information:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Pages visited and features used</li>
                <li>Time and date of visits</li>
                <li>Time spent on pages</li>
                <li>Click patterns and navigation paths</li>
                <li>Search queries within our Services</li>
              </ul>

              <p className="text-gray-300 font-medium mb-2">Performance Data:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Error reports and diagnostic information</li>
                <li>Performance metrics</li>
                <li>Feature usage statistics</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">1.4 Cookies and Tracking Technologies</h3>
              <p className="text-gray-300 mb-4">We use cookies and similar technologies to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Maintain your session</li>
                <li>Remember your preferences</li>
                <li>Analyze usage patterns</li>
                <li>Improve our Services</li>
                <li>Provide personalized experiences</li>
              </ul>
              <p className="text-gray-300">
                You can control cookies through your browser settings. However, disabling cookies may limit your ability to use certain features.
              </p>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">2.1 To Provide Services</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Create and maintain your account</li>
                <li>Process transactions and send billing information</li>
                <li>Provide customer support</li>
                <li>Deliver the features and functionality you request</li>
                <li>Store and manage your content</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">2.2 To Improve Our Services</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Analyze usage patterns and trends</li>
                <li>Develop new features and functionality</li>
                <li>Conduct research and analytics</li>
                <li>Test and optimize performance</li>
                <li>Personalize your experience</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">2.3 To Communicate With You</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Send transactional emails (receipts, confirmations, account updates)</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Send service announcements and updates</li>
                <li>Provide marketing communications (with your consent)</li>
                <li>Conduct surveys and request feedback</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">2.4 For Security and Compliance</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Detect and prevent fraud and abuse</li>
                <li>Enforce our Terms and Conditions</li>
                <li>Comply with legal obligations</li>
                <li>Protect our rights and property</li>
                <li>Investigate and resolve disputes</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">2.5 For Legal Purposes</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Comply with applicable laws and regulations</li>
                <li>Respond to legal requests and court orders</li>
                <li>Protect against legal liability</li>
                <li>Enforce our agreements</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">3. How We Share Your Information</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">3.1 Service Providers</h3>
              <p className="text-gray-300 mb-4">We share information with trusted third-party service providers who assist us in operating our Services:</p>
              
              <p className="text-gray-300 font-medium mb-2">Payment Processing:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Paddle (payment processing and billing)</li>
                <li>Payment information is processed directly by Paddle according to their privacy policy</li>
              </ul>

              <p className="text-gray-300 font-medium mb-2">Infrastructure and Hosting:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Cloud hosting providers</li>
                <li>Content delivery networks</li>
                <li>Database services</li>
              </ul>

              <p className="text-gray-300 font-medium mb-2">Analytics and Performance:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Analytics services (for usage statistics and insights)</li>
                <li>Performance monitoring tools</li>
                <li>Error tracking services</li>
              </ul>

              <p className="text-gray-300 font-medium mb-2">Communication:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Email service providers</li>
                <li>Customer support platforms</li>
              </ul>
              <p className="text-gray-300">All service providers are contractually obligated to protect your information and use it only for the purposes we specify.</p>

              <h3 className="text-xl font-medium mb-3 mt-6">3.2 Business Transfers</h3>
              <p className="text-gray-300 mb-4">
                If we are involved in a merger, acquisition, sale of assets, or bankruptcy, your information may be transferred as part of that transaction. We will provide notice before your information is transferred and becomes subject to a different privacy policy.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">3.3 Legal Requirements</h3>
              <p className="text-gray-300 mb-4">We may disclose your information if required by law or in response to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Court orders or subpoenas</li>
                <li>Legal processes or government requests</li>
                <li>Requests from law enforcement</li>
                <li>Protection of our rights, property, or safety</li>
                <li>Prevention of fraud or illegal activity</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">3.4 With Your Consent</h3>
              <p className="text-gray-300 mb-4">
                We may share your information with third parties when you explicitly consent or direct us to do so.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">3.5 Aggregated and Anonymized Data</h3>
              <p className="text-gray-300 mb-4">We may share aggregated or anonymized information that cannot reasonably be used to identify you, for purposes such as:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Research and analytics</li>
                <li>Industry reports</li>
                <li>Marketing materials</li>
                <li>Service improvements</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">4.1 Security Measures</h3>
              <p className="text-gray-300 mb-4">We implement reasonable technical and organizational measures to protect your information:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Encryption of data in transit (SSL/TLS)</li>
                <li>Encryption of sensitive data at rest</li>
                <li>Regular security assessments</li>
                <li>Access controls and authentication</li>
                <li>Employee training on data protection</li>
                <li>Incident response procedures</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">4.2 Limitations</h3>
              <p className="text-gray-300 mb-4">While we strive to protect your information, no security system is impenetrable:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>We cannot guarantee absolute security</li>
                <li>You are responsible for maintaining the security of your account credentials</li>
                <li>You should notify us immediately of any unauthorized access</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">4.3 Data Breaches</h3>
              <p className="text-gray-300 mb-4">In the event of a data breach that affects your personal information:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>We will investigate and take appropriate remedial action</li>
                <li>We will notify affected users as required by applicable law</li>
                <li>We will notify relevant authorities if required</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">5. Data Retention</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">5.1 Retention Period</h3>
              <p className="text-gray-300 mb-4">We retain your information for as long as necessary to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Provide our Services to you</li>
                <li>Comply with legal obligations</li>
                <li>Resolve disputes</li>
                <li>Enforce our agreements</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">5.2 Specific Retention Periods</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li><strong>Account Information:</strong> Retained while your account is active and for a reasonable period after deletion</li>
                <li><strong>Billing Information:</strong> Retained for tax and accounting purposes (typically 7 years)</li>
                <li><strong>Usage Data:</strong> Typically retained for 24 months</li>
                <li><strong>User Content:</strong> Retained while your account is active; deleted within 30 days of account deletion (unless legally required to retain)</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">5.3 Deletion</h3>
              <p className="text-gray-300 mb-4">You may request deletion of your information by:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Deleting your account through account settings</li>
                <li>Contacting us at <a href="mailto:privacy@ablehq.org" className="text-blue-400 hover:underline">privacy@ablehq.org</a></li>
              </ul>
              <p className="text-gray-300">Note: Some information may be retained in backup systems for a limited time and some information may be retained as required by law.</p>
            </section>

            {/* Section 6 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">6. Your Rights and Choices</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">6.1 Access and Correction</h3>
              <p className="text-gray-300 mb-4">You have the right to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Access your personal information</li>
                <li>Update or correct inaccurate information</li>
                <li>Download your data</li>
                <li>Request a copy of your information</li>
              </ul>
              <p className="text-gray-300">You can access and update most information through your account settings. For other requests, contact <a href="mailto:privacy@ablehq.org" className="text-blue-400 hover:underline">privacy@ablehq.org</a>.</p>

              <h3 className="text-xl font-medium mb-3 mt-6">6.2 Deletion</h3>
              <p className="text-gray-300 mb-4">You may request deletion of your account and personal information. Note that:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Some information may be retained as required by law</li>
                <li>Some information may be retained in backup systems temporarily</li>
                <li>Deletion is permanent and cannot be undone</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">6.3 Marketing Communications</h3>
              <p className="text-gray-300 mb-4">You can opt out of marketing communications by:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Clicking "unsubscribe" in marketing emails</li>
                <li>Updating your communication preferences in account settings</li>
                <li>Contacting us at <a href="mailto:privacy@ablehq.org" className="text-blue-400 hover:underline">privacy@ablehq.org</a></li>
              </ul>
              <p className="text-gray-300">Note: You cannot opt out of transactional emails necessary to provide our Services.</p>

              <h3 className="text-xl font-medium mb-3 mt-6">6.4 Cookies</h3>
              <p className="text-gray-300 mb-4">You can control cookies through:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Browser settings (block or delete cookies)</li>
                <li>Opt-out tools provided by advertising networks</li>
                <li>Privacy plugins and extensions</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">6.5 Data Portability</h3>
              <p className="text-gray-300 mb-4">
                You have the right to receive your personal information in a structured, commonly used format and to transmit that information to another service provider.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">6.6 Object to Processing</h3>
              <p className="text-gray-300 mb-4">
                You may object to certain processing of your personal information. We will consider your request and may be required to continue processing if we have legitimate grounds.
              </p>
            </section>

            {/* Section 7 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">7. Children's Privacy</h2>
              <p className="text-gray-300 mb-4">
                Our Services are not intended for children under 18 years of age. We do not knowingly collect personal information from children under 18. If we become aware that we have collected information from a child under 18, we will take steps to delete that information promptly.
              </p>
              <p className="text-gray-300">
                If you believe we have collected information from a child under 18, please contact us at <a href="mailto:privacy@ablehq.org" className="text-blue-400 hover:underline">privacy@ablehq.org</a>.
              </p>
            </section>

            {/* Section 8 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">8. International Data Transfers</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">8.1 Global Services</h3>
              <p className="text-gray-300 mb-4">
                Our Services are operated from Nigeria, but we may store and process information in other countries where we or our service providers operate.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">8.2 Data Protection</h3>
              <p className="text-gray-300 mb-4">When we transfer information internationally:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>We ensure appropriate safeguards are in place</li>
                <li>We comply with applicable data protection laws</li>
                <li>We use standard contractual clauses or other approved mechanisms</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">8.3 Your Consent</h3>
              <p className="text-gray-300 mb-4">
                By using our Services, you consent to the transfer of your information to countries outside your country of residence.
              </p>
            </section>

            {/* Section 9 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">9. Third-Party Links and Services</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">9.1 Third-Party Websites</h3>
              <p className="text-gray-300 mb-4">
                Our Services may contain links to third-party websites or integrate with third-party services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">9.2 Social Media Features</h3>
              <p className="text-gray-300 mb-4">
                Our Services may include social media features (e.g., share buttons). These features may collect information about you and are governed by the privacy policy of the company providing them.
              </p>
            </section>

            {/* Section 10 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">10. Changes to This Privacy Policy</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">10.1 Modifications</h3>
              <p className="text-gray-300 mb-4">We may update this Privacy Policy from time to time to reflect:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Changes in our practices</li>
                <li>Changes in applicable laws</li>
                <li>New features or functionality</li>
                <li>User feedback</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">10.2 Notification</h3>
              <p className="text-gray-300 mb-4">We will notify you of material changes by:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Email to your registered address</li>
                <li>Prominent notice on our website</li>
                <li>In-app notification</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">10.3 Effective Date</h3>
              <p className="text-gray-300 mb-4">Changes will be effective:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Immediately upon posting for new users</li>
                <li>30 days after notification for existing users</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">10.4 Your Acceptance</h3>
              <p className="text-gray-300 mb-4">
                Your continued use of our Services after changes take effect constitutes acceptance of the updated Privacy Policy.
              </p>
            </section>

            {/* Section 11 - CCPA */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">11. California Privacy Rights (CCPA)</h2>
              <p className="text-gray-300 mb-4">If you are a California resident, you have additional rights under the California Consumer Privacy Act:</p>
              
              <h3 className="text-xl font-medium mb-3 mt-6">11.1 Right to Know</h3>
              <p className="text-gray-300 mb-4">You can request information about:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Categories of personal information collected</li>
                <li>Sources of personal information</li>
                <li>Business purposes for collecting information</li>
                <li>Categories of third parties with whom we share information</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">11.2 Right to Delete</h3>
              <p className="text-gray-300 mb-4">
                You can request deletion of your personal information, subject to certain exceptions.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">11.3 Right to Opt-Out</h3>
              <p className="text-gray-300 mb-4">
                You can opt out of the sale of personal information. Note: We do not sell personal information.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">11.4 Right to Non-Discrimination</h3>
              <p className="text-gray-300 mb-4">
                We will not discriminate against you for exercising your CCPA rights.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">11.5 Exercising Rights</h3>
              <p className="text-gray-300 mb-4">
                To exercise these rights, contact us at <a href="mailto:privacy@ablehq.org" className="text-blue-400 hover:underline">privacy@ablehq.org</a>. We will verify your identity before processing your request.
              </p>
            </section>

            {/* Section 12 - GDPR */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">12. European Privacy Rights (GDPR)</h2>
              <p className="text-gray-300 mb-4">If you are in the European Economic Area, you have rights under the General Data Protection Regulation:</p>
              
              <h3 className="text-xl font-medium mb-3 mt-6">12.1 Legal Basis for Processing</h3>
              <p className="text-gray-300 mb-4">We process your information based on:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Contract performance (to provide our Services)</li>
                <li>Consent (where you have given consent)</li>
                <li>Legitimate interests (to improve and secure our Services)</li>
                <li>Legal obligations (to comply with laws)</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">12.2 Your Rights</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Right to access your personal data</li>
                <li>Right to rectification of inaccurate data</li>
                <li>Right to erasure ("right to be forgotten")</li>
                <li>Right to restriction of processing</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
                <li>Right to withdraw consent</li>
                <li>Right to lodge a complaint with a supervisory authority</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">12.3 Exercising Rights</h3>
              <p className="text-gray-300 mb-4">
                To exercise these rights, contact us at <a href="mailto:privacy@ablehq.org" className="text-blue-400 hover:underline">privacy@ablehq.org</a>.
              </p>
            </section>

            {/* Section 13 - Nigerian Data Protection */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">13. Nigerian Data Protection</h2>
              <p className="text-gray-300 mb-4">We comply with the Nigeria Data Protection Regulation (NDPR) and the Nigeria Data Protection Act. This includes:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4">
                <li>Lawful processing of personal data</li>
                <li>Purpose limitation</li>
                <li>Data minimization</li>
                <li>Accuracy of data</li>
                <li>Storage limitation</li>
                <li>Security of processing</li>
                <li>Accountability</li>
              </ul>
            </section>

            {/* Section 14 - Contact */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">14. Contact Us</h2>
              <p className="text-gray-300 mb-4">If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>
              
              <div className="text-gray-300 space-y-2 mb-6">
                <p><strong className="text-white">AbleHQ Ltd</strong></p>
                <p>Email: <a href="mailto:privacy@ablehq.org" className="text-blue-400 hover:underline">privacy@ablehq.org</a></p>
                <p>Support: <a href="mailto:support@ablehq.org" className="text-blue-400 hover:underline">support@ablehq.org</a></p>
                <p>Website: <a href="https://ablehq.org" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">https://ablehq.org</a></p>
              </div>

              <div className="text-gray-300 space-y-2 mb-6">
                <p><strong className="text-white">Data Protection Officer:</strong></p>
                <p>Email: <a href="mailto:dpo@ablehq.org" className="text-blue-400 hover:underline">dpo@ablehq.org</a></p>
              </div>

              <p className="text-gray-300">We will respond to your inquiry within 30 days.</p>
            </section>

            <hr className="border-gray-700 my-8" />

            <div className="text-gray-300">
              <p className="font-semibold text-white mb-4">Your Consent</p>
              <p>
                By using our Services, you acknowledge that you have read and understood this Privacy Policy and consent to the collection, use, and disclosure of your information as described herein.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
