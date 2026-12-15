import { SEO } from "../components/SEO";
import { Link } from "../router";
import "../components/styles/TankerSeva.css";

export function TankerSevaTermsPage() {
  return (
    <div className="ts-page">
      <SEO
        title="Terms & Conditions – TankerSeva"
        description="Terms & Conditions governing the use of TankerSeva Customer App, Supplier App, and related services operated by 4 O'Clock Technologies."
        canonical="https://www.4oclocktechnologies.in/tankerseva/terms"
      />

      <div className="ts-container">
        <div className="ts-legal-wrap">
          <nav className="ts-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="ts-breadcrumb-sep">/</span>
            <Link to="/tankerseva">TankerSeva</Link>
            <span className="ts-breadcrumb-sep">/</span>
            <span className="ts-breadcrumb-current">Terms &amp; Conditions</span>
          </nav>

          <header className="ts-legal-header">
            <h1 className="ts-legal-title">Terms &amp; Conditions – TankerSeva</h1>
            <div className="ts-legal-meta">
              <span><strong>Effective Date:</strong> December 15, 2026</span>
              <span><strong>Last Updated:</strong> December 15, 2026</span>
              <span><strong>Operated by:</strong> 4 O'Clock Technologies</span>
            </div>
          </header>

          <div className="ts-legal-body">
            <section className="ts-legal-section">
              <h2>1. Platform Role &amp; Acceptance</h2>
              <p>
                TankerSeva is a digital technology platform operated by 4 O'Clock Technologies
                (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) that connects customers
                seeking water tanker deliveries with independent water tanker suppliers and
                fleet operators.
              </p>
              <p>
                TankerSeva acts solely as a technology facilitator for booking, coordination, and
                payment facilitation. TankerSeva does not itself own water sources, operate
                water tankers, or directly supply water. The actual supply, water quality,
                quantity, and physical delivery are the responsibility of the assigned
                independent supplier.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>2. User Eligibility &amp; Account Registration</h2>
              <ul>
                <li>Users must be legally capable of entering into binding agreements under applicable law.</li>
                <li>You agree to provide accurate, current, and complete information during registration and to keep your account details updated.</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials and all activities occurring under your account.</li>
              </ul>
            </section>

            <section className="ts-legal-section">
              <h2>3. Customer Responsibilities</h2>
              <ul>
                <li>Provide accurate delivery address, contact details, tanker access instructions, and water category requirements.</li>
                <li>Ensure safe, lawful, and accessible entry and unloading space for the water tanker at the delivery location.</li>
                <li>Make timely payments for confirmed bookings in accordance with the displayed pricing.</li>
              </ul>
            </section>

            <section className="ts-legal-section">
              <h2>4. Supplier Responsibilities</h2>
              <ul>
                <li>Maintain valid business, vehicle, driver, and applicable KYC/verification records as required on the platform.</li>
                <li>Ensure that water supplied matches the ordered category, quantity, and applicable local standards.</li>
                <li>Fulfill accepted bookings safely, professionally, and within the agreed delivery window.</li>
              </ul>
            </section>

            <section className="ts-legal-section">
              <h2>5. Booking, Cancellation &amp; Refunds</h2>
              <p>
                Bookings are subject to supplier availability in your service area. Cancellation
                eligibility and any applicable cancellation charges depend on the booking stage
                (such as before or after supplier dispatch).
              </p>
              <p>
                Approved refunds for eligible cancellations or failed deliveries are processed
                back to the original payment method through the payment gateway, subject to
                standard banking and payment processor timelines.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>6. Payment Gateway Transactions</h2>
              <p>
                Digital payments on TankerSeva are processed through third-party payment gateways
                such as Cashfree. By making a payment, you agree to comply with the applicable
                terms of the payment service provider. TankerSeva does not store complete card
                credentials.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>7. Water Category &amp; Quality Responsibilities</h2>
              <p>
                Customers are responsible for selecting the appropriate water category (such as
                domestic, commercial, or non-potable/construction use) for their intended
                purpose. Suppliers are solely responsible for the source, quality, and fitness of
                the water delivered.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>8. Delivery Schedules &amp; Availability</h2>
              <p>
                Estimated delivery times are indicative and may be affected by traffic, weather,
                local restrictions, or operational factors beyond our control. TankerSeva does
                not guarantee uninterrupted availability in all locations at all times.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>9. Subscriptions, Recurring Bookings &amp; Corporate Supply</h2>
              <p>
                Where recurring bookings, subscriptions, or business/corporate supply contracts
                are offered, they are governed by the specific schedule, pricing, and service
                terms agreed upon at the time of enrollment or contract execution.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>10. Platform Fees &amp; Applicable Charges</h2>
              <p>
                TankerSeva may charge platform, convenience, or service fees, as well as
                applicable taxes, which will be clearly displayed prior to booking confirmation.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>11. Prohibited Activities</h2>
              <ul>
                <li>Providing false information, impersonating another person, or misusing KYC/verification documents.</li>
                <li>Attempting to bypass platform payments, manipulate pricing, or interfere with platform security.</li>
                <li>Using the platform for any unlawful, fraudulent, or abusive purpose.</li>
              </ul>
            </section>

            <section className="ts-legal-section">
              <h2>12. Suspension &amp; Termination</h2>
              <p>
                We reserve the right to suspend or terminate accounts that violate these Terms,
                engage in fraudulent or unsafe conduct, or pose a risk to users, suppliers, or
                platform integrity.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>13. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by applicable law, 4 O'Clock Technologies and
                TankerSeva shall not be liable for indirect, incidental, or consequential damages,
                or for acts, omissions, delays, or water quality issues attributable to
                independent suppliers or third-party service providers.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>14. Dispute Resolution, Governing Law &amp; Jurisdiction</h2>
              <p>
                These Terms are governed by the laws of India. Any disputes arising out of or
                relating to TankerSeva shall be subject to the exclusive jurisdiction of the
                competent courts in India, after good-faith efforts to resolve the matter
                amicably through support.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>15. Contact Details</h2>
              <div className="ts-info-box">
                <p><strong>Company:</strong> 4 O'Clock Technologies</p>
                <p><strong>Product:</strong> TankerSeva</p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:4oclocktechnologies.info@gmail.com">
                    4oclocktechnologies.info@gmail.com
                  </a>
                </p>
                <p><strong>Phone:</strong> +91 6264601696</p>
                <p>
                  <strong>Website:</strong>{" "}
                  <a href="https://www.4oclocktechnologies.in/" target="_blank" rel="noreferrer">
                    https://www.4oclocktechnologies.in/
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
