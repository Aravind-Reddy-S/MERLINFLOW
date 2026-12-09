"use client";

import { FaFacebook, FaLinkedin, FaYoutube, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import merlinflowLogo from "../../public/images/company.png";

export default function Footer() {
  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Allow default navigation to /#section if not on homepage
      }
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo" style={{ marginBottom: "-1rem", marginLeft: "-1rem" }}>
              <img
                src={merlinflowLogo.src}
                alt="MerlinFlow Logo"
                style={{
                  height: 'auto',
                  width: '100%',
                  maxWidth: '260px',
                  objectFit: 'contain',
                  display: 'block'
                }}
              />
            </div>
            <p style={{ color: "var(--text-muted)", marginBottom: "1.25rem", marginTop: "-1rem", maxWidth: "400px", lineHeight: "1.6" }}>
              The Operating System for modern Educational Institutions and Enterprises. Unify your workflows, automate complex processes, and unlock unprecedented growth with our state-of-the-art, secure SaaS platform.
            </p>
            <div style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "2rem", lineHeight: "1.6", maxWidth: "420px" }}>
              <p style={{ margin: "0 0 0.45rem 0" }}>
                📍 <strong style={{ color: "var(--text-color)", fontWeight: 600 }}>Operating Address:</strong> H. No. 16-11-207/A/1, Saleem Nagar, Old Malakpet Extension, Near Musarambagh Metro Station, Hyderabad, Telangana, 500036, India.
              </p>
              <p style={{ margin: "0 0 0.45rem 0" }}>
                🏢 <strong style={{ color: "var(--text-color)", fontWeight: 600 }}>Registered Office:</strong> Bollepalli, Gudur, Mahabubabad, Telangana, 506134, India.
              </p>
              <p style={{ margin: 0 }}>
                📞 <a href="tel:+918374373753" style={{ color: "var(--text-muted)", textDecoration: "none" }}>+91 83743 73753</a> &nbsp;|&nbsp; <a href="tel:+918247716878" style={{ color: "var(--text-muted)", textDecoration: "none" }}>+91 82477 16878</a>
              </p>
            </div>
          </div>

          {/* Links Columns */}
          <div className="footer-links">
            <h3>Products & Ecosystem</h3>
            <ul>
              <li><Link href="/products/edu">School IMS</Link></li>
              <li><Link href="/products/health">Medical ERP</Link></li>
              <li><Link href="/products/stay">Restaurant ERP</Link></li>
              <li><Link href="/products/ecommerce">E-commerce Platform</Link></li>
              <li><Link href="/products/real-estate">Real Estate CRM</Link></li>
              <li><Link href="/products/enterprise">Enterprise & CRMs</Link></li>
              <li><a href="#integrations" onClick={(e) => handleLinkClick(e, '#integrations')}>Integrations</a></li>
              <li><a href="#pricing" onClick={(e) => handleLinkClick(e, '#pricing')}>Pricing</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Company</h3>
            <ul>
              <li><a href="/#deployments" onClick={(e) => handleLinkClick(e, '#deployments')}>Live Deployments</a></li>
              <li><a href="/#about" onClick={(e) => handleLinkClick(e, '#about')}>About Us</a></li>
              <li><a href="/#testimonials" onClick={(e) => handleLinkClick(e, '#testimonials')}>Success Stories</a></li>
              <li><a href="/#contact" onClick={(e) => handleLinkClick(e, '#contact')}>FAQ</a></li>
              <li><a href="/#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Contact</a></li>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="https://www.facebook.com/share/1BQNJTLbMt/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook size={20} /></a>
              <a href="https://www.instagram.com/merlinflow_technologies__pvt_ltd_?igsh=dXM0dTRvZjlqbzIz" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram size={20} /></a>
              <a href="https://x.com/MERLINFLOWTECH" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><FaXTwitter size={20} /></a>
              <a href="https://www.linkedin.com/company/merlinflow-technologies-pvt-ltd" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
              <a href="https://youtube.com/@merlinflowtechnologiespvtltd?si=sfN8mNV3e37vYgk5" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube size={20} /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MerlinFlow Technologies Pvt Ltd. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          border-top: 1px solid var(--glass-border);
          background: var(--bg-alpha-light);
          padding: 3rem 0 2rem;
          margin-top: 1.5rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 4rem;
          margin-bottom: 4rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .social-links a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--bg-alpha-light);
          color: var(--text-color);
          transition: all 0.2s;
        }

        .social-links a:hover {
          background: var(--bg-alpha-hover);
          color: var(--primary);
          transform: translateY(-2px);
          box-shadow: var(--neon-glow);
        }

        .footer-links h3 {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          color: var(--text-color);
        }

        .footer-links ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: var(--text-muted);
          font-size: 1.1rem;
          transition: color 0.2s;
          cursor: pointer;
        }

        .footer-links a:hover {
          color: var(--primary);
        }

        .footer-bottom {
          padding-top: 2rem;
          border-top: 1px solid var(--glass-border);
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
          .footer-brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 576px) {
          .footer {
            padding: 2rem 0 1rem;
            margin-top: 1rem;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </footer>
  );
}
