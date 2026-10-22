import { useState } from "react";
import { Container, Form, Button, Row, Col, Alert, Spinner } from "react-bootstrap";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase/firebase";

function SellGadget() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    category: "",
    brand: "",
    model: "",
    condition: "",
    expectedPrice: "",
    description: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (images.length === 0) {
        throw new Error("Please upload at least one picture of your gadget.");
      }

      const imageUrls = await Promise.all(
        images.map(async (image) => {
          const imageRef = ref(
            storage,
            `sell-requests/${Date.now()}-${image.name}`
          );

          await uploadBytes(imageRef, image);

          return getDownloadURL(imageRef);
        })
      );

      await addDoc(collection(db, "sellRequests"), {
        ...formData,
        expectedPrice: Number(formData.expectedPrice),
        imageUrls,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      setMessage(
        "Your gadget submission has been received! Our team will review it and contact you."
      );

      setFormData({
        name: "",
        phone: "",
        category: "",
        brand: "",
        model: "",
        condition: "",
        expectedPrice: "",
        description: "",
      });

      setImages([]);
      event.target.reset();
    } catch (err) {
      console.error("Sell submission error:", err);
      setError(err.message || "Unable to submit your gadget. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8} md={10}>
          <h1 className="text-center mb-3">Sell Your Gadget</h1>

          <p className="text-center text-muted mb-4">
            Want to sell your gadget? Tell us about it, and our team will
            review your submission.
          </p>

          {message && <Alert variant="success">{message}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder="Enter your full name"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    maxLength={30}
                    placeholder="Enter your phone number"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Gadget Category</Form.Label>
                  <Form.Select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Phone">Phone</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Accessories">Accessories</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Brand</Form.Label>
                  <Form.Control
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    required
                    maxLength={80}
                    placeholder="e.g. Apple, Samsung, HP"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Device Model</Form.Label>
              <Form.Control
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
                maxLength={120}
                placeholder="e.g. iPhone 15 Pro Max"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Device Condition</Form.Label>
              <Form.Select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
              >
                <option value="">Select condition</option>
                <option value="Brand New">Brand New</option>
                <option value="UK Used">UK Used</option>
                <option value="Fairly Used">Fairly Used</option>
                <option value="Faulty">Faulty / Needs Repair</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Expected Selling Price (₦)</Form.Label>
              <Form.Control
                type="number"
                name="expectedPrice"
                value={formData.expectedPrice}
                onChange={handleChange}
                required
                min="0"
                max="1000000000"
                step="1"
                placeholder="Enter your expected price"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Upload Gadget Pictures</Form.Label>
              <Form.Control
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                required
                onChange={(event) => {
                  const selectedImages = Array.from(event.target.files || []);

                  if (selectedImages.length > 5) {
                    setImages([]);
                    event.target.value = "";
                    setError("Please select no more than 5 images.");
                    return;
                  }

                  if (selectedImages.some((image) => image.size > 5 * 1024 * 1024)) {
                    setImages([]);
                    event.target.value = "";
                    setError("Each image must be 5 MB or smaller.");
                    return;
                  }

                  setError("");
                  setImages(selectedImages);
                }}
              />

              <Form.Text muted>
                Upload 1–5 images. Each image must be 5 MB or smaller.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Additional Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                maxLength={2000}
                placeholder="Describe the gadget, its condition, and any faults."
              />
            </Form.Group>

            <Button
              type="submit"
              variant="dark"
              size="lg"
              className="w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Submitting...
                </>
              ) : (
                "Submit Gadget for Review"
              )}
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default SellGadget;