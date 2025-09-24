import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const users = await prisma.user.count();
    const pharmacies = await prisma.pharmacy.count();
    const products = await prisma.product.count();
    const orders = await prisma.order.count();

    return new Response(
      JSON.stringify({ users, pharmacies, products, orders }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500 }
    );
  }
}
