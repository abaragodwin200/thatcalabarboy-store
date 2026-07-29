import React, { useState } from "react";
import { useParams } from "react-router-dom";
import gaming from "../data/gaming";
import { useCart } from "../context/CartContext";
import { Row, Col, Button } from "react-bootstrap";
import { toast } from "react-toastify";

import ProductCard from "../components/ProductCard";
import { FaShoppingCart, FaWhatsapp } from "react-icons/fa";


const GamingDetails = () => {

  const { id } = useParams();

  const game = gaming.find((item) => item.id === Number(id));

  const relatedProducts = gaming
    .filter((item) => item.id !== game.id)
    .slice(0, 3);



  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "John A.",
      rating: 5,
      comment: "Excellent . The condition was exactly as described."
    },
    {
      id: 2,
      name: "Sarah M.",
      rating: 4,
      comment: "great service and fast delivery."
    }
  ])

  const { cart, setCart } = useCart();

  const addToCart = () => {
    const existingGame = cart.find(
      (item) =>
        item.id === game.id
    );

    if (existingGame) {
      const updatedCart = cart.map((item) =>
        item.id === game.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([
        ...cart,
        {
          ...game,
          quantity: 1,
        },
      ]);
    }

    toast.success("Gaming item added to cart");
  };

  const handleBuyNow = () => {
    const message = `Hello, I'd like to order:

     Gaming: ${game.name}
     Price: #${game.price.toLocaleString()}
      Quantity: 1`;

    const whatsappUrl = `https://wa.me/2349160674756?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  const addReview = () => {
    if (!reviewName.trim() || !reviewComment.trim()) {
      toast.error("Please enter your name and review,");
      return;
    }

    const newReview = {
      id: reviews.length + 1,
      name: reviewName,
      rating: reviewRating,
      comment: reviewComment,
    };

    setReviews([newReview, ...reviews]);

    setReviewName("");
    setReviewComment("");
    setReviewRating(5);

    toast.success("Review submitted successfully!");
  };

  if (!game) {
    return <h2 className="text-center mt-5">Gaming item not found</h2>;
  }
  return (
    <div className="container py-5">
      <Row>
        <Col md={6}>
          <img src={game.image}
            alt={game.name}
            className="img-fluid rounded"
            style={{
              maxHeight: "600px",
              width: "100%",
              objectFit: "cover",
            }} />
        </Col>

        <Col md={6}>
          <h2>{game.name}</h2>
          <h4 className="text-primary mb-3">
            #{game.price.toLocaleString()}
          </h4>
          <p><strong>Brand:</strong> {game.brand}</p>
          <p><strong>Colour:</strong> {game.colour}</p>
          <p><strong>Condition:</strong> {game.condition}</p>
          <p>{game.description}</p>
          <hr />

          <Button variant="dark"
            className="mt-3 me-2"
            onClick={addToCart}>
            <FaShoppingCart className="me-2" />
            Add to Cart
          </Button>

          <Button variant="primary"
            className="mt-3"
            onClick={handleBuyNow}>
            Buy Now
          </Button>

          <Button variant="success"
            className="mt-3 ms-2"
            onClick={handleBuyNow}>
            <FaWhatsapp /> Whatsapp
          </Button>
        </Col>
      </Row>
      <hr className="my-5" />

      <h3 className="text-center mb-4">Related Products</h3>

      <Row>
        {relatedProducts.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            category="Gaming" />
        ))}
      </Row>

      <hr className="my-5" />

      <h3 className="mb-4">Customer Reviews</h3>

      <div className="mb-4">
        <input type="text"
          className="form-control mb-3"
          placeholder="Your Name"
          value={reviewName}
          onChange={(e) => setReviewName(e.target.value)} />

        <select
          className="form-select mb-3"
          value={reviewRating}
          onChange={(e) => setReviewRating(Number(e.target.value))}>
          <option value={5}>⭐⭐⭐⭐⭐(5)</option>
          <option value={4}>⭐⭐⭐⭐(4)</option>
          <option value={3}>⭐⭐⭐(3)</option>
          <option value={2}>⭐⭐(2)</option>
          <option value={1}>⭐(1)</option>
        </select>

        <textarea
          className="form-control mb-3"
          rows="4"
          placeholder="Write your review..."
          value={reviewComment}
          onChange={(e) => setReviewComment(e.target.value)} />

        <Button onClick={addReview}>
          Submit Review
        </Button>

        {reviews.map((review) => (
          <div key={review.id}
            className="border rounded p-3 mt-4">

            <h5 className="mb-1">{review.name}</h5>

            <p className="text-warning mb-1">
              {"⭐".repeat(review.rating)}
            </p>

            <p className="mb-0">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
};

export default GamingDetails;