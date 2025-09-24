import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// ================= CREATE PRODUCT =================
export async function POST(req) {
  try {
    const { name, price, stock, nafdacNo, pharmacyId } = await req.json();

    if (!name || !price || !pharmacyId || !nafdacNo) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        stock: Number(stock),
        nafdacNo,
        pharmacyId: Number(pharmacyId),
        status: "pending",
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ================= GET PRODUCTS (By Pharmacy) =================
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const pharmacyId = searchParams.get("pharmacyId");

    if (!pharmacyId) {
      return NextResponse.json({ error: "pharmacyId is required" }, { status: 400 });
    }

    const products = await prisma.product.findMany({
      where: { pharmacyId: Number(pharmacyId) },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ================= UPDATE PRODUCT =================
export async function PUT(req) {
  try {
    const { id, stock, status } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        stock: stock !== undefined ? Number(stock) : undefined,
        status: status || undefined,
      },
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ================= DELETE PRODUCT =================
export async function DELETE(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    await prisma.product.delete({ where: { id: Number(id) } });

    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
