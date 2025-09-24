import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// CREATE PRODUCT
export async function POST(req) {
  try {
    const { name, description, price, stock, nafdacNo, pharmacyId } = await req.json();

    if (!name || !price || !stock || !nafdacNo || !pharmacyId) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: Number(price),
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

// GET ALL PRODUCTS
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: { pharmacy: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// UPDATE PRODUCT (status or fields)
export async function PUT(req) {
  try {
    const { id, name, description, price, stock, status } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(price && { price: Number(price) }),
        ...(stock && { stock: Number(stock) }),
        ...(status && { status }),
      },
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE PRODUCT
export async function DELETE(req) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    await prisma.product.delete({ where: { id: Number(id) } });

    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting product:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
