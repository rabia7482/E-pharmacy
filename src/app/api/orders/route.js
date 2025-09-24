import prisma from "@/lib/prisma";

// ✅ Create a new order
export async function POST(req) {
  try {
    const { userId, items, total, pharmacyId, paymentMethod } = await req.json();

    if (!userId || !items?.length || !total || !pharmacyId || !paymentMethod) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 }
      );
    }

    const order = await prisma.order.create({
      data: {
        userId,
        total,
        pharmacyId,
        paymentMethod,
        status: "ORDER_PLACED", // default when created
        orderItems: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        orderItems: { include: { product: true } },
        pharmacy: true,
        user: true,
      },
    });

    return new Response(JSON.stringify(order), { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

// ✅ Fetch orders (all or by userId)
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    const orders = await prisma.order.findMany({
      where: userId ? { userId: parseInt(userId) } : {},
      include: {
        orderItems: { include: { product: true } },
        pharmacy: true,
        user: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return new Response(JSON.stringify(orders), { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

// ✅ Update order status (Approve / Complete / Reject)
e// UPDATE order status or send to pharmacy
export async function PUT(req) {
  try {
    const { id, status, sendToPharmacy } = await req.json();

    if (!id) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      );
    }

    const updated = await prisma.order.update({
      where: { id: Number(id) },
      data: {
        ...(status && { status }),
        ...(sendToPharmacy && { sentToPharmacy: true, status: "APPROVED" }),
      },
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
