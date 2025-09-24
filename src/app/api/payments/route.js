import prisma from "@/lib/prisma";

// CREATE Payment
export async function POST(req) {
  try {
    const { orderId, method, amount } = await req.json();

    if (!orderId || !method || !amount) {
      return new Response(
        JSON.stringify({ error: "orderId, method, and amount are required" }),
        { status: 400 }
      );
    }

    const payment = await prisma.payment.create({
      data: {
        orderId,
        method,
        amount,
      },
    });

    return new Response(JSON.stringify(payment), { status: 201 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

// fetch all Payments
export async function GET() {
  try {
    const payments = await prisma.payment.findMany({
      include: { order: true }, // also fetch related order
    });
    return new Response(JSON.stringify(payments), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

// UPDATE Payment
export async function PUT(req) {
  try {
    const { id, status } = await req.json();

    if (!id || !status) {
      return new Response(
        JSON.stringify({ error: "id and status are required" }),
        { status: 400 }
      );
    }

    const updated = await prisma.payment.update({
      where: { id },
      data: { status },
    });

    return new Response(JSON.stringify(updated), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

// DELETE Payment
export async function DELETE(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return new Response(
        JSON.stringify({ error: "id is required" }),
        { status: 400 }
      );
    }

    const deleted = await prisma.payment.delete({
      where: { id },
    });

    return new Response(
      JSON.stringify({ message: "Payment deleted", deleted }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
