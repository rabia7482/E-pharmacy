import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// ================== GET Orders for Pharmacy ==================
export async function GET(req) {
  try {
    // 🔑 In real app, pharmacyId should come from the logged-in pharmacy session
    const pharmacyId = 1; // Hardcoded for now

    const orders = await prisma.order.findMany({
      where: { pharmacyId },
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    console.error("Error fetching pharmacy orders:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ================== UPDATE Order Status ==================
export async function PUT(req) {
  try {
    const { id, action } = await req.json();

    if (!id || !action) {
      return NextResponse.json(
        { error: "Order ID and action are required" },
        { status: 400 }
      );
    }

    let newStatus = "PENDING";
    if (action === "OUT_OF_STOCK") newStatus = "OUT_OF_STOCK";
    if (action === "INVALID_RX") newStatus = "INVALID_RX";
    if (action === "APPROVED") newStatus = "APPROVED";
    if (action === "FULFILLED") newStatus = "FULFILLED";

    const updatedOrder = await prisma.order.update({
      where: { id: Number(id) },
      data: { status: newStatus },
    });

    return NextResponse.json(updatedOrder, { status: 200 });
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
