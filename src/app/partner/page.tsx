"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaShoppingCart,
} from "react-icons/fa";

export default function PartnerPharmacy() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    password: "",
    nafdacNo: "",
    pin: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.contact ||
      !formData.address ||
      !formData.password ||
      !formData.nafdacNo ||
      !formData.pin
    ) {
      setError("⚠️ All fields are required!");
      return;
    }

    try {
      const res = await fetch("/api/pharmacies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      if (res.ok){
        
      

      // ✅ Success
      setSuccess("✅ Application submitted successfully!");
      setError("");
      localStorage.setItem("pharmacyEmail", formData.email);
      router.push ("/pharmacy/pending")
      // Clear form
      setFormData({
        name: "",
        email: "",
        contact: "",
        address: "",
        password: "",
        nafdacNo: "",
        pin: "",
      });
    }
      // ✅ Redirect to pending page
      router.push("/pharmacy/pending");
    } catch (err) {
      console.error("Error submitting application:", err);
      setError("❌ Failed to submit application. Try again later.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-400 to-cyan-200 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
        <div className="text-2xl font-bold text-blue-600">MediConnect</div>
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li><a href="#">Browse Medications</a></li>
          <li><a href="#">Find Pharmacies</a></li>
          <li><a href="#">Prescriptions</a></li>
          <li><a href="#">Health Info</a></li>
        </ul>
        <div className="flex items-center gap-4">
          <FaShoppingCart className="text-xl text-gray-700" />
          <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50">
            Sign In
          </button>
        </div>
      </nav>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-6">Become a Partner Pharmacy</h1>

        {success && <div className="mb-6 p-4 bg-green-600 text-white rounded-lg">{success}</div>}
        {error && <div className="mb-6 p-4 bg-red-600 text-white rounded-lg">{error}</div>}

        <form
          onSubmit={handleSubmit}
          className="bg-white text-black p-8 rounded-lg shadow-md space-y-4"
        >
          <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Pharmacy Name" className="w-full px-4 py-2 border rounded-lg" />
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full px-4 py-2 border rounded-lg" />
          <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" className="w-full px-4 py-2 border rounded-lg" />
          <input type="tel" name="contact" value={formData.contact} onChange={handleChange} placeholder="Phone Number" className="w-full px-4 py-2 border rounded-lg" />
          <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="w-full px-4 py-2 border rounded-lg" />
          <input type="text" name="nafdacNo" value={formData.nafdacNo} onChange={handleChange} placeholder="NAFDAC Number" className="w-full px-4 py-2 border rounded-lg" />
          <input type="text" name="pin" value={formData.pin} onChange={handleChange} placeholder="Pharmacy PIN" className="w-full px-4 py-2 border rounded-lg" />

          <button type="submit" className="w-full bg-blue-800 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg shadow">
            Submit Application
          </button>
        </form>
      </div>
    </main>
  );
}
