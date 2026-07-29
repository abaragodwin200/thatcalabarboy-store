import { Container, Row, Col, Card, Button } from "react-bootstrap";
import logo from "../assets/logo.png";
import hero from "../assets/hero2.jpg";
import iphone from "../assets/iphone.jpg";
import samsung from "../assets/samsung.jpg";
import googlepixel from "../assets/pixel.jpg";
import { FaShoppingBag } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";
import { FaExchangeAlt } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { FaMobileAlt } from "react-icons/fa";
import { FaLaptop } from "react-icons/fa";
import { FaHeadset } from "react-icons/fa";
import { FaGamepad } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { FaTruck } from "react-icons/fa";
import { FaAward } from "react-icons/fa";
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
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";
import WhyChooseUs from "../components/WhyChooseUs";
import SearchBar from "../components/SearchBar"

function Home() {
  return (
    <div style={{color: "red"}}>
      <Navbar />

        <SearchBar />
        <Hero />

      <div className="container">
      <FeaturedProducts />

      <Categories />

      <WhyChooseUs />
      </div>
       <Footer /> 

    </div>
  );
}

export default Home;