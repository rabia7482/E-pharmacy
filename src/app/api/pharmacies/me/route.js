// src/app/api/pharmacies/me/route.js
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "supersecretkey");

export async function GET(req) {
  try {
    const cookieHeader = req.headers.get("cookie");
    const token = cookieHeader
      ?.split("; ")
      .find((c) => c.startsWith("token="))
      ?.split("=")[1];

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { payload } = await jwtVerify(token, SECRET);
    const userId = payload.id;

    const pharmacy = await prisma.pharmacy.findFUnique({
      where: { ownerId: userId },
      select: { id: true, status: true, verified: true },
    });

    if (!pharmacy) {
      return NextResponse.json({ error: "No pharmacy found" }, { status: 404 });
    }

    return NextResponse.json(pharmacy, { status: 200 });
  } catch (error) {
    console.error("Error fetching pharmacy:", error);
    return NextResponse.json({ error: "Failed to fetch pharmacy" }, { status: 500 });
  }
}
