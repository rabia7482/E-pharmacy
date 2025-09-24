"use client";
import { useEffect, useState } from "react";
import { Store, Users, Package, FileText } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    pharmacies: 0,
    products: 0,
    orders: 0,
  });

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  return (
    <main className="p-8">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        <div className="p-6 bg-white shadow rounded-lg text-center">
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-2xl">{stats.users}</p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg text-center">
          <h2 className="text-xl font-semibold">Pharmacies</h2>
          <p className="text-2xl">{stats.pharmacies}</p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg text-center">
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="text-2xl">{stats.products}</p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg text-center">
          <h2 className="text-xl font-semibold">Orders</h2>
          <p className="text-2xl">{stats.orders}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <a
          href="/Admin/pharmacies"
          className="p-6 bg-white border rounded-lg shadow hover:bg-gray-50 text-center transition"
        >
          <Store className="h-8 w-8 mx-auto mb-2 text-blue-600" />
          <h3 className="font-semibold">Manage Pharmacies</h3>
          <p className="text-sm text-gray-500">
            Verify and manage pharmacy registrations
          </p>
        </a>

        <a
          href="/Admin/users"
          className="p-6 bg-white border rounded-lg shadow hover:bg-gray-50 text-center transition"
        >
          <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
          <h3 className="font-semibold">User Management</h3>
          <p className="text-sm text-gray-500">View and manage platform users</p>
        </a>

        <a
          href="/Admin/products"
          className="p-6 bg-white border rounded-lg shadow hover:bg-gray-50 text-center transition"
        >
          <Package className="h-8 w-8 mx-auto mb-2 text-blue-600" />
          <h3 className="font-semibold">Product Overview</h3>
          <p className="text-sm text-gray-500">Monitor product catalog</p>
        </a>

        <a
          href="/Admin/AdminOrders"
          className="p-6 bg-white border rounded-lg shadow hover:bg-gray-50 text-center transition"
        >
          <FileText className="h-8 w-8 mx-auto mb-2 text-blue-600" />
          <h3 className="font-semibold">Order Management</h3>
          <p className="text-sm text-gray-500">Monitor and update orders</p>
        </a>

      </div>
    </main>
  );
}
