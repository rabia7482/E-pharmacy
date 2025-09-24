"use client";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  availability: boolean; // or 'available' if that's your backend's property
};

type Order = {
  id: number;
  status: string;
  total: number;
  createdAt: string;
  user: { name: string };
  orderItems: { id: number; product: { name: string }; quantity: number }[];
};

export default function PharmacyDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: "",
    nafdacNo: "",
  });

  const pharmacyId = 1; // TODO: Replace with logged-in pharmacy's ID

  // Fetch orders and products
  useEffect(() => {
    async function fetchOrders() {
      const res = await fetch(`/api/pharmacy/orders?pharmacyId=${pharmacyId}`);
      const data = await res.json();
      setOrders(data);
    }

    async function fetchProducts() {
      const res = await fetch(`/api/pharmacy/products?pharmacyId=${pharmacyId}`);
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    }

    fetchOrders();
    fetchProducts();
  }, []);

  // Accept / Reject order
  const updateOrderStatus = async (id: number, status: string) => {
    await fetch("/api/pharmacy/orders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
  };

  // Add new product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/pharmacy/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newProduct,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock),
        pharmacyId,
      }),
    });
    const data = await res.json();
    setProducts((prev) => [...prev, data]);
    setNewProduct({ name: "", price: "", stock: "", nafdacNo: "" });
  };

  // Update stock availability
  const updateStock = async (id: number, stock: number) => {
    await fetch("/api/pharmacy/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stock }),
    });
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              stock,
              availability: stock > 0,
            }
          : p
      )
    );
  };

  if (loading) return <p className="p-6">Loading dashboard...</p>;

  return (
    <main className="p-6 space-y-10">
      <h1 className="text-3xl font-bold">Pharmacy Dashboard</h1>

      {/* Orders */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Orders</h2>
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border p-4 rounded bg-white shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">
                    Order #{order.id} — {order.user?.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`px-2 py-1 text-xs rounded ${
                    order.status === "APPROVED"
                      ? "bg-green-100 text-green-700"
                      : order.status === "REJECTED"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-2">
                {order.orderItems.map((item) => (
                  <p key={item.id} className="text-sm">
                    {item.product.name} × {item.quantity}
                  </p>
                ))}
              </div>
              {order.status === "PENDING" && (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => updateOrderStatus(order.id, "APPROVED")}
                    className="px-3 py-1 bg-green-500 text-white rounded"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateOrderStatus(order.id, "REJECTED")}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section>
        <h2 className="text-xl font-semibold mb-4">My Products</h2>

        <form
          onSubmit={handleAddProduct}
          className="space-y-2 border p-4 bg-gray-50 rounded"
        >
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="NAFDAC No"
            value={newProduct.nafdacNo}
            onChange={(e) =>
              setNewProduct({ ...newProduct, nafdacNo: e.target.value })
            }
            className="w-full border px-3 py-2 rounded"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Add Product
          </button>
        </form>

        <div className="grid gap-4 mt-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="p-4 border rounded bg-white shadow-sm flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-gray-600">
                  ₦{p.price} — Stock: {p.stock} (
                  {p.availability ? "In Stock" : "Out of Stock"})
                </p>
              </div>
              <button
                onClick={() => updateStock(p.id, p.stock > 0 ? 0 : 10)}
                className="px-3 py-1 bg-gray-700 text-white rounded"
              >
                {p.availability ? "Mark Out of Stock" : "Restock"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}