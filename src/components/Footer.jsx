import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import logo from "../assets/logo.png";
import { FaWhatsapp } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import visa from "../assets/visa.png";
import mastercard3 from "../assets/mastercard3.png";
import verve2 from "../assets/verve2.png";

function Footer() {
  return (
  
    <footer className="bg-black text-white pt-5">
        <Container>
          <Row className="gy-4">
            <Col lg={4} md={6}>
              <img src={logo} alt="calabar"
                width={80}
                className="mb-3" />
              <h3 className="fw-bold"> <span className="text-danger">THATCALABAR</span><br />BOYSTORE</h3>
              <p className="text-secondary">Your trusted destination for quality phones, laptops, accessories and gaming devices.</p>
              <div className="d-flex gap-3 fs-4">
                <a href="#" className="social-icon"><FaWhatsapp className="text-success" /></a>
                <a href="#" className="social-icon"><FaInstagram className="text-danger" /></a>
                <a href="#" className="social-icon"><FaTiktok className="text-white" /></a>
                <a href="#" className="social-icon"><FaEnvelope className="text-danger" /></a>
              </div>
            </Col>

            <Col lg={2} md={6}>

              <h5 className="fw-bold mb-4">
                QUICK LINKS
              </h5>

              <ul className="list-unstyled">
                <li className="mb-3">HOME</li>
                <li className="mb-3">PHONES</li>
                <li className="mb-3">LAPTOPS</li>
                <li className="mb-3">ACCESSORIES</li>
                <li className="mb-3">GAMING</li>
                <li className="mb-3">ABOUT US</li>
                <li className="mb-3">CONTACT</li>
              </ul>
            </Col>

            <Col lg={3} md={6}>

              <h5 className="fw-bold mb-4">
                CUSTOMER SERVICE
              </h5>

              <ul className="list-unstyled">

                <li className="mb-3">FAQs</li>
                <li className="mb-3">Shipping & Delivery</li>
                <li className="mb-3">Returns & Exchanges</li>
                <li className="mb-3">Warranty</li>
                <li className="mb-3">Privacy Policy</li>
                <li className="mb-3">Terms & Conditions</li>
              </ul>
            </Col>

            <Col lg={3} md={6}>
              <h5 className="fw-bold mb-4">
                CONTACT US
              </h5>

              <p>
                <FaPhoneAlt className="me-2" />
                +234 802 458 9561
              </p>

              <p className="d-flex align-items-start">
                <FaEnvelope className="me-2 mt-1" />
                <span className="text-break">thatcalabarboystore123 <br />@gmail.com</span>
              </p>

              <p>
                <FaMapMarkerAlt className="me-2" />
                <span className="text-break"> no, 14 oremeji street, computer village, ikeja, lagos state, Nigeria.</span>
              </p>

              <p>
                <FaClock className="me-2" />
                Mon - Sat: 9AM - 6PM
              </p>

            </Col>
          </Row>

          <hr className="border-secondary my-5" />

          <Row className="align-items-center pb-5">

            <Col md={4}>
              <p className="mb-0">
                <FaLock className="me-2 text-danger" /> Secure Payments
              </p>
            </Col>

            <Col md={4} className="text-center">
              <p className="mb-0">
                &copy; 2026 THATCALABARBOYSTORE. All Rights Reserved.
              </p>

            </Col>

            <Col md={4} className="d-flex justify-content-md-end gap-3 mt-3 mt-md-0">
              <div style={{
                height: "24px",
                width: "auto"
              }}>
                <img src={visa} alt="visa" height="30" />

                <img src={mastercard3} alt="mastercard" height="30" />

                <img src={verve2} alt="verve" height="30" />
              </div>
            </Col>


          </Row>
        </Container>

      </footer>

  );
}

export default Footer;