import { MdArrowOutward, MdBusiness, MdLocalShipping, MdPhoneAndroid, MdSchedule, MdSecurity, MdWaterDrop } from "react-icons/md";
import { SEO } from "../components/SEO";
import { Link } from "../router";
import "../components/styles/TankerSeva.css";

export function TankerSevaPage() {
  return (
    <div className="ts-page">
      <SEO
        title="TankerSeva – Smart Water Tanker Booking & Supply Management Platform"
        description="TankerSeva (Pani On Demand) by 4 O'Clock Technologies connects households, societies, and businesses with verified water tanker suppliers through dedicated Customer and Supplier apps."
        canonical="https://www.4oclocktechnologies.in/tankerseva"
      />

      <div className="ts-container">
        <nav className="ts-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="ts-breadcrumb-sep">/</span>
          <span className="ts-breadcrumb-current">TankerSeva</span>
        </nav>

        {/* Hero Section */}
        <section className="ts-hero">
          <div className="ts-badge">
            <MdWaterDrop /> Product by 4 O'Clock Technologies
          </div>
          <p className="ts-hero-tagline">Pani On Demand</p>
          <h1 className="ts-hero-title">
            TankerSeva – Smart Water Tanker Booking &amp; Supply Management Platform
          </h1>
          <p className="ts-hero-subtitle">
            A unified digital platform designed to simplify online water tanker booking,
            connect customers with verified water suppliers, and streamline delivery
            coordination for residential and commercial water needs.
          </p>
          <div className="ts-hero-actions">
            <Link to="/contact" className="ts-btn-primary">
              Get in Touch <MdArrowOutward />
            </Link>
            <Link to="/tankerseva/privacy" className="ts-btn-secondary">
              Privacy Policy
            </Link>
          </div>
        </section>

        {/* About TankerSeva */}
        <section className="ts-section" id="about-tankerseva">
          <div className="ts-section-head">
            <span className="ts-section-tag">About TankerSeva</span>
            <h2 className="ts-section-title">Modernizing Water Tanker Logistics</h2>
            <p className="ts-section-desc">
              Built by 4 O'Clock Technologies, TankerSeva brings structure, transparency, and
              convenience to water tanker ordering and supply operations. Whether for urgent
              household requirements or recurring commercial demand, TankerSeva bridges the gap
              between water buyers and verified local tanker operators.
            </p>
          </div>
        </section>

        {/* Our Services */}
        <section className="ts-section" id="our-services">
          <div className="ts-section-head">
            <span className="ts-section-tag">Our Services</span>
            <h2 className="ts-section-title">Comprehensive Water Supply Capabilities</h2>
          </div>
          <div className="ts-grid-3">
            <div className="ts-card">
              <div className="ts-card-icon"><MdWaterDrop /></div>
              <h3>Online Water Tanker Booking</h3>
              <p>
                Book water tankers digitally based on capacity, water category, and delivery
                location without manual phone-call coordination.
              </p>
            </div>
            <div className="ts-card">
              <div className="ts-card-icon"><MdSchedule /></div>
              <h3>Scheduled &amp; Recurring Deliveries</h3>
              <p>
                Plan single deliveries in advance or set up recurring water supply schedules
                for societies, hostels, and commercial premises.
              </p>
            </div>
            <div className="ts-card">
              <div className="ts-card-icon"><MdLocalShipping /></div>
              <h3>Real-Time Booking &amp; Delivery Management</h3>
              <p>
                Track booking confirmations, supplier assignment, and delivery status updates
                from dispatch to completion.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="ts-section" id="how-it-works">
          <div className="ts-section-head">
            <span className="ts-section-tag">How It Works</span>
            <h2 className="ts-section-title">Simple, Structured Workflow</h2>
          </div>
          <div className="ts-grid-3">
            <div className="ts-card">
              <h3>1. Select Location &amp; Requirement</h3>
              <p>
                Choose your delivery address, tanker capacity, water type, and preferred
                delivery schedule in the Customer App.
              </p>
            </div>
            <div className="ts-card">
              <h3>2. Verified Supplier Assignment</h3>
              <p>
                Available, verified water suppliers receive the request, confirm availability,
                and assign a tanker and driver for the order.
              </p>
            </div>
            <div className="ts-card">
              <h3>3. Coordinated Delivery &amp; Payment</h3>
              <p>
                Receive order updates through delivery completion with transparent pricing and
                digital payment options.
              </p>
            </div>
          </div>
        </section>

        {/* Customer App & Supplier App */}
        <section className="ts-section" id="applications">
          <div className="ts-section-head">
            <span className="ts-section-tag">Mobile Applications</span>
            <h2 className="ts-section-title">Dedicated Customer &amp; Supplier Apps</h2>
          </div>
          <div className="ts-grid-2">
            <div className="ts-card" id="customer-app">
              <div className="ts-card-icon"><MdPhoneAndroid /></div>
              <h3>Customer App</h3>
              <p>
                Designed for households, residential societies, and businesses to order and
                manage water deliveries effortlessly.
              </p>
              <ul className="ts-list">
                <li>Location-based delivery address selection</li>
                <li>On-demand and scheduled tanker bookings</li>
                <li>Order history and booking status notifications</li>
                <li>Transparent pricing and digital payment support</li>
              </ul>
            </div>

            <div className="ts-card" id="supplier-app">
              <div className="ts-card-icon"><MdLocalShipping /></div>
              <h3>Supplier App</h3>
              <p>
                Built for water tanker owners, fleet operators, and drivers to manage incoming
                orders and daily operations.
              </p>
              <ul className="ts-list">
                <li>Supplier onboarding and verification/KYC support</li>
                <li>Tanker fleet and driver management</li>
                <li>Order acceptance, dispatch, and delivery updates</li>
                <li>Settlement and transaction record visibility</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Business & Corporate Water Supply */}
        <section className="ts-section" id="corporate-supply">
          <div className="ts-section-head">
            <span className="ts-section-tag">Business &amp; Corporate Water Supply</span>
            <h2 className="ts-section-title">Built for Bulk &amp; Commercial Demand</h2>
            <p className="ts-section-desc">
              TankerSeva supports bulk water requirements and structured supply coordination
              for organizations that depend on reliable daily or periodic water delivery.
            </p>
          </div>
          <div className="ts-grid-3">
            <div className="ts-card">
              <div className="ts-card-icon"><MdBusiness /></div>
              <h3>Hospitality &amp; Healthcare</h3>
              <p>Hotels, resorts, hospitals, and clinics requiring dependable water supply.</p>
            </div>
            <div className="ts-card">
              <div className="ts-card-icon"><MdBusiness /></div>
              <h3>Industrial &amp; Commercial</h3>
              <p>Factories, warehouses, construction sites, and commercial establishments.</p>
            </div>
            <div className="ts-card">
              <div className="ts-card-icon"><MdBusiness /></div>
              <h3>Residential &amp; Institutional</h3>
              <p>Housing societies, apartments, hostels, and educational campuses.</p>
            </div>
          </div>
        </section>

        {/* Why Choose TankerSeva */}
        <section className="ts-section" id="why-tankerseva">
          <div className="ts-section-head">
            <span className="ts-section-tag">Why Choose TankerSeva</span>
            <h2 className="ts-section-title">Reliable Platform Architecture</h2>
          </div>
          <div className="ts-grid-2">
            <div className="ts-card">
              <div className="ts-card-icon"><MdSecurity /></div>
              <h3>Verified Suppliers &amp; Transparent Pricing</h3>
              <p>
                Structured supplier onboarding, clear order details, and digital payment
                integration help reduce uncertainty for both buyers and suppliers.
              </p>
            </div>
            <div className="ts-card">
              <div className="ts-card-icon"><MdWaterDrop /></div>
              <h3>End-to-End Digital Coordination</h3>
              <p>
                From booking placement to driver assignment and delivery confirmation, every
                step is organized within one platform.
              </p>
            </div>
          </div>
        </section>

        {/* Contact & Support */}
        <section className="ts-section" id="contact-support">
          <div className="ts-info-box">
            <span className="ts-section-tag">Contact &amp; Support</span>
            <h2 className="ts-section-title" style={{ fontSize: "26px" }}>
              Need Assistance with TankerSeva?
            </h2>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7, marginBottom: "16px" }}>
              For product inquiries, supplier onboarding, or customer support, reach out to
              4 O'Clock Technologies:
            </p>
            <p style={{ color: "#cbd5e1", margin: "4px 0" }}>
              <strong>Email:</strong>{" "}
              <a href="mailto:4oclocktechnologies.info@gmail.com" style={{ color: "#38bdf8" }}>
                4oclocktechnologies.info@gmail.com
              </a>
            </p>
            <p style={{ color: "#cbd5e1", margin: "4px 0" }}>
              <strong>Phone:</strong> +91 6264601696
            </p>
            <div style={{ marginTop: "20px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link to="/tankerseva/privacy" className="ts-btn-secondary">
                Privacy Policy
              </Link>
              <Link to="/tankerseva/terms" className="ts-btn-secondary">
                Terms &amp; Conditions
              </Link>
              <Link to="/tankerseva/delete-account" className="ts-btn-secondary">
                Account &amp; Data Deletion
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
