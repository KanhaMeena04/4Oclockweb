import React from "react";
import Marquee from "react-fast-marquee";
import { MdFormatQuote, MdPerson, MdStar } from "react-icons/md";
import { PROJECTS_DATA } from "../data/projects";
import "./styles/Testimonials.css";

const ACCENT_COLORS = ["#ea580c", "#f59e0b", "#0ea5e9", "#76b82a"];

const PROJECT_FEEDBACK: Record<string, string> = {
  "tech-master":
    "Tech Master's interactive learning platform turned out fast, intuitive, and reliable for thousands of daily students.",
  "popli":
    "Popli's creator tools and smooth media workflows helped our community onboard and collaborate effortlessly.",
  "medsseva":
    "MedsSeva simplified healthcare ordering with clean UX, quick search, and dependable backend performance.",
  "mafrend":
    "Mafrend's real-time social and protocol features were engineered with impressive speed and zero downtime.",
  "ecd-kart":
    "ECD KART's delivery and inventory flows became noticeably faster, helping our operations scale smoothly.",
  "oveventz":
    "Oveventz brought our event booking experience online with a modern interface that customers love using.",
  "buildveritas":
    "BuildVeritas gained a rock-solid enterprise portal with transparent tracking and crisp data visualization.",
  "easyship":
    "EasyShip streamlined our logistics dispatch and shipment tracking into one unified, easy-to-use dashboard.",
  "waseeny":
    "Waseeny's on-demand delivery app launched on time with smooth live updates and a clean mobile experience.",
  "surplus-loyalty":
    "Surplus Loyalty's rewards engine boosted customer retention with instant point tracking and seamless redemptions.",
  "the-gig":
    "The Gig connected freelancers and clients through a responsive, clutter-free marketplace built for scale.",
  "treesh":
    "Treesh's interactive product showcase delivered fluid animations and noticeably higher user engagement.",
  "market99":
    "Market99's digital storefront handled high traffic effortlessly with fast page loads and smooth checkout.",
  "joyalukkas":
    "Joyalukkas's digital experience reflected our brand elegance while keeping browsing fast on every device.",
  "funtook":
    "Funtook made celebration planning effortless with a vibrant, mobile-friendly interface and quick booking.",
  "scalyx":
    "Scalyx's AI-driven workflows were integrated cleanly, giving our team actionable insights in real time.",
  "zerobrokerage":
    "ZeroBrokerage simplified property discovery with verified listings, smart filters, and instant lead routing.",
  "vctc-pune":
    "VCTC Pune's training portal organized courses, batches, and student progress into one clean system.",
  "afnan-perfumes":
    "Afnan Perfumes' global storefront delivered rich visuals and a luxury shopping experience across mobile and web.",
  "akaar-jewellery":
    "Akaar Jewellery's catalog and custom inquiry flow elevated our online presence with refined visual detail.",
  "prettynbeauty":
    "PrettyNbeauty's salon booking system reduced scheduling friction and improved repeat customer visits.",
  "baba-dairy":
    "BABA Dairy's daily subscription and delivery management became completely streamlined and error-free.",
  "trider":
    "Trider's ride and service dispatch platform delivered reliable real-time coordination for drivers and users.",
  "vlands":
    "Vlands's investment platform combined strong security with a clear, confidence-inspiring user interface.",
  "let-me-trip":
    "Let Me Trip made itinerary planning and travel bookings fast, visual, and enjoyable for our travelers.",
  "zigma":
    "Zigma's analytics dashboard turned complex operational data into clear, real-time executive views.",
  "unik-naturals":
    "Unik Naturals's e-commerce platform showcased our organic range cleanly and lifted online conversions.",
  "desh-ghumo":
    "Desh Ghumo's travel portal simplified tour discovery and bookings with a fast, mobile-first layout.",
};

export const Testimonials: React.FC = () => {
  return (
    <section className="testimonials-section" aria-label="Client Testimonials">
      <div className="testimonials-header">
        <span className="testimonials-tag">CLIENT FEEDBACK</span>
        <h2 className="testimonials-title">What Our Clients Say</h2>
        <p className="testimonials-subtitle">
          Trusted by founders, enterprises, and growing brands for delivering reliable software and thoughtful digital experiences.
        </p>
      </div>

      <div className="testimonials-marquee-wrap">
        <Marquee speed={38} gradient={false} pauseOnHover>
          {PROJECTS_DATA.map((project, idx) => {
            const accentColor = ACCENT_COLORS[idx % ACCENT_COLORS.length];
            const feedback =
              PROJECT_FEEDBACK[project.id] ||
              `${project.title} was delivered with clean architecture, smooth performance, and strong attention to detail.`;

            return (
              <div key={project.id} className="testimonial-card-outer">
                <div
                  className="testimonial-top-quote"
                  style={{ color: accentColor }}
                  aria-hidden="true"
                >
                  <MdFormatQuote />
                </div>

                <div className="testimonial-card">
                  <div className="testimonial-card-top">
                    <div
                      className="testimonial-avatar-ring"
                      style={{ color: accentColor }}
                      aria-hidden="true"
                    >
                      <MdPerson />
                    </div>
                    <div className="testimonial-meta">
                      <h3 className="testimonial-client-name">{project.client}</h3>
                      <p className="testimonial-client-role">{project.title}</p>
                      <div
                        className="testimonial-accent-bar"
                        style={{ backgroundColor: accentColor }}
                      />
                    </div>
                  </div>

                  <p className="testimonial-text">{feedback}</p>

                  <div
                    className="testimonial-stars-ribbon"
                    style={{ backgroundColor: accentColor }}
                    aria-label="5 out of 5 stars"
                  >
                    <MdStar />
                    <MdStar />
                    <MdStar />
                    <MdStar />
                    <MdStar />
                  </div>
                </div>
              </div>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
};

export default Testimonials;
