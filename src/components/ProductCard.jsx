import { Card, Button, Col } from "react-bootstrap";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContent";

function ProductCard({ product, category }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();


  const liked = isInWishlist(product.id);

  return (

    // <Col md={4} className="mb-4">
    <Card className="product-card shadow border-0 h-100" style={{ maxWidth: "20.8rem" }}>
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          zIndex: 10,
          background: "white",
          borderRadius: "50%",
          padding: "8px",
          cursor: "pointer",
          boxShadow: "0 2px 6px rgba (0,0,0,0.2)",
        }}
        onClick={(e) => {
          e.preventDefault();

          if (liked) {
            removeFromWishlist(product.id);
          } else {
            addToWishlist(product);
          }
        }}
      >
        <FaHeart
          size={22}
          color={liked ? "red" : "gray"}
        />
      </div>

      <Card.Img
        variant="top"
        src={product.image}
        style={{
          width: "100%",
          height: "230px",
          objectFit: "contain",
        }} />


      <Card.Body>
        <Card.Title>
          {product.name}
        </Card.Title>
        {/* <Card.Text>
            {phone.description}
          </Card.Text>
          <h5 className="text-primary fw-bold mb-3">
            {phone.price}
          </h5> */}
        <Link to={`/${category}/${product.id}`}>
          <Button variant="dark">
            <FaShoppingCart className="me-2" />
            view details
          </Button>
        </Link>
      </Card.Body>
    </Card>
    // </Col>

  );
}

export default ProductCard; 