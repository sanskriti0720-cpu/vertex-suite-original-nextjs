// import React from "react";
// import Link from "../AppLink";
// import {
//   FaEnvelope,
//   FaGlobe,
//   FaMapMarkerAlt,
//   FaPhoneAlt,
//   FaShieldAlt,
//   FaWhatsapp,
// } from "react-icons/fa";
// import "./Footer.css";

// const footerColumns = [
//   {
//     title: "Products",
//     links: [
//       ["Instagram Automation", "/channels/instagram"],
//       ["WhatsApp Pay", "/products/whatsapp-payment"],
//       ["WhatsApp Chatbot", "/products/whatsapp-chatbot"],
//       ["WhatsApp Forms", "/products/whatsapp-forms"],
//       ["WhatsApp Business API", "/products/whatsapp-business-api"],
//       ["Click-to-WhatsApp Ads", "/products/click-to-whatsapp-ads"],
//       ["Messaging APIs", "/products/messaging-apis"],
//     ],
//   },
//   {
//     title: "Solutions",
//     links: [
//       ["Social Commerce Suite", "/solutions/social-commerce-suite"],
//       ["Marketing Suite", "/solutions/marketing-suite"],
//       ["Order & Shipment Suite", "/solutions/order-shipment-suite"],
//       ["Inventory Suite", "/solutions/inventory-suite"],
//       ["Warehouse Suite", "/solutions/warehouse-suite"],
//       ["Billing & Payment Suite", "/solutions/billing-suite"],
//       ["Analytics Suite", "/solutions/analytics-suite"],
//       ["Comm Channel Suite", "/solutions/communication-channel-suite"],
//       ["Office Suite", "/solutions/office-suite"],
//       ["Customer Rating Suite", "/solutions/customer-rating-suite"],
//     ],
//   },
//   {
//     title: "Legal Support",
//     links: [
//       ["Help Center", "/help-center"],
//       ["Privacy Policy", "/privacy-policy"],
//       ["Terms & Conditions", "/terms-and-conditions"],
//       ["Security", "/security"],
//       ["GDPR Compliance", "/gdpr-compliance"],
//       ["Sitemap", "/sitemap"],
//     ],
//   },
//   {
//     title: "Company",
//     links: [
//       ["About Us", "/company/about-us"],
//       ["Careers", "/company/careers"],
//       ["Partners", "/partners"],
//       ["Contact Us", "/contact-sales"],
//       ["Pricing", "/pricing"],
//       ["Blog", "/resources/blog"],
//     ],
//   },
// ];

// const socials = [
//   { img: "/assets/images/linkdn.webp", label: "LinkedIn", href: "https://www.linkedin.com/company/vertex-suite/" },
//   { img: "/assets/images/ing.webp", label: "Instagram", href: "https://www.instagram.com/vertexsuite/" },
//   { img: "/assets/images/fcb.webp", label: "Facebook", href: "https://www.facebook.com/people/Vertex-Suite/100095637273745/" },
//   { img: "/assets/images/you.webp", label: "YouTube", href: "https://www.youtube.com/@VertexSuite" },
//   { img: "/assets/images/twitter.webp", label: "Twitter", href: "https://twitter.com/VertexSuite" },
// ];

// function Footer() {
//   return (
//     <>
//       <div className="vs-footer-hero-section">
//       <div className="vs-footer-hero-shell">
//         <section className="vs-footer-hero">
//           <div className="vs-footer-hero-copy">
//             <h2>
//               Ready to Transform <span>Conversations into Conversions?</span>
//             </h2>
//             <p>
//               Launch powerful WhatsApp campaigns, automate engagement, and grow your business with Vertex Suite.
//             </p>
//             <div className="vs-footer-actions">
//               <a
//                 href="https://wa.me/919243334163"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="vs-footer-btn vs-footer-btn-primary"
//               >
//                 <FaWhatsapp /> Join on WhatsApp
//               </a>
//               <a
//                 href="mailto:info@vertexsuite.in?subject=Add%20me%20to%20developer%20updates"
//                 className="vs-footer-btn vs-footer-btn-secondary"
//               >
//                 <FaEnvelope /> Get developer updates
//               </a>
//             </div>
//           </div>

//           <div className="vs-footer-hero-video" aria-hidden="true">
//             <img src="/assets/images/chatbot.gif" alt="" />
//           </div>
//         </section>
//       </div>
//       </div>

//       <footer className="vs-footer">
//       <div className="vs-footer-shell">
//         <section className="vs-footer-main">

//             {/* <div className="vs-contact">
//               <h3>Get in Touch</h3>
//               <a href="https://maps.google.com/?q=ATMIK+BHARAT%2C+Block-86%2C+Plot-2%2C+Nehru+Nagar+East%2C+Bhilai%2C+Chhattisgarh+490020" target="_blank" rel="noreferrer"><FaMapMarkerAlt /> ATMIK BHARAT, H.O, Block-86, Plot-2, Nehru Nagar East, Bhilai, Chhattisgarh 490020</a>
//               <a href="tel:+91831901581"><FaPhoneAlt /> +91 83190 1581</a>
//               <a href="mailto:info@vertexsuite.in"><FaEnvelope /> info@vertexsuite.in</a>
//               <a href="https://www.vertexsuite.in" target="_blank" rel="noreferrer"><FaGlobe /> www.vertexsuite.in</a>
//             </div> */}


