import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

// =============== CREATE PHARMACY (Register) ===============
export async function POST(req) {
  try {
    const body = await req.json();  
    const { name, email, password,contact, address, nafdacNo, pin, ownerId } = body;

    if (!name || !email ||!password|| !contact || !address || !nafdacNo || !pin) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check duplicate pharmacy email
    const existing = await prisma.pharmacy.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Pharmacy with this email already exists" },
        { status: 400 }
      );
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await  prisma.user.create({
      data:{
        name,
        email,
        password: hashedPassword,
        role:"PHARMACY",
      },
    });

    const pharmacy = await prisma.pharmacy.create({
      data: {
        name,
        email,
        contact,
        address,
        nafdacNo,
        pin,
        password: hashedPassword,
        status: "PENDING",   // ✅ default
        verified: false,     // ✅ default
        ownerId: user.id, // optional relation to user if needed
      },
    });

    return NextResponse.json(
      { message: "Pharmacy application submitted", pharmacy },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating pharmacy:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// =============== GET ALL PHARMACIES (Admin view) ===============
export async function GET() {
  try {
    const pharmacies = await prisma.pharmacy.findMany({
      include: { owner: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(pharmacies, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// =============== UPDATE PHARMACY STATUS (Admin approves/rejects) ===============
export async function PUT(req) {
  try {
    const body = await req.json();
    const { id, status } = await req.json();

    if (!id || !status) {
      return NextResponse.json(
        { error: "Pharmacy ID and status are required" },
        { status: 400 }
      );
    }
    let updateData = {};
    if (status === "APPROVED") {
      updateData = { status: "APPROVED", verified: true };  
    } else if (status === "REJECTED") {
      updateData = { status: "REJECTED", verified: false }; 
    } else if(action === "SUSPEND"){
      updateData = { status: "SUSPENDED" };
    }

    const pharmacy = await prisma.pharmacy.update({
      where: { id: Number(id) },
      data: updateData,
    });

    return NextResponse.json(pharmacy, { status: 200 });
  } catch (error) {
    console.error("Error updating pharmacy:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// =============== DELETE PHARMACY ===============
export async function DELETE(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Pharmacy ID is required" }, { status: 400 });
    }

    await prisma.pharmacy.delete({ where: { id: Number(id) } });

    return NextResponse.json({ message: `Pharmacy with ID ${id} deleted` }, { status: 200 });
  } catch (error) {
    console.error("Error deleting pharmacy:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
