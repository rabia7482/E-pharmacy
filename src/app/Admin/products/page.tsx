"use client";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  nafdacNo: string;
  status: string;
  createdAt: string;
  pharmacy: { id: number; name: string };
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status } : p))
      );
    } catch (err) {
      console.error("Failed to update product status:", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Failed to delete product:", err);
    }
  };

  if (loading) return <p className="p-6">Loading products...</p>;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Manage Products</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Description</th>
            <th className="p-2">Price</th>
            <th className="p-2">Stock</th>
            <th className="p-2">NAFDAC No</th>
            <th className="p-2">Pharmacy</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.name}</td>
              <td className="p-2">{p.description || "—"}</td>
              <td className="p-2">₦{p.price.toFixed(2)}</td>
              <td className="p-2">{p.stock}</td>
              <td className="p-2">{p.nafdacNo}</td>
              <td className="p-2">{p.pharmacy?.name || "—"}</td>
              <td className="p-2">{p.status}</td>
              <td className="p-2 flex gap-2">
                {p.status === "pending" && (
                  <button
                    onClick={() => handleStatusChange(p.id, "approved")}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Approve
                  </button>
                )}
                {p.status === "approved" && (
                  <button
                    onClick={() => handleStatusChange(p.id, "banned")}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Ban
                  </button>
                )}
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-gray-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
