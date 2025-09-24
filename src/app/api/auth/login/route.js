import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";
import { SignJWT, jwtVerify } from "jose";
import { NextResponse } from "next/server";



const secretKey = process.env.JWT_SECRET;
if (!secretKey) {
  throw new Error("❌ JWT_SECRET is not defined in .env");
}
const secret = new TextEncoder().encode(secretKey);

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // ✅ Check in both users and pharmacies tables
    let user =
      (await prisma.user.findUnique({ where: { email } })) ||
      (await prisma.pharmacy.findUnique({ where: { email } }));

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 401 }
      );
    }

    // ✅ Compare password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // ✅ Block pharmacy if not approved
    if (user.role === undefined && user.status !== "APPROVED") {
      return NextResponse.json(
        { error: "Pharmacy not approved yet" },
        { status: 403 }
      );
    }

    // ✅ Sign JWT
    const token = await new SignJWT({
      id: user.id,
      email: user.email,
      role: user.role || "PHARMACY", // default for pharmacies
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("2h")
      .sign(secret);

    return NextResponse.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role || "PHARMACY",
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Login failed", details: error.message },
      { status: 500 }
    );
  }
}

// ================== AUTH CHECK (GET) ==================
export async function GET(req) {
  try {
    const cookieHeader = req.headers.get("cookie");
    const token = cookieHeader
      ?.split("; ")
      .find((c) => c.startsWith("token="))
      ?.split("=")[1];

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    // ✅ Verify JWT with jose
    const { payload } = await jwtVerify(token, SECRET);

    return NextResponse.json(
      { authenticated: true, user: payload },
      { status: 200 }
    );
  } catch (error) {
    console.error("Auth check error:", error);
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}


// ================== LOGOUT (DELETE) ==================
export async function DELETE(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    await prisma.user.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json(
      { message: `User with ID ${id} deleted successfully` },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json(
      { error: "Failed to delete user", details: error.message },
      { status: 500 }
    );
  }
}