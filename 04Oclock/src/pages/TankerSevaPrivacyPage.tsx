import { SEO } from "../components/SEO";
import { Link } from "../router";
import "../components/styles/TankerSeva.css";

export function TankerSevaPrivacyPage() {
  return (
    <div className="ts-page">
      <SEO
        title="Privacy Policy – TankerSeva"
        description="Privacy Policy for TankerSeva (Customer App, Supplier App, and digital platforms) operated by 4 O'Clock Technologies."
        canonical="https://www.4oclocktechnologies.in/tankerseva/privacy"
      />

      <div className="ts-container">
        <div className="ts-legal-wrap">
          <nav className="ts-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="ts-breadcrumb-sep">/</span>
            <Link to="/tankerseva">TankerSeva</Link>
            <span className="ts-breadcrumb-sep">/</span>
            <span className="ts-breadcrumb-current">Privacy Policy</span>
          </nav>

          <header className="ts-legal-header">
            <h1 className="ts-legal-title">Privacy Policy – TankerSeva</h1>
            <div className="ts-legal-meta">
              <span><strong>Effective Date:</strong> December 15, 2026</span>
              <span><strong>Last Updated:</strong> December 15, 2026</span>
              <span><strong>Operated by:</strong> 4 O'Clock Technologies</span>
            </div>
          </header>

          <div className="ts-legal-body">
            <section className="ts-legal-section">
              <h2>Introduction</h2>
              <p>
                At 4 O'Clock Technologies, the company behind the TankerSeva brand
                (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), we are committed to protecting
                your privacy and personal information.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, disclose, store, and safeguard
                information when you visit our website or use TankerSeva services, including our
                Customer App, Supplier App, and associated digital platforms.
              </p>
              <p>
                Please read this policy carefully to understand how we handle your personal data.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>1. Information We Collect</h2>
              <p>Depending on how you use TankerSeva, we may collect:</p>
              <ul>
                <li>Personal identification information such as name, email address, and phone number.</li>
                <li>Customer delivery address and location information.</li>
                <li>Supplier business details, tanker information, and verification/KYC information where applicable.</li>
                <li>Booking details, water requirements, delivery schedules, and order history.</li>
                <li>Payment transaction information and payment status received through payment service providers. We do not intentionally store complete card credentials.</li>
                <li>Device and technical information such as IP address, device type, operating system, and application usage data.</li>
                <li>Customer support communications and feedback.</li>
                <li>Information required to operate driver and delivery management features.</li>
              </ul>
              <p>
                We only collect information that is actually required by the services and permissions being used.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>2. How We Use Your Information</h2>
              <p>We may use your information to:</p>
              <ul>
                <li>Register and authenticate customer and supplier accounts.</li>
                <li>Process and fulfill water tanker bookings.</li>
                <li>Coordinate suppliers, drivers, and deliveries.</li>
                <li>Share booking updates and important notifications.</li>
                <li>Process payments, refunds, and transaction records.</li>
                <li>Manage subscriptions, recurring bookings, and business contracts where available.</li>
                <li>Verify suppliers and manage platform security.</li>
                <li>Improve our applications, services, and customer experience.</li>
                <li>Respond to customer support requests.</li>
                <li>Prevent fraud and comply with applicable legal obligations.</li>
              </ul>
            </section>

            <section className="ts-legal-section">
              <h2>3. Sharing Your Information</h2>
              <ul>
                <li>We do not sell or rent personal information to third parties.</li>
                <li>We may share necessary booking and delivery information with assigned suppliers and drivers.</li>
                <li>We may share relevant transaction information with payment gateways such as Cashfree.</li>
                <li>We may use service providers for hosting, authentication, communications, analytics, and file storage, where implemented.</li>
                <li>We may disclose information when legally required or necessary to protect our rights and users.</li>
              </ul>
              <p>
                Information sharing is limited to what is necessary for the relevant service.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>4. Data Security</h2>
              <p>
                We implement reasonable technical and organizational security measures to protect
                personal information from unauthorized access, misuse, alteration, or disclosure.
              </p>
              <p>
                However, no method of electronic transmission or storage is completely secure, and
                absolute security cannot be guaranteed.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>5. Location Information</h2>
              <p>
                TankerSeva may request location permissions to support delivery address selection,
                supplier discovery, booking coordination, and delivery-related services.
              </p>
              <p>
                Users may control location permissions through their device settings. Some
                location-dependent features may not function properly if permission is denied.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>6. Cookies and Tracking Technologies</h2>
              <p>
                Our website may use cookies and similar technologies to maintain functionality,
                improve user experience, and understand website usage.
              </p>
              <p>
                Users can control cookies through their browser settings.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>7. Data Retention and Deletion</h2>
              <p>
                We retain personal information only for as long as necessary to provide our
                services, fulfill legitimate business requirements, and comply with applicable laws.
              </p>
              <p>
                Users may request account deletion and applicable personal data deletion through
                our designated{" "}
                <Link to="/tankerseva/delete-account">Account &amp; Data Deletion page</Link>{" "}
                or by contacting support.
              </p>
              <p>
                Certain transaction, financial, or legally required records may need to be
                retained where applicable law requires it.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>8. User Rights</h2>
              <p>Subject to applicable laws, users may request:</p>
              <ul>
                <li>Access to their personal information.</li>
                <li>Correction of inaccurate information.</li>
                <li>Deletion of eligible personal information.</li>
                <li>Clarification about how their information is processed.</li>
                <li>Assistance regarding privacy-related concerns.</li>
              </ul>
              <p>Contact us using the details provided below.</p>
            </section>

            <section className="ts-legal-section">
              <h2>9. Third-Party Services</h2>
              <p>
                TankerSeva may integrate with third-party services for payments, hosting,
                authentication, communication, and other operational requirements.
              </p>
              <p>
                These providers may process relevant information under their own privacy policies
                and applicable agreements. Users should review the relevant third-party privacy
                policies where applicable.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>10. Children&apos;s Privacy</h2>
              <p>
                TankerSeva is not intended for children to independently create accounts or use
                services without appropriate legal authorization.
              </p>
              <p>
                We do not knowingly collect children&apos;s personal information in violation of
                applicable laws.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>11. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Any revised version will be
                published on this page with an updated effective date.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>12. Contact Us</h2>
              <div className="ts-info-box">
                <p>
                  For privacy-related questions, complaints, or data requests, contact:
                </p>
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
