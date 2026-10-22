import { useEffect, useState } from "react";
import { Container, Card } from "react-bootstrap";
import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";


function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const querySnapshot = await getDocs(collection(db, "orders"));

      const ordersData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      ordersData.sort((a, b) => {
        return b.createdAt.seconds - a.createdAt.seconds;
      });

      setOrders(ordersData);
      console.log(ordersData);
    };

    fetchOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    await updateDoc(doc(db, "orders", orderId), {
      status: newStatus,
    });
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4">Customer Orders</h2>

      {orders.map((order) => (
        <Card key={order.id} className="p-3 mb-3 shadow-sm">
          <h5>{order.fullName}</h5>
          <p><strong>Phone:</strong> {order.phone}</p>
          <p><strong>Address:</strong> {order.address}</p>
          <p><strong>Total:</strong> {order.total.toLocaleString()}</p>
          <p

          ><strong>Status:</strong>{" "}
            <select
              value={order.status || "pending"}
              onChange={(e) => updateStatus(order.id, e.target.value)}>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Delivered">Delivered</option>
            </select>
          </p>
          <p>
            <strong>Order Date:</strong>{" "}
            {order.createdAt?.toDate
              ? order.createdAt.toDate().toLocaleString()
              : "no date available"}
          </p>
          <hr />


          <h6>Products Ordered</h6>

          {order.cart.map((item, index) => (
            <div key={index} className="border rounded p-2 mb-2">
              <p><strong>Product:</strong> {item.name}</p>
              <p><strong>Storage:</strong> {item.selectedStorage}</p>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Price:</strong> {item.price.toLocaleString()}</p>
            </div>
          )
          )}
        </Card>
      ))}
    </Container>
  )
}

export default AdminOrders;