import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { API_URL } from "../../util/apiConfig";

const ORDERS_URL = `${API_URL}/orders`;

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`
});

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notAvailable, setNotAvailable] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleAuthError = (err) => {
    const status = err.response?.status;
    if (status === 401 || status === 403) {
      localStorage.removeItem("token");
      window.location.href = "/login";
      return true;
    }
    return false;
  };

  const fetchOrders = async () => {
    setLoading(true);
    setFailed(false);
    try {
      const res = await axios.get(ORDERS_URL, { headers: authHeader() });
      setOrders(res.data);
      setNotAvailable(false);
    } catch (err) {
      if (handleAuthError(err)) return;
      if (err.response?.status === 404) {
        // The backend does not have an orders feature yet
        setNotAvailable(true);
      } else {
        console.error("Error fetching orders", err);
        setFailed(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${ORDERS_URL}/${id}`, { status }, { headers: authHeader() });
      toast.success("Order updated.");
      fetchOrders();
    } catch (err) {
      if (handleAuthError(err)) return;
      console.error("Error updating status", err);
      toast.error("Could not update the order.");
    }
  };

  if (loading) return <h3 className="text-center mt-5">Loading orders...</h3>;

  if (notAvailable) {
    return (
      <div className="container mt-5 text-center">
        <h4>Orders are not available yet</h4>
        <p className="text-muted">
          The backend does not have an orders feature yet, so there is nothing to show here.
        </p>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="container mt-5 text-center">
        <h4>Could not load orders</h4>
        <button className="btn btn-primary mt-2" onClick={fetchOrders}>Try again</button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Admin Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id}>
                <td>{index + 1}</td>
                <td>{order.userId}</td>
                <td>
                  {Object.entries(order.items || {}).map(([foodId, qty]) => (
                    <div key={foodId}>
                      {foodId} × {qty}
                    </div>
                  ))}
                </td>
                <td>₹{order.total}</td>
                <td>
                  <span
                    className={`badge ${
                      order.status === "DELIVERED" ? "bg-success" : "bg-warning text-dark"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td>
                  {order.status !== "DELIVERED" && (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => updateStatus(order.id, "DELIVERED")}
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders;