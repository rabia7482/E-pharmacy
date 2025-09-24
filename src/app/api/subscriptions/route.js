import prisma from "@/lib/prisma";
// create a new subsciption
export async function POST(req) {
  const { userId,  productId,frequency, nextRefill} = await req.json();
//n Create new subscription record in the database
  const subscription = await prisma.subscription.create({
    data: { userId, productId,frequency, nextRefill },
  });
// Return the created subscription as JSON with status 201 ("Created")
  return new Response(JSON.stringify(subscription), { status: 201 });
}
// fetch subscriptions for a user
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = parseInt(searchParams.get("userId"));
// Find all subscriptions for this user
  const subs = await prisma.subscription.findMany({ where: { userId } });
  // Return subscriptions as JSON with status 200 ("OK")
  return new Response(JSON.stringify(subs), { status: 200 });
}
