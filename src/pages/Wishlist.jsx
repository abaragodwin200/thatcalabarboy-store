import { Container, Row } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContent";
function Wishlist() {
  const { wishlist } = useWishlist();
  return (
    <Container className="py-5">
      <h2 className="mb-4 text-center">My Wishlist ❤️</h2>
      {wishlist.length === 0 ? (
        <h5 className="text-center">
          Your wishlist is empty.
        </h5>
      ) : (
        <Row>
          {wishlist.map((phone) => (
            <ProductCard
              key={phone.id}
              product={phone}
              category={phone.category || "phones"}
            />
          ))}
        </Row>
      )}
    </Container>
  );
}
export default Wishlist;