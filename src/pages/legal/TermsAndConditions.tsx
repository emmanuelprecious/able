import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function TermsAndConditions() {
  return (
    <div className="w-screen flex flex-col bg-black">
      <Header />
      <main className="min-h-screen bg-black text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Terms and Conditions</h1>
          <p className="text-gray-400 mb-8">Last Updated: February 5, 2026</p>
          
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-gray-300 mb-8">
              Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using the services operated by AbleHQ Ltd ("we", "us", "our").
            </p>

            {/* Section 1 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
              <p className="text-gray-300">
                By accessing or using our services, including Salad and any other products under AbleHQ Ltd, you agree to be bound by these Terms. If you disagree with any part of these terms, you may not access our services.
              </p>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
              <p className="text-gray-300">
                AbleHQ Ltd provides software-as-a-service (SaaS) products, including Salad. Our services are provided on a subscription basis.
              </p>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">3. Account Registration</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">3.1 Account Creation</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>You must provide accurate, complete, and current information during registration</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You must be at least 18 years old to create an account</li>
                <li>You are responsible for all activities that occur under your account</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">3.2 Account Security</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>You must notify us immediately of any unauthorized use of your account</li>
                <li>We are not liable for any loss or damage from your failure to maintain account security</li>
                <li>We reserve the right to suspend or terminate accounts that violate these Terms</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">4. Subscription and Billing</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">4.1 Subscription Plans</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Our services are offered through various subscription plans</li>
                <li>Subscription fees are stated at the time of purchase</li>
                <li>All fees are non-refundable except as required by law or as specified in our Refund Policy</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">4.2 Billing</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Subscription fees are billed in advance on a recurring basis (monthly or annually as selected)</li>
                <li>Payment is due immediately upon subscription</li>
                <li>We use third-party payment processors (including Paddle) to handle billing</li>
                <li>You authorize us to charge your payment method for all fees</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">4.3 Automatic Renewal</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Subscriptions automatically renew at the end of each billing period</li>
                <li>You will be charged the then-current subscription fee</li>
                <li>You may cancel automatic renewal at any time through your account settings</li>
                <li>Cancellations take effect at the end of the current billing period</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">4.4 Price Changes</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>We may change subscription fees at any time</li>
                <li>We will provide at least 30 days' notice of any price changes</li>
                <li>Continued use of services after a price change constitutes acceptance of the new price</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">4.5 Refunds</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Refunds are governed by our Refund Policy</li>
                <li>Refund requests must be made within 7 days of initial purchase</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">5. Acceptable Use</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">5.1 Permitted Use</h3>
              <p className="text-gray-300 mb-4">
                You agree to use our services only for lawful purposes and in accordance with these Terms.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">5.2 Prohibited Activities</h3>
              <p className="text-gray-300 mb-4">You agree NOT to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on intellectual property rights of others</li>
                <li>Upload or transmit viruses, malware, or malicious code</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Use automated systems (bots, scrapers) without permission</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Impersonate any person or entity</li>
                <li>Interfere with or disrupt our services</li>
                <li>Use our services for any illegal or unauthorized purpose</li>
                <li>Share your account credentials with others</li>
                <li>Resell or redistribute our services without authorization</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">5.3 Consequences of Violation</h3>
              <p className="text-gray-300 mb-4">We reserve the right to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Suspend or terminate your account immediately</li>
                <li>Remove or disable content that violates these Terms</li>
                <li>Report violations to law enforcement</li>
                <li>Take legal action as appropriate</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">6. Intellectual Property</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">6.1 Our Property</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>All content, features, and functionality of our services are owned by AbleHQ Ltd</li>
                <li>This includes software, text, graphics, logos, icons, images, audio, video, and trademarks</li>
                <li>You may not copy, modify, distribute, or create derivative works without permission</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">6.2 Your Content</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>You retain ownership of content you upload to our services</li>
                <li>You grant us a license to use, store, and process your content to provide our services</li>
                <li>You represent that you have all necessary rights to the content you upload</li>
                <li>You are solely responsible for your content and its legality</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">6.3 Feedback</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Any feedback or suggestions you provide may be used by us without obligation to you</li>
                <li>You grant us all rights to use, modify, and incorporate feedback into our services</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">7. Data and Privacy</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">7.1 Data Collection</h3>
              <p className="text-gray-300 mb-4">We collect and process personal data as described in our Privacy Policy, including:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Account information (name, email)</li>
                <li>Payment and billing data</li>
                <li>User-generated content and files</li>
                <li>Usage data and analytics</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">7.2 Data Usage</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Your data is used to provide and improve our services</li>
                <li>We do not sell your personal data to third parties</li>
                <li>We may use aggregated, anonymized data for analytics and research</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">7.3 Data Security</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>We implement reasonable security measures to protect your data</li>
                <li>However, no system is completely secure, and we cannot guarantee absolute security</li>
                <li>You are responsible for maintaining the security of your account</li>
              </ul>
            </section>

            {/* Section 8 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">8. Service Availability</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">8.1 Uptime</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>We strive to maintain high service availability</li>
                <li>We do not guarantee uninterrupted or error-free service</li>
                <li>Scheduled maintenance may cause temporary service disruptions</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">8.2 Service Modifications</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>We may modify, suspend, or discontinue any part of our services at any time</li>
                <li>We will provide reasonable notice of material changes</li>
                <li>We are not liable for any modification, suspension, or discontinuation of services</li>
              </ul>
            </section>

            {/* Section 9 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">9. Third-Party Services</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">9.1 Third-Party Links</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Our services may contain links to third-party websites or services</li>
                <li>We are not responsible for the content or practices of third-party services</li>
                <li>Your use of third-party services is at your own risk</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">9.2 Payment Processing</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>We use Paddle and other third-party payment processors</li>
                <li>Payment processing is subject to the third party's terms and conditions</li>
                <li>We are not responsible for errors or issues related to payment processing</li>
              </ul>
            </section>

            {/* Section 10 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">10. Limitation of Liability</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">10.1 Disclaimer of Warranties</h3>
              <p className="text-gray-300 mb-4 uppercase font-medium">
                OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">10.2 Limitation of Liability</h3>
              <p className="text-gray-300 mb-4">TO THE MAXIMUM EXTENT PERMITTED BY LAW:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>WE ARE NOT LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES</li>
                <li>OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID IN THE 12 MONTHS PRECEDING THE CLAIM</li>
                <li>THIS INCLUDES DAMAGES FOR LOSS OF PROFITS, DATA, USE, OR OTHER INTANGIBLE LOSSES</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">10.3 Exceptions</h3>
              <p className="text-gray-300">
                Some jurisdictions do not allow certain limitations of liability. In such cases, our liability is limited to the maximum extent permitted by law.
              </p>
            </section>

            {/* Section 11 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">11. Indemnification</h2>
              <p className="text-gray-300 mb-4">
                You agree to indemnify, defend, and hold harmless AbleHQ Ltd, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Your use of our services</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any rights of others</li>
                <li>Your content or data</li>
              </ul>
            </section>

            {/* Section 12 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">12. Termination</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">12.1 Termination by You</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>You may cancel your subscription at any time through your account settings</li>
                <li>Cancellation takes effect at the end of the current billing period</li>
                <li>You remain responsible for all charges incurred before cancellation</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">12.2 Termination by Us</h3>
              <p className="text-gray-300 mb-4">We may suspend or terminate your account immediately if:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>You violate these Terms</li>
                <li>Your account is inactive for an extended period</li>
                <li>We cease providing services</li>
                <li>Required by law</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">12.3 Effect of Termination</h3>
              <p className="text-gray-300 mb-4">Upon termination:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Your right to use our services ceases immediately</li>
                <li>We may delete your account and data after a reasonable period</li>
                <li>Provisions that should survive termination (including payment obligations, limitations of liability) will remain in effect</li>
              </ul>
            </section>

            {/* Section 13 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">13. Governing Law and Disputes</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">13.1 Governing Law</h3>
              <p className="text-gray-300 mb-4">
                These Terms are governed by the laws of Nigeria, without regard to conflict of law principles.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">13.2 Dispute Resolution</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>We encourage resolving disputes informally by contacting us at <a href="mailto:support@ablehq.org" className="text-blue-400 hover:underline">support@ablehq.org</a></li>
                <li>If informal resolution fails, disputes will be resolved through binding arbitration or small claims court</li>
                <li>You waive the right to participate in class action lawsuits or class-wide arbitration</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">13.3 Jurisdiction</h3>
              <p className="text-gray-300">
                For any disputes not subject to arbitration, you agree to the exclusive jurisdiction of courts in Nigeria.
              </p>
            </section>

            {/* Section 14 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">14. General Provisions</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">14.1 Entire Agreement</h3>
              <p className="text-gray-300 mb-4">
                These Terms, together with our Privacy Policy and Refund Policy, constitute the entire agreement between you and AbleHQ Ltd.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">14.2 Severability</h3>
              <p className="text-gray-300 mb-4">
                If any provision of these Terms is found to be unenforceable, the remaining provisions will remain in effect.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">14.3 Waiver</h3>
              <p className="text-gray-300 mb-4">
                Our failure to enforce any right or provision does not constitute a waiver of that right or provision.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">14.4 Assignment</h3>
              <p className="text-gray-300 mb-4">
                You may not assign or transfer these Terms without our consent. We may assign these Terms without restriction.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">14.5 Force Majeure</h3>
              <p className="text-gray-300 mb-4">
                We are not liable for delays or failures due to circumstances beyond our reasonable control.
              </p>

              <h3 className="text-xl font-medium mb-3 mt-6">14.6 No Agency</h3>
              <p className="text-gray-300">
                Nothing in these Terms creates a partnership, joint venture, or agency relationship.
              </p>
            </section>

            {/* Section 15 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">15. Changes to Terms</h2>
              
              <h3 className="text-xl font-medium mb-3 mt-6">15.1 Modifications</h3>
              <p className="text-gray-300 mb-4">We reserve the right to modify these Terms at any time. Changes will be effective:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Immediately for new users</li>
                <li>30 days after notification for existing users</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">15.2 Notification</h3>
              <p className="text-gray-300 mb-4">We will notify you of material changes via:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Email to your registered address</li>
                <li>Notice on our website</li>
                <li>In-app notification</li>
              </ul>

              <h3 className="text-xl font-medium mb-3 mt-6">15.3 Continued Use</h3>
              <p className="text-gray-300">
                Your continued use of our services after changes take effect constitutes acceptance of the modified Terms.
              </p>
            </section>

            {/* Section 16 */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">16. Contact Information</h2>
              <p className="text-gray-300 mb-4">If you have any questions about these Terms, please contact us:</p>
              
              <div className="text-gray-300 space-y-2 mb-6">
                <p><strong className="text-white">AbleHQ Ltd</strong></p>
                <p>Email: <a href="mailto:support@ablehq.org" className="text-blue-400 hover:underline">support@ablehq.org</a></p>
                <p>Website: <a href="https://ablehq.org" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">https://ablehq.org</a></p>
              </div>

              <p className="text-gray-300 mb-4">
                For customer support inquiries: <a href="mailto:support@ablehq.org" className="text-blue-400 hover:underline">support@ablehq.org</a>
              </p>
              <p className="text-gray-300">
                For legal inquiries: <a href="mailto:legal@ablehq.org" className="text-blue-400 hover:underline">legal@ablehq.org</a>
              </p>
            </section>

            <hr className="border-gray-700 my-8" />

            <div className="text-gray-300">
              <p>
                By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
