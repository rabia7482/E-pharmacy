"use client";
import { useEffect, useState } from "react";
import { FileText, Search, Store, User, Calendar, MapPin } from "lucide-react";

type OrderItem = {
  id: number;
  product: { name: string };
  quantity: number;
  price: number;
};

type Order = {
  id: number;
  total: number;
  status: string;
  createdAt: string;
  pharmacy: { name: string };
  user: { name: string };
  orderItems: OrderItem[];
  sentToPharmacy: boolean;
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .finally(() => setLoading(false));
  }, []);

  // ✅ // ✅ Update order status (with optional sendToPharmacy)
const handleAction = async (id: number, newStatus: string, sendToPharmacy = false) => {
  try {
    await fetch("/api/orders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus, sendToPharmacy }),
    });

    // Update UI instantly
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? { ...order, status: newStatus, sentToPharmacy: sendToPharmacy ? true : order.sentToPharmacy }
          : order
      )
    );
  } catch (error) {
    console.error("Error updating order:", error);
  }
};

  

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.pharmacy?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(order.id).includes(searchTerm);

    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      ORDER_PLACED: "bg-yellow-100 text-yellow-800",
      PROCESSING: "bg-blue-100 text-blue-800",
      COMPLETED: "bg-green-100 text-green-800",
      CANCELLED: "bg-red-100 text-red-800",
    };

    return (
      <span
        className={`px-2 py-1 text-xs rounded font-semibold ${
          colors[status] || "bg-gray-100 text-gray-800"
        }`}
      >
        {status.replace("_", " ")}
      </span>
    );
  };

  if (loading) {
    return (
      <main className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-gray-500">Loading orders...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Order Management</h1>
        <p className="text-gray-500">
          Monitor and update platform orders
        </p>
      </div>

      {/* Filters */}
      <div className="p-4 border rounded-lg bg-white shadow">
        <div className="flex items-center gap-2 font-semibold mb-4">
          <Search className="h-5 w-5" />
          Search & Filter Orders
        </div>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search by customer, pharmacy, or order ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 max-w-md px-3 py-2 border rounded"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded w-48"
          >
            <option value="all">All Statuses</option>
            <option value="ORDER_PLACED">Order Placed</option>
            <option value="PROCESSING">Processing</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="grid gap-4">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="p-6 border rounded-lg shadow-sm bg-white space-y-4"
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold">Order #{order.id}</h3>
                  {getStatusBadge(order.status)}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <span>{order.user?.name || "Unknown Customer"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Store className="h-4 w-4 text-gray-500" />
                    <span>{order.pharmacy?.name || "Unknown Pharmacy"}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">₦{order.total.toFixed(2)}</p>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div className="border-t pt-4">
              <p className="font-medium mb-2">Order Items</p>
              <div className="space-y-2">
                {order.orderItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center text-sm"
                  >
                    <span>
                      {item.product.name} × {item.quantity}
                    </span>
                    <span>₦{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ✅ Action buttons */}
            <div className="flex gap-2 border-t pt-4">
              {order.status === "ORDER_PLACED" && (
                <button
                  onClick={() => handleAction(order.id, "PROCESSING")}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Approve
                </button>
              )}

              {order.status === "PROCESSING" && (
                <button
                  onClick={() => handleAction(order.id, "COMPLETED")}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                >
                  Complete
                </button>
              )}

              {order.status !== "CANCELLED" && order.status !== "COMPLETED" && (
                <button
                  onClick={() => handleAction(order.id, "CANCELLED")}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>
              )}
              {order.status === "PENDING" && !order.sentToPharmacy && (
             <button
            onClick={() => handleAction(order.id, "APPROVED", true)} // ✅ now uses handleAction
             className="bg-purple-500 text-white px-3 py-1 rounded"
              >
            Send to Pharmacy
            </button>
      )}

            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="p-6 border rounded-lg shadow bg-white text-center">
            <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No Orders Found</h3>
            <p className="text-gray-500">
              {searchTerm || statusFilter !== "all"
                ? "No orders match your search criteria."
                : "No orders have been placed yet."}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
