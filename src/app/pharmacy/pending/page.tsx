// src/app/pharmacy/pending/page.tsx
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PharmacyPending() {
  const [status, setStatus] = useState("PENDING");
  const router = useRouter();

  useEffect(() => {
    
    const checkStatus = async () => {
      try {
        const res = await fetch("/api/pharmacies/me"); // 👈 this returns the logged-in pharmacy
        if (res.status=== 401) {
          router.push("/login")
          return;
        }
        const data = await res.json();

        if (data.status === "APPROVED") {
          router.push("/pharmacy/dashboard"); // ✅ redirect
        } else if (data.status === "REJECTED") {
          router.push("/partner"); // ❌ redirect to re-apply
        } else {
          setStatus(data.status);
        }
      } catch (err) {
        console.error("Error checking pharmacy status:", err);
      }
    };

    // check every 5 seconds
    const interval = setInterval(checkStatus, 5000);
    checkStatus();

    return () => clearInterval(interval);
  }, [router]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">⏳ Application in Progress</h1>
      <p className="text-gray-600">
        Your application is currently <strong>{status}</strong>.
      </p>
      <p className="mt-2 text-sm text-gray-500">
        You’ll be redirected to your dashboard as soon as it’s approved.
      </p>
    </main>
  );
}
