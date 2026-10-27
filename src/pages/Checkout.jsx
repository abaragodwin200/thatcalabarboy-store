import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useContext, useState, } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { db } from "../firebase/firebase";
import { collection, addDoc } from "firebase/firestore";
import { serverTimestamp } from "firebase/firestore";


function Checkout() {
  const { cart, clearCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handlePlaceOrder = async () => {
    if (!fullName || !phone || !address) {
      alert("Please fill in all delivery information.");
      return;
    }

    await addDoc(collection(db, "orders"), {
      fullName,
      phone,
      address,
      cart,
      total,
      createdAt: serverTimestamp(),
      status: "pending",
    });

    clearCart();
    navigate("/order-success");
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <Container className="py-5">
      <Row>
        <Col md={8}>
          <Card className="p-4 shadow-sm">
            <h3>Delivery Information</h3>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>

                <Form.Control type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  Delivery Address
                </Form.Label>
                <Form.Control
                  as="textarea" rows={3}
                  placeholder="Enter your delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)} />
              </Form.Group>

              <Button variant="dark" className="w-100"
                onClick={handlePlaceOrder}>
                Place Order
              </Button>
            </Form>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="p-4 shadow-sm">
            <h3>Order Summary</h3>
            <hr />
            <p className="d-flex justify-content-between">
              <span>Items</span>
              <strong>{cart.length}</strong>
            </p>

            <p className="d-flex justify-content-between">
              <span>Subtotal</span>
              <strong>#{total.toLocaleString()}</strong>
            </p>

            <p className="d-flex justify-content-between">
              <span>Delivery</span>
              <strong className="text-success">FREE</strong>

              <hr />

              <h4 className="d-flex justify-content-between">
                <span>Total</span>
                <span className="text-success">
                  #{total.toLocaleString()}
                </span>
              </h4>
            </p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Checkout;