//           <div className="vs-footer-trust">
//             <div className="vs-certifications">
//               <div className="vs-cert"><span className="vs-cert-head"><FaShieldAlt /><small>CERTIFIED</small></span><strong>ISO 27001:2022</strong><em>Information Security<br />Management</em></div>
//               <div className="vs-cert"><span className="vs-cert-head"><FaShieldAlt /><small>CERTIFIED</small></span><strong>ISO 9001:2015</strong><em>Quality Management<br />System</em></div>
//             </div>
//             <div className="vs-socials">
//               {socials.map(({ img, label, href }) => (
//                 <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={`vs-social-${label.toLowerCase()}`}>
//                   <img src={img} alt={label} loading="lazy" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {footerColumns.map((column) => (
//             <nav className="vs-footer-column" key={column.title} aria-label={column.title}>
//               <h3>{column.title}</h3>
//               {column.links.map(([label, path]) =>
//                 column.title === "Products" && label.startsWith("WhatsApp") ? (
//                   <Link key={label} to={path}>{label}</Link>
//                 ) : (
//                   <span className="vs-footer-link-disabled" key={label}>{label}</span>
//                 )
//               )}
//             </nav>
//           ))}
//         </section>

//         <section className="vs-footer-bottom">
//           <a
//             className="vs-footer-brand"
//             href="https://atmikbharat.com/"
//             target="_blank"
//             rel="noreferrer"
//             aria-label="Atmik Bharat"
//           >
//             <img src="/assets/images/ATB.webp" alt="Atmik Bharat" />
//             <span className="vs-footer-brand-text">
//               <span className="vs-footer-brand-by">Platform by</span>
//               <strong>ATMIK BHARAT</strong>
//               <small>INDUSTRIES PVT LTD</small>
//             </span>
//           </a>
//           <div className="vs-copyright">
//             <span>© 2026 Atmik Bharat. All rights reserved.</span>
//             <small>Innovating Workflows.</small>
//           </div>
//           <div className="vs-bottom-trust-group">
//             <div className="vs-partner-row-bottom">
//               <img className="vs-partner-logo-bottom vs-partner-logo-bottom-meta" src="/assets/images/meta.webp" alt="Meta Business Partner" loading="lazy" />
//               <img className="vs-partner-logo-bottom vs-partner-logo-bottom-salesforce" src="/assets/images/sale.webp" alt="Salesforce Partner" loading="lazy" />
//               <img className="vs-partner-logo-bottom vs-partner-logo-bottom-nvidia" src="/assets/images/nvidia.webp" alt="NVIDIA Inception Program" loading="lazy" />
//             </div>
//           </div>
//         </section>
//       </div>
//       </footer>
//     </>
//   );
// }

// export default Footer;
import { sitePath } from "../../utils/sitePath.js";
import React from "react";
import Link from "../AppLink";
import {
  FaEnvelope,
  FaShieldAlt,
  FaWhatsapp,
} from "react-icons/fa";
import "./Footer.css";

