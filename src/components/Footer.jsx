import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <style jsx>{`
        .footer-container {
          width: 100vw;
          min-width: 1440px;
          height: 640px;
          position: absolute;
          top: 3344px;
          left: 0px;
          opacity: 1;
          background: #e1e1e1ad;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
        }

        .main-content {
          flex: 1;
          padding: 40px 60px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
        }

        .footer-column {
          min-width: 180px;
          max-width: 280px;
        }

        .contact-column {
          min-width: 220px;
          max-width: 350px;
        }

        .column-title {
          color: #dc2626;
          font-weight: bold;
          font-size: 18px;
          margin-bottom: 16px;
        }

        .column-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .column-item {
          color: #374151;
          font-size: 14px;
          line-height: 1.5;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .column-item:hover {
          color: #dc2626;
        }

        .social-section {
          padding: 0 60px 20px 60px;
          border-bottom: 1px solid #9ca3af;
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
        }

        .social-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #374151;
        }

        .social-links {
          display: flex;
          gap: 16px;
          font-size: 20px;
        }

        .social-link {
          color: #dc2626;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .social-link:hover {
          transform: scale(1.2);
        }

        .copyright-section {
          background: #ca8787;
          color: white;
          text-align: center;
          padding: 16px 0;
          font-size: 14px;
          width: 100%;
        }

        .footer-columns-grid {
          display: none;
        }

        @media (min-width: 1025px) {
          .footer-container {
            width: 100vw;
            min-width: 1440px;
            height: 640px;
            position: absolute;
            top: 3344px;
            left: 0px;
          }

          .main-content {
            flex-direction: row;
            justify-content: space-between;
            padding: 40px 60px;
          }

          .footer-column {
            min-width: 180px;
            max-width: 280px;
            display: block;
          }

          .contact-column {
            min-width: 220px;
            max-width: 350px;
            display: block;
          }

          .footer-columns-grid {
            display: none;
          }
        }

        @media (max-width: 1024px) and (min-width: 769px) {
          .footer-container {
            position: relative;
            top: auto;
            left: auto;
            width: 100vw;
            min-width: auto;
            height: auto;
            margin: 2rem 0 0 0;
          }

          .main-content {
            flex-direction: column;
            padding: 2rem 1.5rem;
            gap: 2rem;
          }

          .footer-column,
          .contact-column {
            display: none;
          }

          .footer-columns-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
            width: 100%;
          }

          .footer-columns-grid .contact-column {
            display: block;
            grid-column: 1 / -1;
            max-width: 100%;
          }

          .footer-columns-grid .footer-column {
            display: block;
            min-width: auto;
            max-width: 100%;
          }

          .social-section {
            padding: 0 1.5rem 1.5rem 1.5rem;
          }

          .column-title {
            font-size: 16px;
            margin-bottom: 12px;
          }

          .social-title {
            font-size: 16px;
            margin-bottom: 10px;
          }
        }

        @media (max-width: 768px) {
          .footer-container {
            position: relative;
            top: auto;
            left: auto;
            width: 100vw;
            min-width: auto;
            height: auto;
            margin: 1rem 0 0 0;
            background: #e1e1e1;
          }

          .main-content {
            flex-direction: column;
            padding: 1.5rem 1rem;
            gap: 1.5rem;
          }

          .footer-column,
          .contact-column {
            display: none;
          }

          .footer-columns-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            width: 100%;
          }

          .footer-columns-grid .footer-column,
          .footer-columns-grid .contact-column {
            display: block;
            min-width: auto;
            max-width: 100%;
          }

          .column-title {
            font-size: 16px;
            margin-bottom: 12px;
            color: #dc2626;
          }

          .column-content {
            gap: 10px;
          }

          .column-item {
            font-size: 14px;
            padding: 2px 0;
          }

          .social-section {
            padding: 0 1rem 1rem 1rem;
            border-bottom: none;
          }

          .social-title {
            font-size: 16px;
            margin-bottom: 12px;
          }

          .social-links {
            gap: 20px;
            font-size: 24px;
          }

          .copyright-section {
            font-size: 13px;
            padding: 12px 0;
          }
        }

        @media (max-width: 480px) {
          .main-content {
            padding: 1rem 0.75rem;
            gap: 1.25rem;
          }

          .social-section {
            padding: 0 0.75rem 0.75rem 0.75rem;
          }

          .column-title {
            font-size: 15px;
          }

          .column-item {
            font-size: 13px;
          }

          .social-title {
            font-size: 15px;
          }

          .social-links {
            gap: 16px;
            font-size: 22px;
          }

          .copyright-section {
            font-size: 12px;
            padding: 10px 0;
          }
        }

        @media (max-width: 375px) {
          .main-content {
            padding: 0.75rem 0.5rem;
            gap: 1rem;
          }

          .social-section {
            padding: 0 0.5rem 0.5rem 0.5rem;
          }

          .column-title {
            font-size: 14px;
            margin-bottom: 10px;
          }

          .column-item {
            font-size: 12px;
          }

          .social-title {
            font-size: 14px;
            margin-bottom: 10px;
          }

          .social-links {
            gap: 14px;
            font-size: 20px;
          }
        }
      `}</style>

      <div className="footer-container">
        <div className="main-content">
          <div className="footer-column">
            <h1 className="column-title">Quick Links</h1>
            <div className="column-content">
              <p className="column-item">Customer Reviews</p>
              <p className="column-item">Our Blogs</p>
              <p className="column-item">Store Locator</p>
              <p className="column-item">Jewellery Care</p>
              <p className="column-item">Join Us</p>
            </div>
          </div>

          <div className="footer-column">
            <h1 className="column-title">Details</h1>
            <div className="column-content">
              <p className="column-item">Shipping & Returns</p>
              <p className="column-item">Privacy Policy</p>
              <p className="column-item">International Shipping</p>
              <p className="column-item">FAQ's and Support</p>
              <p className="column-item">Terms of Service</p>
            </div>
          </div>

          <div className="footer-column">
            <h1 className="column-title">Details</h1>
            <div className="column-content">
              <p className="column-item">Shipping & Returns</p>
              <p className="column-item">Privacy Policy</p>
              <p className="column-item">International Shipping</p>
              <p className="column-item">FAQ's and Support</p>
              <p className="column-item">Terms of Service</p>
            </div>
          </div>

          <div className="contact-column">
            <h1 className="column-title">Contact Us</h1>
            <div className="column-content">
              <p className="column-item">
                Elegant Jewels
                <br />
                SF-11, Ansal Fortune Arcade, K Block, K-27,
                <br />
                Sector 18, Noida, Uttar Pradesh 201301
              </p>
              <p className="column-item">
                For any suggestions, queries or complaints please contact us:
              </p>
              <p className="column-item">Elegantjewel Private Limited</p>
              <p className="column-item">contact@elegantjewels.com</p>
              <p className="column-item">+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="footer-columns-grid">
            <div className="footer-column">
              <h1 className="column-title">Quick Links</h1>
              <div className="column-content">
                <p className="column-item">Customer Reviews</p>
                <p className="column-item">Our Blogs</p>
                <p className="column-item">Store Locator</p>
                <p className="column-item">Jewellery Care</p>
                <p className="column-item">Join Us</p>
              </div>
            </div>

            <div className="footer-column">
              <h1 className="column-title">Details</h1>
              <div className="column-content">
                <p className="column-item">Shipping & Returns</p>
                <p className="column-item">Privacy Policy</p>
                <p className="column-item">International Shipping</p>
                <p className="column-item">FAQ's and Support</p>
                <p className="column-item">Terms of Service</p>
              </div>
            </div>

            <div className="contact-column">
              <h1 className="column-title">Contact Us</h1>
              <div className="column-content">
                <p className="column-item">
                  Elegant Jewels
                  <br />
                  SF-11, Ansal Fortune Arcade, K Block, K-27,
                  <br />
                  Sector 18, Noida, Uttar Pradesh 201301
                </p>
                <p className="column-item">
                  For any suggestions, queries or complaints please contact us:
                </p>
                <p className="column-item">Elegantjewel Private Limited</p>
                <p className="column-item">contact@elegantjewels.com</p>
                <p className="column-item">+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>

        <div className="social-section">
          <h1 className="social-title">Our Social Links:</h1>
          <div className="social-links">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaFacebook />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="copyright-section">
          <p>© 2024 Elegant Jewels. All Rights Reserved.</p>
        </div>
      </div>
    </>
  );
};

export default Footer;
