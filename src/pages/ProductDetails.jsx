import { useParams } from "react-router-dom";
import phones from "../data/phones";
import laptops from "../data/laptops";
import { Row, Col, Button } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import ProductCard from "../components/ProductCard";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { db, storage } from "../firebase/firebase";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { ref, getDownloadURL } from "firebase/storage";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      // const docRef = doc(db, "products", id);
      // const docSnap = await getDoc(docRef);

      // if (docSnap.exists()) {
      //   setProduct({
      //     id: docSnap.id,
      //     ...docSnap.data(),
      //   });
      // }

      const querySnapshot = await getDocs(collection(db, "products"));

      const products = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const foundProduct = products.find(
        (item) => String(item.id) === String(id)
      );

      if (foundProduct) {
        setProduct(foundProduct);
      }

      // const products = querySnapshot.docs.map((doc) => ({
      //   id: doc.id,
      //   ...doc.data(),
      // }));

      setRelatedProducts(
        products
          .filter((item) => item.id !== id)
          .slice(0, 3)
      );
    };
    fetchProduct();
  }, [id]);




  const [selectedStorage, setSelectedStorage] = useState("256gb");

  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "John A.",
      rating: 5,
      comment: "Excellent phone. The condition was exactly as described."
    },
    {
      id: 2,
      name: "Sarah M.",
      rating: 4,
      comment: "Good battery and fast delivery."
    }
  ])

  const { cart, setCart } = useContext(CartContext);


  if (!product) {
    return <h2>loading...</h2>
  }
  // const relatedProducts = phones
  //   .filter((item) => item.id !== product.id)
  //   .slice(0, 3);


  const rating = product.rating ?? 5;
  // const reviews = product.reviews ?? 0;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = Math.max(0, 5 - fullStars - (hasHalfStar ? 1 : 0));

  const addToCart = () => {

    const existingPhone = cart.find(

      (item) =>
        item.id === product.id &&
        item.selectedStorage === selectedStorage);

    if (existingPhone) {
      const updatedCart = cart.map((item) =>
        item.id === product.id &&
          item.selectedStorage === selectedStorage
          ? { ...item, quantity: item.quantity + 1 }
          : item

      );
      setCart(updatedCart);
      toast.success(`${product.name} added to cart!`);
    } else {
      setCart([
        ...cart,
        {
          ...product,
          selectedStorage,
          price: product.prices[selectedStorage],
          quantity: 1
        }
      ]);
      toast.success(`${product.name} added to cart!`);
    }
    //  setCart ((prevCart) => [...prevCart, phone]);
  };

  const handleBuyNow = () => {
    const message = `Hello, I'd like to order:
        
        Product: ${product.name}
        Storage: ${selectedStorage.toUpperCase()}
        Price: #${product.prices[selectedStorage].toLocaleString()}
        Quantity: 1
        
        Thank you.`;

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


  return (
    <div className="container py-5">
      <Row>

        <Col md={6}>

          <img src={product.image}
            alt={product.name}
            className="img-fluid rounded"
            style={{ maxHeight: "600px", width: "100%", objectFit: "cover" }}
          />

        </Col>

        <Col md={6} className="ps-md-5">
          <h2 className="fw-bold mb-3">{product.name}</h2>

          <div className="d-flex align-items-center gap-2 mb-3">
            <div className="text-warning fs-5">
              {[...Array(fullStars)].map((_, index) => (
                <FaStar key={`full-${index}`} />
              ))}
              {hasHalfStar && <FaStarHalfAlt key="half-star" />}

              {[...Array(emptyStars)].map((_, index) => (
                <FaRegStar key={`empty-${index}`} />
              ))}
            </div>
            <span className="fw-bold">{rating}</span>
            <span className="text-muted">
              ({reviews.length}customer reviews)
            </span>
          </div>

          <h4 className="text-primary">
            #{product.prices[selectedStorage].toLocaleString()}
          </h4>
          <hr />
          <div className="mb-3">
            <strong>Storage:</strong>

            <div className="mt-2 d-flex gap-2">
              {Object.keys(product.prices).map((storage) => (
                <Button
                  key={Storage}
                  variant={selectedStorage === storage ? "dark" : "outline-dark"}
                  onClick={() => setSelectedStorage(storage)}>
                  {storage.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>
          <p>
            <strong>Colour:</strong> {product.colour}
          </p>
          <p>
            <strong>Condition:</strong> {product.condition}
          </p>
          <p>
            <strong>Sim:</strong> {product.sim}
          </p>
          <p>
            <strong>Description:</strong> {product.description}
          </p>
          <div className="d-flex gap-3 mt-4">

            <Button variant="dark" onClick={addToCart}>
              <FaShoppingCart /> Add to Cart
            </Button>

            <Button variant="primary"
              onClick={handleBuyNow}>
              Buy Now
            </Button>

            <Button variant="success">
              <FaWhatsapp /> WhatsApp
            </Button>

          </div>
        </Col>
      </Row>

      <hr className="my-5" />

      <h3 className="fw-bold mb-4">You may also like</h3>

      <Row>
        {relatedProducts.map((item) => (
          <Col lg={4} mb={4} sm={6} key={item.id}
            className="mb-4 d-flex justify-content-center">
            <ProductCard product={item}
              category="phones" />
          </Col>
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
  );
}

export default ProductDetails;