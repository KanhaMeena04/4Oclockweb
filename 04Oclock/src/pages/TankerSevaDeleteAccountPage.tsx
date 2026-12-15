import { SEO } from "../components/SEO";
import { Link } from "../router";
import "../components/styles/TankerSeva.css";

export function TankerSevaDeleteAccountPage() {
  return (
    <div className="ts-page">
      <SEO
        title="Account & Data Deletion – TankerSeva"
        description="Request account and personal data deletion for TankerSeva (Customer App and Supplier App) operated by 4 O'Clock Technologies."
        canonical="https://www.4oclocktechnologies.in/tankerseva/delete-account"
      />

      <div className="ts-container">
        <div className="ts-legal-wrap">
          <nav className="ts-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="ts-breadcrumb-sep">/</span>
            <Link to="/tankerseva">TankerSeva</Link>
            <span className="ts-breadcrumb-sep">/</span>
            <span className="ts-breadcrumb-current">Account &amp; Data Deletion</span>
          </nav>

          <header className="ts-legal-header">
            <h1 className="ts-legal-title">Account &amp; Data Deletion – TankerSeva</h1>
            <div className="ts-legal-meta">
              <span><strong>Product:</strong> TankerSeva (Customer App &amp; Supplier App)</span>
              <span><strong>Operated by:</strong> 4 O'Clock Technologies</span>
            </div>
          </header>

          <div className="ts-legal-body">
            <section className="ts-legal-section">
              <h2>1. What Account Deletion Means</h2>
              <p>
                When your TankerSeva account deletion request is verified and processed, your
                active user profile (such as name, phone number, email address, saved delivery
                addresses, and app preferences) is removed or anonymized from active platform
                systems, and you will no longer be able to sign in with that account.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>2. How to Request Account Deletion</h2>
              <p>
                Account deletion requests for TankerSeva are currently handled through our
                support team to ensure proper identity verification and resolution of any
                pending bookings or settlements.
              </p>
              <div className="ts-info-box">
                <p><strong>Email Support Request:</strong></p>
                <p>
                  Send an email to{" "}
                  <a href="mailto:4oclocktechnologies.info@gmail.com?subject=TankerSeva%20Account%20Deletion%20Request">
                    4oclocktechnologies.info@gmail.com
                  </a>{" "}
                  with the subject line <strong>&quot;TankerSeva Account Deletion Request&quot;</strong>.
                </p>
              </div>
            </section>

            <section className="ts-legal-section">
              <h2>3. Information Required to Identify Your Account</h2>
              <p>To help us locate and verify your account, please include:</p>
              <ul>
                <li>Your registered full name.</li>
                <li>Your registered phone number and/or email address.</li>
                <li>Whether your request is for the <strong>Customer App</strong> or <strong>Supplier App</strong>.</li>
              </ul>
              <p>
                <strong>Important Security Notice:</strong> Never send your password, PIN, or
                OTP in your email or support message. Our team will never ask for your
                password or OTP.
              </p>
            </section>

            <section className="ts-legal-section">
              <h2>4. Data Retained for Legal, Security &amp; Financial Compliance</h2>
              <p>
                Certain records cannot be immediately deleted and may be retained where
                required by applicable law, tax/accounting regulations, fraud prevention, or
                dispute resolution, including:
              </p>
              <ul>
                <li>Payment transaction records, invoices, and refund history.</li>
                <li>Completed booking and delivery logs required for financial or legal compliance.</li>
                <li>Records related to unresolved disputes, chargebacks, or safety investigations.</li>
              </ul>
            </section>

            <section className="ts-legal-section">
              <h2>5. Contact &amp; Support</h2>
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
                  For more details on how we handle your data, please review our{" "}
                  <Link to="/tankerseva/privacy">Privacy Policy</Link>.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
