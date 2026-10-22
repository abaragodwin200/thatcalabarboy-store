import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Row, Col, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import ProductCard from "../components/ProductCard";
import { FaShoppingCart, FaWhatsapp } from "react-icons/fa";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";



const AccessoriesDetails = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchAccessory = async () => {
      const docRef = doc(db, "accessories", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProduct({
          id: docSnap.id,
          ...docSnap.data(),
        });
      }
      const querySnapshot = await getDocs(collection(db, "accessories"));

      const allAccessories = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRelatedProducts(
        allAccessories
          .filter((item) => item.id !== id)
          .slice(0, 3)
      );
    };
    fetchAccessory();
  }, [id]);

  const [selectedVariant, setSelectedVariant] = useState(null);

  // useEffect(() => {
  //   if (product) {
  //     setSelectedVariant(product.variants[0]);
  //   }
  // }, [product]);

  // const accessory = accessories.find((item) => item.id === Number(id));

  // const relatedProducts = accessories
  //   .filter((item) => item.id !== accessory.id)
  //   .slice(0, 3);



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
    const existingAccessory = cart.find(
      (item) =>
        item.id === product.id
    );

    if (existingAccessory) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }

    toast.success("Accessory added to cart");
  };

  const handleBuyNow = () => {
    const message = `Hello, I'd like to order:

     Accessories: ${product.name}
     Price: #${product.price.toLocaleString()}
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

  if (!product) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }
  return (
    <div className="container py-5">
      <Row>
        <Col md={6}>
          <img src={product.image}
            alt={product.name}
            className="img-fluid rounded"
            style={{
              maxHeight: "600px",
              width: "100%",
              objectFit: "cover",
            }} />
        </Col>

        <Col md={6}>
          <h2>{product.name}</h2>
          <h4 className="text-primary mb-3">
            #{product.price?.toLocaleString()}
          </h4>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Colour:</strong> {product.colour}</p>
          <p><strong>Condition:</strong> {product.condition}</p>
          <p>{product.description}</p>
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
            category="Accessories" />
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

export default AccessoriesDetails