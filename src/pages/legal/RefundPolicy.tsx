import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function RefundPolicy() {
  return (
    <div className="w-screen flex flex-col bg-black">
      <Header />
      <main className="min-h-screen bg-black text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Refund Policy</h1>
          <p className="text-gray-400 mb-12">Last Updated: February 5, 2026</p>
          
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-gray-300 mb-8">
              This Refund Policy applies to all subscription purchases made through AbleHQ Ltd and its products, including Salad.
            </p>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">7-Day Money-Back Guarantee</h2>
              <p className="text-gray-300">
                We offer a 7-day money-back guarantee on all subscription purchases. If you are not satisfied with your subscription for any reason, you may request a full refund within 7 days of your initial purchase date.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">How to Request a Refund</h2>
              <p className="text-gray-300 mb-4">To request a refund, please contact us at:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Email: <a href="mailto:support@ablehq.org" className="text-blue-400 hover:underline">support@ablehq.org</a></li>
                <li>Subject Line: "Refund Request"</li>
              </ul>
              <p className="text-gray-300 mb-2">Please include:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Your account email address</li>
                <li>Order/transaction number (if available)</li>
                <li>Reason for refund (optional but appreciated)</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Refund Processing</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Refund requests made within 7 days of purchase will be processed within 5-10 business days</li>
                <li>Refunds will be issued to the original payment method used for the purchase</li>
                <li>You will receive an email confirmation once your refund has been processed</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">What Happens After a Refund</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Your subscription will be cancelled immediately upon refund approval</li>
                <li>You will lose access to all premium features and services</li>
                <li>Any data associated with your account will be handled according to our Privacy Policy</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Recurring Subscriptions</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Refunds apply only to the current billing period</li>
                <li>To avoid future charges, please cancel your subscription before the next billing cycle</li>
                <li>Subscription cancellations can be made at any time through your account settings or by contacting support</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Exclusions</h2>
              <p className="text-gray-300 mb-4">This refund policy does not apply to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Subscriptions older than 7 days from the initial purchase date</li>
                <li>Renewal payments (refunds only apply to the initial purchase)</li>
                <li>Accounts terminated for violation of our Terms of Service</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Changes to Billing</h2>
              <p className="text-gray-300 mb-4">If you upgrade or downgrade your subscription:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>The 7-day refund period applies only to the original purchase date</li>
                <li>Changes to your subscription plan do not reset the refund eligibility period</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-gray-300 mb-4">
                If you have any questions about our refund policy, please contact us at{" "}
                <a href="mailto:support@ablehq.org" className="text-blue-400 hover:underline">support@ablehq.org</a>.
              </p>
            </section>

            <hr className="border-gray-700 my-8" />

            <div className="text-gray-400">
              <p className="font-semibold text-white">AbleHQ Ltd</p>
              <p>Registered in Nigeria</p>
              <p>Email: <a href="mailto:support@ablehq.org" className="text-blue-400 hover:underline">support@ablehq.org</a></p>
              <p>Website: <a href="https://ablehq.org" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">https://ablehq.org</a></p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
