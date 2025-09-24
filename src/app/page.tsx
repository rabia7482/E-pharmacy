// src/app/page.tsx

import { FaShoppingCart, FaStore, FaTruck, FaClock, FaUsers, FaPills, FaPrescription, FaSyncAlt, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Home() {
  return (
    <main className="w-full h-screen overflow-x-hidden bg-gradient-to-r from-blue-400 to-cyan-200">
      {/* ================= NAVBAR ================= */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
        {/* Logo */}
        <div className="text-2xl font-bold text-cyan-900">MediConnect</div>

        {/* Menu */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li><a href="#">Browse Medications</a></li>
          <li><a href="#">Find Pharmacies</a></li>
          <li><a href="#">Prescriptions</a></li>
          <li><a href="#">Health Info</a></li>
          
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <a href="/cart">
          <button className="relative">
          <FaShoppingCart className="text-xl text-gray-700" />
          </button>
          </a>
          
          < a href="/login">
          <button className="px-4 py-2 border border-cyan-600 text-cyan-900 rounded hover:bg-blue-50">
            Login
          </button>
          </a>
          <a href="/register">
          <button className="px-4 py-2 bg-cyan-900 text-white rounded hover:bg-blue-700">
            Register
          </button>
          </a>
        </div>
        
      </nav>

      {/* ================= HERO ================= */}
      <section className="text-white py-20 w-full">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          {/* Left Side - Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Your Health, Our Priority
            </h1>
            <p className="mb-6 text-lg">
              Connect with trusted pharmacies, get medications delivered fast,
              and manage your health with our comprehensive e-pharmacy platform.
            </p>

            {/* Search Bar */}
            <div className="flex bg-white rounded-lg overflow-hidden max-w-md">
              <input
                type="text"
                placeholder="Search medications, pharmacies..."
                className="w-full px-4 py-2 text-gray-700 outline-none"
              />
              <button className="bg-cyan-900 px-4 py-2 text-white font-semibold hover:bg-gray-400">
                Search
              </button>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex gap-4">
              <button className="px-6 py-3 bg-cyan-900 text-white font-semibold rounded-lg shadow hover:bg-gray-400">
                Start Shopping
              </button>
              <a href="/partner"className="px-6 py-3 bg-cyan-900 text-white font-semibold rounded-lg shadow hover:bg-gray-400">
              Become a Partner Pharmacy
             </a>

            </div>
          </div>

          {/* Right Side - Image */}
          <div className="hidden md:block">
            <img
              src="/pharmacy-hero.png"
              alt="Pharmacy delivery"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 p-8 max-w-6xl mx-auto">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-md hover:shadow-lg transition">
          <div className="flex justify-center items-center w-12 h-12 mx-auto mb-4 rounded-full bg-white/20">
            <FaStore className="text-white text-xl" />
          </div>
          
        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-md hover:shadow-lg transition">
          <div className="flex justify-center items-center w-12 h-12 mx-auto mb-4 rounded-full bg-white/20">
            <FaTruck className="text-white text-xl" />
          </div>
          <h3 className="text-white font-semibold">Fast Delivery</h3>
          <p className="text-gray-200 text-sm mt-2">Delivered in 2–4 hours</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-md hover:shadow-lg transition">
          <div className="flex justify-center items-center w-12 h-12 mx-auto mb-4 rounded-full bg-white/20">
            <FaClock className="text-white text-xl" />
          </div>
          
        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-md hover:shadow-lg transition">
          <div className="flex justify-center items-center w-12 h-12 mx-auto mb-4 rounded-full bg-white/20">
            <FaUsers className="text-white text-xl" />
          </div>
          <h3 className="text-white font-semibold">Multi-Vendor</h3>
          <p className="text-gray-200 text-sm mt-2">Compare prices in one place</p>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-14 w-full">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-12">How It Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "Browse Medications", description: "Search trusted pharmacies.", icon: <FaPills className="text-white text-2xl" /> },
              { title: "Upload Prescription", description: "Upload for validation.", icon: <FaPrescription className="text-white text-2xl" /> },
              { title: "Place Your Order", description: "Order securely online.", icon: <FaShoppingCart className="text-white text-2xl" /> },
              { title: "Subscription", description: "Automatic refills made easy.", icon: <FaSyncAlt className="text-white text-2xl" /> },
            ].map((step, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-xl text-center shadow-md hover:shadow-lg transition">
                <div className="flex justify-center items-center w-12 h-12 mx-auto mb-4 rounded-full bg-white/20">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-gray-200 text-sm mt-2">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRUSTED BY ================= */}
      <section className="py-16 w-full">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-xl font-semibold text-white mb-8">
            Trusted by leading pharmacies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <img src="/logos/boots.png" alt="H-medix" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/lloyds.png" alt="Medi-Plus" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/superdrug.png" alt="CareNet" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/nhs.png" alt="NHS" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
          </div>
        </div>
      </section>
      <footer className="bg-gray-900 text-gray-300 py-6 mt-8">
      <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-sm font-bold text-white">MediConnect</h2>
          <p className="mt-3 text-xs">
            Your trusted e-pharmacy marketplace. Safe, fast, and reliable access
            to medications anytime, anywhere.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-semibold text-whites mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Browse Medications</a></li>
            <li><a href="#" className="hover:text-white">Find Pharmacies</a></li>
            <li><a href="#" className="hover:text-white">Partner With Us</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xs font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms of Service</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-blue-500"><FaFacebook /></a>
            <a href="#" className="hover:text-sky-400"><FaTwitter /></a>
            <a href="#" className="hover:text-pink-500"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} MediConnect. All rights reserved.
      </div>
    </footer>
  
    </main>
  );
}
