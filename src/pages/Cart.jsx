import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Card, Button, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import phones from "../data/phones";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const handleWhatsAppCheckout = () => {
    const message = `
    🛒 NEW ORDER!

     📱 Product:
     ${cart.map
        ((item) => `
        * ${item.name}
        ${item.ram ? `🧠 RAM: ${item.ram}` : ""}

        ${item.selectedStorage ? `🖨️ Storage: ${item.selectedStorage}` : ""}

      🔢 Quantity:
      ${item.quantity}

      💴 Price:
      ${item.price.toLocaleString()}`
        )
        .join("\n\n")}

     -----------------------

      💴TOTAL: 
      #${total.toLocaleString()}

      Thank you.
    `;

    const WhatsappLink = `https://wa.me/2349160674756?text=${encodeURIComponent(
      message
    )}`;

    window.open(WhatsappLink, "_blank");
  };



  return (
    <Container className="py-5">
      {cart.length === 0 && (
        <div className="text-center py-5">
          <h3>Your cart is empty
            <FaShoppingCart />
          </h3>
          <p>Add some products to start Shopping.</p>

          <Link to="/items">
            <Button variant="dark">
              Continue Shopping
            </Button>

          </Link>

        </div>
      )}

      {cart.length > 0 && (

        <Row>
          <Col md={8}>
            <h1>Shopping Cart</h1>

            <p>Total Items: {cart.length}</p>


            {cart.map((item) => (
              <Card key={item.id} className="mb-3 p-3">

                <div className="d-flex align-items-center">

                  <img src={item.image}
                    alt={item.name}
                    width="150"
                    className="rounded"
                    style={{ objectFit: "cover" }} />

                  <div className="ms-4">

                    <h4>{item.name}</h4>


                    {item.ram && (
                      <p><strong>RAM:</strong> item.ram</p>
                    )}

                    {item.selectedStorage && (
                      <p><strong>Storage: </strong>{item.selectedStorage}</p>
                    )}

                    <div className="d-flex align-items-center gap-2">
                      <strong>Quantity:</strong>

                      <Button variant="secondary" size="sm" onClick={() => decreaseQuantity(item.id)}>
                        -
                      </Button>

                      <span>{item.quantity}</span>

                      <Button variant="success" size="sm" onClick={() => increaseQuantity(item.id)}>
                        +
                      </Button>



                    </div>

                    <p>Price: #{item.price.toLocaleString()}</p>

                    <p>
                      <strong>Subtotal:</strong>{" "}
                      #{(item.price * item.quantity).toLocaleString()}
                    </p>

                    <Button variant="danger"
                      onClick={() => removeFromCart(item.id)}>
                      <FaTrash /> Remove
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </Col>
          <Col md={4}>
            <Card className="p-4 shadow-sm">
              <h3>Cart Summary</h3>
              <hr />

              <p className="d-flex justify-content-between">
                <span>Items</span>
                <strong> {cart.length}</strong>
              </p>

              <p className="d-flex justify-content-between">
                <span>Subtotal</span>
                <strong>#{total.toLocaleString()}</strong>
              </p>

              <p className="d-flex justify-content-between">
                <span>Delivery</span>
                <strong className="text-success">FREE</strong>
              </p>
              <hr />

              <h4 className="d-flex justify-content-between">
                <span>Total</span>
                <span className="text-success">
                  #{total.toLocaleString()}
                </span>
              </h4>

              <h4 className="text-success">
                #{total.toLocaleString()}
              </h4>

              <Button variant="dark" className="w-100 mt-3" onClick={() => navigate("/checkout")}>
                Proceed to Checkout
              </Button>
            </Card>

          </Col>
        </Row>
      )}
    </Container>
  );
}

export default Cart;