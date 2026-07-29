import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import ProductCard from "./ProductCard";
import phones from "../data/phones";
import { Form, FormControl } from "react-bootstrap";
import { useState } from "react";

function FeaturedProducts() {
  const [search, setSearch] = useState(" ");

  const filteredPhones = phones.filter((phone) => phone.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <Container className="mt-5">
      <h2 className="text-center mb-4 fw-bold" style={{
        borderLeft: "7px solid red",
        display: "inline-block",
        padding: "0",
        height: "40px",

      }}>Featured products</h2>

      <Form className="mb-4">
        <FormControl
          type="search"
          placeholder="search phones..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} />
      </Form>

      <Row className="g-4 mb-5">

        {filteredPhones.slice(0, 3).map((phone) => (
          <Col lg={4} md={6} sm={12} key={phone.id}>
            <ProductCard
              product={phone}
              category="phones"
            />
          </Col>

        ))}

      </Row>

    </Container>



  );

}

export default FeaturedProducts;