import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  Col,
  Container,
  Form,
  Row,
  Spinner,
} from "react-bootstrap";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase/firebase";

function SwapGadget() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    offeredCategory: "Phones",
    offeredBrand: "",
    offeredModel: "",
    offeredCondition: "Used",
    offeredDescription: "",
    wantedCategory: "Phones",
    wantedBrand: "",
    wantedModel: "",
    additionalPayment: "No",
    additionalPaymentAmount: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImages = (event) => {
    const selectedImages = Array.from(event.target.files || []);

    if (selectedImages.length > 5) {
      setError("You can upload a maximum of 5 images.");
      event.target.value = "";
      return;
    }

    const hasInvalidImage = selectedImages.some(
      (image) =>
        !image.type.startsWith("image/") ||
        image.size > 5 * 1024 * 1024
    );

    if (hasInvalidImage) {
      setError("Each file must be an image smaller than 5MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setImages(selectedImages);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (images.length === 0) {
      setError("Please upload at least one picture of your gadget.");
      return;
    }

    if (
      formData.additionalPayment === "Yes" &&
      (!formData.additionalPaymentAmount ||
        Number(formData.additionalPaymentAmount) < 0)
    ) {
      setError("Please enter a valid additional payment amount.");
      return;
    }

    setLoading(true);

    try {
      const imageUrls = [];

      for (const image of images) {
        const imagePath = `swap-requests/${Date.now()}-${image.name}`;
        const imageRef = ref(storage, imagePath);

        await uploadBytes(imageRef, image);
        const imageUrl = await getDownloadURL(imageRef);

        imageUrls.push(imageUrl);
      }

      await addDoc(collection(db, "swapRequests"), {
        ...formData,
        additionalPaymentAmount:
          formData.additionalPayment === "Yes"
            ? Number(formData.additionalPaymentAmount)
            : 0,
        imageUrls,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      setSuccess(
        "Your swap request has been submitted successfully! Our team will review it and contact you."
      );

      setFormData({
        name: "",
        phone: "",
        email: "",
        offeredCategory: "Phones",
        offeredBrand: "",
        offeredModel: "",
        offeredCondition: "Used",
        offeredDescription: "",
        wantedCategory: "Phones",
        wantedBrand: "",
        wantedModel: "",
        additionalPayment: "No",
        additionalPaymentAmount: "",
      });

      setImages([]);
      event.target.reset();
    } catch (submissionError) {
      console.error("Swap submission error:", submissionError);
      setError(
        "We couldn't submit your swap request. Please try again. If the problem continues, contact us."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={9} xl={8}>
          <div className="text-center mb-4">
            <h1 className="fw-bold">Swap Your Gadget</h1>
            <p className="text-muted">
              Exchange your current gadget for another one. Tell us what you
              have and what you want, and our team will review your request.
            </p>
          </div>

          <Card className="shadow-sm border-0">
            <Card.Body className="p-4 p-md-5">
              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              <Form onSubmit={handleSubmit}>
                <h4 className="mb-3">1. Your Contact Details</h4>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name *</Form.Label>
                      <Form.Control
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number *</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        autoComplete="tel"
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group className="mb-4">
                      <Form.Label>Email Address (Optional)</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <hr />

                <h4 className="mb-3">2. The Gadget You're Offering</h4>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Gadget Category *</Form.Label>
                      <Form.Select
                        name="offeredCategory"
                        value={formData.offeredCategory}
                        onChange={handleChange}
                        required
                      >
                        <option>Phones</option>
                        <option>Laptops</option>
                        <option>Accessories</option>
                        <option>Gaming</option>
                        <option>Other</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Brand *</Form.Label>
                      <Form.Control
                        name="offeredBrand"
                        value={formData.offeredBrand}
                        onChange={handleChange}
                        placeholder="e.g. Apple, Samsung, HP"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Model *</Form.Label>
                      <Form.Control
                        name="offeredModel"
                        value={formData.offeredModel}
                        onChange={handleChange}
                        placeholder="e.g. iPhone 15 Pro"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Condition *</Form.Label>
                      <Form.Select
                        name="offeredCondition"
                        value={formData.offeredCondition}
                        onChange={handleChange}
                        required
                      >
                        <option value="Brand New">Brand New</option>
                        <option value="UK Used">UK Used</option>
                        <option value="Used">Used</option>
                        <option value="Faulty">Faulty</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group className="mb-3">
                      <Form.Label>Describe Your Gadget</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="offeredDescription"
                        value={formData.offeredDescription}
                        onChange={handleChange}
                        placeholder="Mention storage, colour, faults, accessories, or other important details."
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group className="mb-4">
                      <Form.Label>Upload Gadget Pictures *</Form.Label>
                      <Form.Control
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImages}
                        required
                      />
                      <Form.Text className="text-muted">
                        Upload 1–5 images. Each image must be under 5MB.
                      </Form.Text>
                      {images.length > 0 && (
                        <div className="mt-2">
                          {images.length} image(s) selected.
                        </div>
                      )}
                    </Form.Group>
                  </Col>
                </Row>

                <hr />

                <h4 className="mb-3">3. The Gadget You Want</h4>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Desired Category *</Form.Label>
                      <Form.Select
                        name="wantedCategory"
                        value={formData.wantedCategory}
                        onChange={handleChange}
                        required
                      >
                        <option>Phones</option>
                        <option>Laptops</option>
                        <option>Accessories</option>
                        <option>Gaming</option>
                        <option>Other</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Desired Brand *</Form.Label>
                      <Form.Control
                        name="wantedBrand"
                        value={formData.wantedBrand}
                        onChange={handleChange}
                        placeholder="e.g. Apple, Samsung, HP"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group className="mb-4">
                      <Form.Label>Desired Model *</Form.Label>
                      <Form.Control
                        name="wantedModel"
                        value={formData.wantedModel}
                        onChange={handleChange}
                        placeholder="Which gadget do you want in exchange?"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <hr />

                <h4 className="mb-3">4. Additional Payment</h4>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Are you willing to add money to the swap? *
                  </Form.Label>
                  <Form.Select
                    name="additionalPayment"
                    value={formData.additionalPayment}
                    onChange={handleChange}
                    required
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </Form.Select>
                </Form.Group>

                {formData.additionalPayment === "Yes" && (
                  <Form.Group className="mb-4">
                    <Form.Label>
                      How much can you add? (₦) *
                    </Form.Label>
                    <Form.Control
                      type="number"
                      name="additionalPaymentAmount"
                      value={formData.additionalPaymentAmount}
                      onChange={handleChange}
                      min="0"
                      step="100"
                      required
                    />
                  </Form.Group>
                )}

                <div className="d-grid mt-4">
                  <Button
                    type="submit"
                    variant="dark"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner
                          animation="border"
                          size="sm"
                          className="me-2"
                        />
                        Submitting Request...
                      </>
                    ) : (
                      "Submit Swap Request"
                    )}
                  </Button>
                </div>

                <p className="text-muted small mt-3 mb-0">
                  Submitting this form is a request, not a confirmed exchange.
                  Our team will review your gadget and contact you.
                </p>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default SwapGadget;