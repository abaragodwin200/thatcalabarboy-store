import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaShieldAlt } from "react-icons/fa";
import { FaTruck } from "react-icons/fa";
import { FaAward } from "react-icons/fa";
import { FaExchangeAlt } from "react-icons/fa";


function WhyChooseUs() {
  return (

     <Container className="mt-4">
        <h2 className="text-center mb-4 fw-bold" className="text-center mb-4 fw-bold" style={{
          borderLeft: "7px solid red",
          display: "inline-block",
          padding: "0",
          height: "40px",

        }}>Why Choose Us</h2>

        <Row>
          <Col md={3} className="mb-4">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <FaShieldAlt className="text-primary fs-1 mb-4" />

                <Card.Title className="fw-bold">
                  Genuine Devices
                </Card.Title>
                <Card.Text className="text-muted">
                  100% authentic gadgets with guaranteed quality.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <FaTruck className="text-primary fs-1 mb-4" />
                <Card.Title className="fw-bold">
                  Nationwide Delivery
                </Card.Title>
                <Card.Text>
                  Fast and secured delivery anywhere in Nigeria.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <FaExchangeAlt className="text-primary fs-1 mb-4" />
                <Card.Title className="fw-bold">
                  We Buy, We Sell & Swap!
                </Card.Title>
                <Card.Text>
                  Trade in your old devices with ease.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="text-center shadow category-card border-0 h-100">
              <Card.Body className="py-4">
                <FaAward className="text-primary fs-1 mb-4" />
                <Card.Title className="fw-bold">
                  Trusted Store
                </Card.Title>
                <Card.Text>
                  Reliable service trusted by satisfied customers.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

  );
}

export default WhyChooseUs;