import { Link } from "react-router-dom";
import hero from "../assets/hero2.jpg";
import { FaShoppingBag } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";
import { FaExchangeAlt } from "react-icons/fa";

function Hero() {
  return (

    <section style={{ position: "relative" }}>
            <div className="container-fluid pt-5 mt-3" style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${hero})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              minHeight: "450px",
              filter: "blur(5px)",
              position: "absolute",
              inset: "0"
            }}>
            </div>
            <div className="text-white display-4 d-flex flex-column justify-content-center align-items-center text-center" style={{
              position: "relative",
              zIndex: 2,
              minHeight: "450px"
            }}>
              <div className="row align-items-center">
                <div className="col-md-12 text-center">
                  <h1 className="display-4 fw-bold text-white">
                    Buy Quality Gadgets <br /> at <span className="text-danger">the Best Price</span>
                  </h1>
                  <p className="lead mt-3 text-white">
                    Shop iphones, Samsung, Google Pixel, Gaming Consoles and Accessories from a trusted Gadget store.
                  </p>
                  <div className="mt-4 d-flex gap-5 justify-content-center">
                    <a href="#" className="btn btn-primary btn-lg me-2 px-4 rounded-pill "> <FaShoppingBag className="shop-btn" /> Shop Now</a>
    
                    <a href="#" className="btn btn-secondary btn-lg me-2 px-4  rounded-pill"> <FaMoneyBillWave /> Sell Your Gadgets</a>
    
                    <a href="#" className="btn btn-success btn-lg px-4 rounded-pill"> <FaExchangeAlt /> Swap Your Gadget</a>
                  </div>
                </div>
              </div>
    
            </div>
    
          </section>

  );
}

export default Hero;