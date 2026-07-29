import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContent";
import { useState } from "react";;


function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();


  return (
    <nav className="navbar  bg-black navbar-expand-lg mb-0 py-0 " >
      <div className="container-fluid d-flex justify-content-between">
        <div className="d-flex justify-content-between">
          <a className="navbar-brand fst-italic text-success me-4" href="#" ><img src={logo} alt="logo" height={55} /></a>
          <h1 className="navbar-brand fst-italic  mt-2" fw-bold style={{ color: "#A61E1E" }}>THATCALABARBOYSTORE! <br />buy peace of mind</h1>
        </div>
        <div className="d-flex align-items-center">
          <Link to="/" className="text-white me-3">Home</Link>

          <Link to="/cart" className="text-white me-4 text-nowrap">Cart ({cart.length}) </Link>

          <Link to="/wishlist" className="text-white me-4 text-nowrap">Wishlist ❤️ ({wishlist.length}) </Link>
          <div className="dropdown d-inline me-3">
            <Link to="/phones"
              className="text-white me-3">Phones </Link>

            <ul className="dropdown-menu">
              <li>
                <Link className="dropdown-item" to="/phones?brand=Apple">
                Apple
                </Link>
              </li>
              
              <li>
                <Link className="dropdown-item" to="/phones?brand=Samsung">
                Samsung
                </Link>
              </li>

              <li>
                <Link className="dropdown-item" to="/phones?brand=Google Pixel">
               Google Pixel
                </Link>
              </li>
             
            </ul>
          </div>
          <div className="dropdown d-inline me-3">
            <Link to="/laptops"
              className="text-white me-3">Laptops </Link>

            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">macbook</a></li>
              <li><a className="dropdown-item" href="#">dell</a></li>
              <li><a className="dropdown-item" href="#">hp</a></li>
            </ul>
          </div>
          <div className="dropdown d-inline me-3">
            <Link to="/accessories"
              className="text-white me-3">Accessories </Link>

            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">screenguard</a></li>
              <li><a className="dropdown-item" href="#">pouch</a></li>
              <li><a className="dropdown-item" href="#">charger</a></li>
              <li><a className="dropdown-item" href="#">laptop bag</a></li>
              <li><a className="dropdown-item" href="#">airpod/earpiece</a></li>
            </ul>
          </div>
          <div className="dropdown d-inline me-3">
            <Link to="/gaming"
              className="text-white me-3 ">Gaming </Link>

            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">playstation</a></li>
              <li><a className="dropdown-item" href="#">xbox</a></li>
              <li><a className="dropdown-item" href="#">nintendo switch/lite</a></li>
            </ul>
          </div>
          <Link to="/contact" className="text-white">Contact</Link>

          {/* <form className="d-flex ms-3" onSubmit={(e) => {
            e.preventDefault();

            if (search.trim()) {
              navigate(`/phones?search=${search}`);

            }
          }}>
            <input type="text" className="form-control me-2"
              placeholder="search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)} />

            <button className="btn btn-success" type="submit">
              Search
            </button>
          </form> */}
        </div>
      </div>
    </nav>
  );
}
// import { FormGroup } from "react-bootstrap";

export default Navbar;