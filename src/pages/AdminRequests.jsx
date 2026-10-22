import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Image,
  Row,
  Spinner,
  Table,
} from "react-bootstrap";
import {
  collection,
  getDocs,
  orderBy,
  query,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/firebase";

function AdminRequests() {
  const [sellRequests, setSellRequests] = useState([]);
  const [swapRequests, setSwapRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("sell");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [error, setError] = useState("");
  const [previewImages, setPreviewImages] = useState([]);
  const [previewIndex, setPreviewIndex] = useState(0);

  const loadRequests = async () => {
    setLoading(true);
    setError("");

    try {
      const [sellSnapshot, swapSnapshot] = await Promise.all([
        getDocs(collection(db, "sellRequests")),
        getDocs(collection(db, "swapRequests")),
      ]);

      const sortNewestFirst = (documents) =>
        documents.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() ?? 0;
          const dateB = b.createdAt?.toMillis?.() ?? 0;
          return dateB - dateA;
        });

      setSellRequests(
        sortNewestFirst(
          sellSnapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        )
      );

      setSwapRequests(
        sortNewestFirst(
          swapSnapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        )
      );
    } catch (err) {
      console.error("Failed to load requests:", err);
      setError(
        "Could not load requests. Check your Firestore security rules and Firebase connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const updateRequestStatus = async (type, requestId, status) => {
    setUpdatingId(`${type}-${requestId}`);
    setError("");

    try {
      const collectionName =
        type === "sell" ? "sellRequests" : "swapRequests";

      await updateDoc(doc(db, collectionName, requestId), {
        status,
      });

      if (type === "sell") {
        setSellRequests((previous) =>
          previous.map((item) =>
            item.id === requestId ? { ...item, status } : item
          )
        );
      } else {
        setSwapRequests((previous) =>
          previous.map((item) =>
            item.id === requestId ? { ...item, status } : item
          )
        );
      }
    } catch (err) {
      console.error("Failed to update request:", err);
      setError(
        "Could not update the request. Check your Firestore permissions."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return "Date unavailable";

    return timestamp.toDate().toLocaleString();
  };

  const statusVariant = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "success";
      case "rejected":
        return "danger";
      case "reviewed":
        return "info";
      default:
        return "warning";
    }
  };

  const renderStatusControl = (type, request) => (
    <Form.Select
      size="sm"
      value={request.status || "pending"}
      disabled={updatingId === `${type}-${request.id}`}
      onChange={(event) =>
        updateRequestStatus(type, request.id, event.target.value)
      }
      aria-label="Update request status"
    >
      <option value="pending">Pending</option>
      <option value="reviewed">Reviewed</option>
      <option value="approved">Approved</option>
      <option value="rejected">Rejected</option>
    </Form.Select>
  );

  const renderImages = (urls = []) => {
    if (!urls.length) {
      return <span className="text-muted">No images available</span>;
    }

    return (
      <div className="d-flex flex-wrap gap-3">
        {urls.map((url, index) => (
          <div key={`${url}-${index}`} className="text-center">
            <Image
              src={url}
              alt={`Customer gadget ${index + 1}`}
              rounded
              thumbnail
              onClick={() => {
                setPreviewImages(urls);
                setPreviewIndex(index);
              }}
              style={{
                width: "150px",
                height: "150px",
                objectFit: "contain",
                cursor: "pointer",
                backgroundColor: "#f8f9fa",
              }}
            />

            <div className="small text-muted mt-1">
              Image {index + 1}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderSellRequests = () => {
    if (sellRequests.length === 0) {
      return (
        <Alert variant="light">
          No Sell Gadget requests found.
        </Alert>
      );
    }

    return (
      <Row className="g-3">
        {sellRequests.map((request) => (
          <Col xs={12} key={request.id}>
            <Card className="shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                  <div>
                    <h5 className="mb-1">
                      {request.brand || "Unknown brand"}{" "}
                      {request.model || "Gadget"}
                    </h5>
                    <div className="text-muted small">
                      Submitted: {formatDate(request.createdAt)}
                    </div>
                  </div>

                  <Badge bg={statusVariant(request.status)}>
                    {request.status || "pending"}
                  </Badge>
                </div>

                <Row className="g-3">
                  <Col md={4}>
                    <strong>Customer</strong>
                    <div>{request.name || "Not provided"}</div>
                    <div>{request.phone || "No phone provided"}</div>
                    {request.email && <div>{request.email}</div>}
                  </Col>

                  <Col md={4}>
                    <strong>Gadget details</strong>
                    <div>Category: {request.category || "Not specified"}</div>
                    <div>Condition: {request.condition || "Not specified"}</div>
                    <div>
                      Expected price:{" "}
                      {request.expectedPrice
                        ? `₦${Number(request.expectedPrice).toLocaleString()}`
                        : "Not specified"}
                    </div>
                  </Col>

                  <Col md={4}>
                    <strong>Description</strong>
                    <p className="mb-2">
                      {request.description || "No description provided"}
                    </p>
                  </Col>

                  <Col xs={12}>
                    <strong>Gadget images</strong>
                    <div className="mt-2">
                      {renderImages(
                        request.imageUrls ||
                        request.images ||
                        (request.imageUrl ? [request.imageUrl] : [])
                      )}
                    </div>
                  </Col>

                  <Col md={4}>
                    <strong>Manage status</strong>
                    <div className="mt-2">
                      {renderStatusControl("sell", request)}
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  const renderSwapRequests = () => {
    if (swapRequests.length === 0) {
      return (
        <Alert variant="light">
          No Swap Gadget requests found.
        </Alert>
      );
    }

    return (
      <Row className="g-3">
        {swapRequests.map((request) => (
          <Col xs={12} key={request.id}>
            <Card className="shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                  <div>
                    <h5 className="mb-1">
                      {request.offeredBrand || "Unknown brand"}{" "}
                      {request.offeredModel || "Gadget"}
                      {" → "}
                      {request.wantedBrand || "Unknown brand"}{" "}
                      {request.wantedModel || "Desired gadget"}
                    </h5>
                    <div className="text-muted small">
                      Submitted: {formatDate(request.createdAt)}
                    </div>
                  </div>

                  <Badge bg={statusVariant(request.status)}>
                    {request.status || "pending"}
                  </Badge>
                </div>

                <Row className="g-3">
                  <Col md={4}>
                    <strong>Customer</strong>
                    <div>{request.name || "Not provided"}</div>
                    <div>{request.phone || "No phone provided"}</div>
                    {request.email && <div>{request.email}</div>}
                  </Col>

                  <Col md={4}>
                    <strong>Gadget offered</strong>
                    <div>
                      Category: {request.offeredCategory || "Not specified"}
                    </div>
                    <div>
                      Condition: {request.offeredCondition || "Not specified"}
                    </div>
                    <div>
                      Description:{" "}
                      {request.offeredDescription || "Not provided"}
                    </div>
                  </Col>

                  <Col md={4}>
                    <strong>Gadget wanted</strong>
                    <div>
                      Category: {request.wantedCategory || "Not specified"}
                    </div>
                    <div>
                      Brand: {request.wantedBrand || "Not specified"}
                    </div>
                    <div>
                      Model: {request.wantedModel || "Not specified"}
                    </div>
                    <div>
                      Will add money:{" "}
                      {request.additionalPayment || "No"}
                    </div>
                    {request.additionalPayment === "Yes" && (
                      <div>
                        Additional amount: ₦
                        {Number(
                          request.additionalPaymentAmount || 0
                        ).toLocaleString()}
                      </div>
                    )}
                  </Col>

                  <Col xs={12}>
                    <strong>Offered gadget images</strong>
                    <div className="mt-2">
                      {renderImages(request.imageUrls || [])}
                    </div>
                  </Col>

                  <Col md={4}>
                    <strong>Manage status</strong>
                    <div className="mt-2">
                      {renderStatusControl("swap", request)}
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h1 className="fw-bold mb-1">Admin Requests</h1>
          <p className="text-muted mb-0">
            Review and manage Sell Gadget and Swap Gadget submissions.
          </p>
        </div>

        <Button variant="dark" onClick={loadRequests} disabled={loading}>
          {loading ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              Loading...
            </>
          ) : (
            "Refresh Requests"
          )}
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-3 mb-4">
        <Col sm={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted">Sell Gadget Requests</div>
              <h2 className="fw-bold mb-0">{sellRequests.length}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted">Swap Gadget Requests</div>
              <h2 className="fw-bold mb-0">{swapRequests.length}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="d-flex gap-2 flex-wrap mb-4">
        <Button
          variant={activeTab === "sell" ? "dark" : "outline-dark"}
          onClick={() => setActiveTab("sell")}
        >
          Sell Requests ({sellRequests.length})
        </Button>

        <Button
          variant={activeTab === "swap" ? "dark" : "outline-dark"}
          onClick={() => setActiveTab("swap")}
        >
          Swap Requests ({swapRequests.length})
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
          <p className="mt-3 text-muted">Loading customer requests...</p>
        </div>
      ) : activeTab === "sell" ? (
        renderSellRequests()
      ) : (
        renderSwapRequests()
      )}
      {previewImages.length > 0 && (
        <div
          onClick={() => setPreviewImages([])}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <button
            type="button"
            onClick={() => setPreviewImages([])}
            style={{
              position: "absolute",
              top: "20px",
              right: "25px",
              fontSize: "32px",
              color: "white",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            &times;
          </button>

          {previewImages.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setPreviewIndex(
                  (previewIndex - 1 + previewImages.length) %
                  previewImages.length
                );
              }}
              style={{
                position: "absolute",
                left: "15px",
                padding: "12px",
                fontSize: "24px",
                cursor: "pointer",
              }}
            >
              &#10094;
            </button>
          )}

          <img
            src={previewImages[previewIndex]}
            alt={`Gadget preview ${previewIndex + 1}`}
            onClick={(event) => event.stopPropagation()}
            style={{
              maxWidth: "85%",
              maxHeight: "85vh",
              objectFit: "contain",
            }}
          />

          {previewImages.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setPreviewIndex(
                  (previewIndex + 1) % previewImages.length
                );
              }}
              style={{
                position: "absolute",
                right: "15px",
                padding: "12px",
                fontSize: "24px",
                cursor: "pointer",
              }}
            >
              &#10095;
            </button>
          )}

          <div
            style={{
              position: "absolute",
              bottom: "15px",
              color: "white",
            }}
          >
            Image {previewIndex + 1} of {previewImages.length}
          </div>
        </div>
      )}
    </Container>
  );
}

export default AdminRequests;