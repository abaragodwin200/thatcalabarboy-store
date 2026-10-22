import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaMobileAlt } from "react-icons/fa";
import { FaLaptop } from "react-icons/fa";
import { FaHeadset } from "react-icons/fa";
import { FaGamepad } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

function Categories() {
  return (

    <Container id="shop-by-category">
      <h2 className="text-center mb-4 fw-bold" className="text-center mb-4 fw-bold" style={{
        borderLeft: "7px solid red",
        display: "inline-block",
        padding: "0",
        height: "40px",

      }}>Shop by Category</h2>

      <Row>
        <Col md={3} className="mb-4">
          <Link to="/phones"
            className="text-decoration-none">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <Card.Title className="fw-bold fs-4">
                  <FaMobileAlt className="text-primary" /> phones
                </Card.Title>
                <Card.Text className="text-muted">
                  Latest smartphones with best prices.
                </Card.Text>
                <FaArrowRight className="text-primary fs-5 mt-2" />
              </Card.Body>
            </Card>
          </Link>
        </Col>
        <Col md={3} className="mb-4">
          <Link to="/laptops"
            className="text-decoration-none">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <Card.Title>
                  <FaLaptop className="text-primary" /> Laptops
                </Card.Title>
                <Card.Text className="text-muted">
                  Powerful laptops for work and play.
                </Card.Text>
                <FaArrowRight className="text-primary fs-5 mt-2" />
              </Card.Body>
            </Card>
          </Link>
        </Col>
        <Col md={3} className="mb-4">
          <Link to="/accessories"
            className="text-decoration-none">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <Card.Title>
                  <FaHeadset className="text-primary" /> Accessories
                </Card.Title>
                <Card.Text>
                  Quality accessories for your devices.
                </Card.Text>
                <FaArrowRight className="text-primary fs-5 mt-2" />
              </Card.Body>
            </Card>
          </Link>
        </Col>
        <Col md={3} className="mb-4">
          <Link to="/gaming"
            className="text-decoration-none">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <Card.Title>
                  <FaGamepad className="text-primary" /> Gaming
                </Card.Title>
                <Card.Text>
                  Everything for gamers.
                </Card.Text>
                <FaArrowRight className="text-primary fs-5 mt-2" />
              </Card.Body>
            </Card>
          </Link>
        </Col>
      </Row>
    </Container>

  );
}

export default Categories;