import prisma from "@/lib/prisma";
// POST: Create a new rating
export async function POST(req) {
  const { userId, productId, rating, review } = await req.json();

  const newRating = await prisma.rating.create({
    data: { userId, productId, rating, review },
  });

  return new Response(JSON.stringify(newRating), { status: 201 });
}
// GET: Fetch ratings for a product
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const productId = parseInt(searchParams.get("productId"));

  const ratings = await prisma.rating.findMany({
    where: { productId },
    include: { user: true },
  });

  return new Response(JSON.stringify(ratings), { status: 200 });
}
