import React, { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/orders", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ Update order status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:8080/api/orders/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      // refresh orders
      fetchOrders();
    } catch (err) {
      console.error("Error updating status", err);
    }
  };

  if (loading) return <h3 className="text-center mt-5">Loading orders...</h3>;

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
                  {Object.entries(order.items).map(([foodId, qty]) => (
                    <div key={foodId}>
                      {foodId} × {qty}
                    </div>
                  ))}
                </td>

                <td>₹{order.total}</td>

                <td>
                  <span
                    className={`badge ${
                      order.status === "DELIVERED"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                <td>
                  {order.status !== "DELIVERED" && (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() =>
                        updateStatus(order.id, "DELIVERED")
                      }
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
