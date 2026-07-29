import { Container, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <Container className="py-5">
      <Card className="p-5 shadow-sm text-center">
        <h1 className="text-success">Order Placed Successfully!</h1>

        <p className="mt-3">
          Thank you for shopping with ThatCalabarBoy Store.
        </p>

        <Link to="/">
        <Button variant="dark" className="mt-3">
          Continue Shopping
        </Button>
        </Link>
      </Card>
    </Container>
  )
}

export default OrderSuccess;