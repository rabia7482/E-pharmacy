"use client";

import { useEffect, useState } from "react";

// ✅ Define Pharmacy type
type Pharmacy = {
  id: number;
  name: string;
  email: string;
  password: string;
  address: string;
  contact: string;
  nafdacNo?: string;
  pin?: string;
  verified: boolean;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
  owner?: { name: string; email: string };
};

export default function AdminPharmacies() {
  // ✅ Use correct type here
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);

  // Fetch pharmacies on load
  useEffect(() => {
    fetch("/api/pharmacies")
      .then((res) => res.json())
      .then((data: Pharmacy[]) => setPharmacies(data))
      .catch((err) => console.error("Failed to fetch pharmacies:", err));
  }, []);

  // ✅ Handle action (approve, reject, suspend, etc.)
  const handleAction = async (
    id: number,
    action: "APPROVED" | "REJECTED" | "SUSPENDED" | "PENDING"
  ) => {
    try {
      await fetch("/api/pharmacies", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action }),
      });

      // ✅ Update UI instantly without TypeScript error
      setPharmacies((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, status: action } : p
        )
      );
    } catch (error) {
      console.error("Failed to update pharmacy:", error);
    }
  };

  return (
    <main className="p-8 overflow-visible">
      <h1 className="text-2xl font-bold mb-6">Manage Pharmacies</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Owner</th>
            <th className="p-2">Email</th>
            <th className="p-2">PASSWORD</th>
            <th className="p-2">Address</th>
            <th className="p-2">Contact</th>
            <th className="p-2">NAFDAC No</th>
            <th className="p-2">PIN</th>
            <th className="p-2">Status</th>
            <th className="p-2">Verified</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {pharmacies.map((pharmacy) => (
            <tr key={pharmacy.id} className="border-t">
              <td className="p-2">{pharmacy.name}</td>
              <td className="p-2">{pharmacy.owner?.name || "—"}</td>
              <td className="p-2">{pharmacy.email}</td>
              <td className="p-2">{pharmacy.password}</td>
              <td className="p-2">{pharmacy.address}</td>
              <td className="p-2">{pharmacy.contact}</td>
              <td className="p-2">{pharmacy.nafdacNo || "—"}</td>
              <td className="p-2">{pharmacy.pin || "—"}</td>
              <td className="p-2">{pharmacy.status}</td>
              <td className="p-2">{pharmacy.verified ? "✅ Verified" : "❌ Not Verified"}</td>

              <td className="p-2 flex gap-2 flex-wrap">
                {pharmacy.status === "PENDING" && (
                  <>
                    <button
                      onClick={() => handleAction(pharmacy.id, "APPROVED")}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleAction(pharmacy.id, "REJECTED")}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}

                {pharmacy.status === "APPROVED" && (
                  <button
                    onClick={() => handleAction(pharmacy.id, "SUSPENDED")}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Suspend
                  </button>
                )}

                {pharmacy.status === "SUSPENDED" && (
                  <button
                    onClick={() => handleAction(pharmacy.id, "APPROVED")}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Re-Activate
                  </button>
                )}

                {pharmacy.status === "REJECTED" && (
                  <button
                    onClick={() => handleAction(pharmacy.id, "APPROVED")}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Approve Anyway
                  </button>
                )}

                {/* Delete button always visible */}
                <button
                  onClick={async () => {
                    await fetch("/api/pharmacies", {
                      method: "DELETE",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ id: pharmacy.id }),
                    });
                    setPharmacies((prev) =>
                      prev.filter((p) => p.id !== pharmacy.id)
                    );
                  }}
                  className="bg-gray-600 text-white px-3 py-1 rounded"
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