const footerColumns = [
  {
    title: "Products",
    links: [
      ["Instagram Automation", "/channels/instagram"],
      ["WhatsApp Pay", "/products/whatsapp-payment"],
      ["WhatsApp Chatbot", "/products/whatsapp-chatbot"],
      ["WhatsApp Forms", "/products/whatsapp-forms"],
      ["WhatsApp Business API", "/products/whatsapp-business-api"],
      ["Click-to-WhatsApp Ads", "/products/click-to-whatsapp-ads"],
      ["Messaging APIs", "/products/messaging-apis"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["Social Commerce Suite", "/solutions/social-commerce-suite"],
      ["Marketing Suite", "/solutions/marketing-suite"],
      ["Order & Shipment Suite", "/solutions/order-shipment-suite"],
      ["Inventory Suite", "/solutions/inventory-suite"],
      ["Warehouse Suite", "/solutions/warehouse-suite"],
      ["Billing & Payment Suite", "/solutions/billing-suite"],
      ["Analytics Suite", "/solutions/analytics-suite"],
      ["Comm Channel Suite", "/solutions/communication-channel-suite"],
      ["Office Suite", "/solutions/office-suite"],
      ["Customer Rating Suite", "/solutions/customer-rating-suite"],
    ],
  },
  {
    title: "Legal Support",
    links: [
      ["Help Center", "/help-center"],
      ["Privacy Policy", "/privacy-policy"],
      ["Terms & Conditions", "/terms-and-conditions"],
      ["Security", "/security"],
      ["GDPR Compliance", "/gdpr-compliance"],
      ["Sitemap", "/sitemap"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/company/about-us"],
      ["Careers", "/company/careers"],
      ["Partners", "/partners"],
      ["Contact Us", "/contact-sales"],
      ["Pricing", "/pricing"],
      ["Blog", "/resources/blog"],
    ],
  },
];

const socials = [
  { img: sitePath("/assets/images/linkdn.webp"), label: "LinkedIn", href: "https://www.linkedin.com/company/vertex-suite/" },
  { img: sitePath("/assets/images/ing.webp"), label: "Instagram", href: "https://www.instagram.com/vertexsuite/" },
  { img: sitePath("/assets/images/fcb.webp"), label: "Facebook", href: "https://www.facebook.com/people/Vertex-Suite/100095637273745/" },
  { img: sitePath("/assets/images/you.webp"), label: "YouTube", href: "https://www.youtube.com/@VertexSuite" },
  { img: sitePath("/assets/images/twitter.webp"), label: "Twitter", href: "https://twitter.com/VertexSuite" },
];

function Footer() {
  return (
    <>
      <div className="vs-footer-hero-section">
        <div className="vs-footer-hero-shell">
          <section className="vs-footer-hero">
            <div className="vs-footer-hero-copy">
              <h2>
                Ready to Transform{" "}
                <span>Conversations into Conversions?</span>
              </h2>

              <p>
                Launch powerful WhatsApp campaigns, automate engagement, and
                grow your business with Vertex Suite.
              </p>

              <div className="vs-footer-actions">
                <a
                  href="https://wa.me/919243334163"
                  target="_blank"
                  rel="noreferrer"
                  className="vs-footer-btn vs-footer-btn-primary"
                >
                  <FaWhatsapp />
                  <span>Join on WhatsApp</span>
                </a>

                <a
                  href="mailto:info@vertexsuite.in?subject=Add%20me%20to%20developer%20updates"
                  className="vs-footer-btn vs-footer-btn-secondary"
                >
                  <FaEnvelope />
                  <span>Get developer updates</span>
                </a>
              </div>
            </div>

            <div className="vs-footer-hero-video" aria-hidden="true">
              <img src={sitePath("/assets/images/chatbot.gif")} alt="" />
            </div>
          </section>
        </div>
      </div>

      <footer className="vs-footer pb-[calc(72px+env(safe-area-inset-bottom,0px))] md:pb-0">
        <div className="vs-footer-shell">
          <section className="vs-footer-main">
            <div className="vs-footer-trust">
              <div className="vs-certifications">
                <div className="vs-cert">
                  <span className="vs-cert-head">
                    <FaShieldAlt />
                    <small>CERTIFIED</small>
                  </span>
                  <strong>ISO 27001:2022</strong>
                  <em>
                    Information Security
                    <br />
                    Management
                  </em>
                </div>

                <div className="vs-cert">
                  <span className="vs-cert-head">
                    <FaShieldAlt />
                    <small>CERTIFIED</small>
                  </span>
                  <strong>ISO 9001:2015</strong>
                  <em>
                    Quality Management
                    <br />
                    System
                  </em>
                </div>
              </div>

              <div className="vs-socials">
                {socials.map(({ img, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className={`vs-social-${label.toLowerCase()}`}
                  >
                    <img src={img} alt={label} loading="lazy" />
                  </a>
                ))}
              </div>
            </div>

            {footerColumns.map((column) => (
              <nav
                className="vs-footer-column"
                key={column.title}
                aria-label={column.title}
              >
                <h3>{column.title}</h3>

                {column.links.map(([label, path]) =>
                  column.title === "Products" &&
                  label.startsWith("WhatsApp") ? (
                    <Link key={label} to={path}>
                      {label}
                    </Link>
                  ) : (
                    <span className="vs-footer-link-disabled" key={label}>
                      {label}
                    </span>
                  )
                )}
              </nav>
            ))}
          </section>

          <section className="vs-footer-bottom">
            <a
              className="vs-footer-brand"
              href="https://atmikbharat.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Atmik Bharat"
            >
              <img src={sitePath("/assets/images/ATB.webp")} alt="Atmik Bharat" />
              <span className="vs-footer-brand-text">
                <span className="vs-footer-brand-by">Platform by</span>
                <strong>ATMIK BHARAT</strong>
                <small>INDUSTRIES PVT LTD</small>
              </span>
            </a>

            <div className="vs-copyright">
              <small className="vs-made-india">Made with ❤️ in India </small>
              <span>
                © 2026 Atmik Bharat Industries Private Limited. All rights
                reserved.
              </span>
            </div>

            <div className="vs-bottom-trust-group">
              <div className="vs-partner-row-bottom">
                <img
                  className="vs-partner-logo-bottom vs-partner-logo-bottom-meta"
                  src={sitePath("/assets/images/meta.webp")}
                  alt="Meta Business Partner"
                  loading="lazy"
                />
                <img
                  className="vs-partner-logo-bottom vs-partner-logo-bottom-salesforce"
                  src={sitePath("/assets/images/sale.webp")}
                  alt="Salesforce Partner"
                  loading="lazy"
                />
                <img
                  className="vs-partner-logo-bottom vs-partner-logo-bottom-nvidia"
                  src={sitePath("/assets/images/nvidia.webp")}
                  alt="NVIDIA Inception Program"
                  loading="lazy"
                />
              </div>
            </div>
          </section>
        </div>
      </footer>
    </>
  );
}

export default Footer;