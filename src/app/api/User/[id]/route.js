import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// ================== GET USER BY ID ==================
export async function GET(req, { params }) {
  try {
    const { id } = params; // ✅ works only inside [id]
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: { pharmacies: true, orders: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ================== UPDATE USER ==================
export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const { name, email, role } = await req.json();

    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email, role },
    });

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ================== DELETE USER ==================
export async function DELETE(req, { params }) {
  try {
    const { id } = params;

    await prisma.user.delete({ where: { id: Number(id) } });

    return NextResponse.json(
      { message: `User with ID ${id} deleted successfully` },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
