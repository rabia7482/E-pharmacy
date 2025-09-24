import prisma from "@/lib/prisma";
// POST: Create a new address
export async function POST(req) {
  const { userId, name, street, city, state,  country, phone } = await req.json();

  const address = await prisma.address.create({
    data: { userId, name, street, city, state,  country, phone },
  });

  return new Response(JSON.stringify(address), { status: 201 });
}
// GET: Fetch addresses for a user
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = parseInt(searchParams.get("userId"));

  const addresses = await prisma.address.findMany({ where: { userId } });

  return new Response(JSON.stringify(addresses), { status: 200 });
}
// PUT: Update an existing address
export async function PUT(req) {
  const { id, name, street, city, state, zip, country, phone } = await req.json();

  const updated = await prisma.address.update({
    where: { id },
    data: { name, street, city, state, zip, country, phone },
  });

  return new Response(JSON.stringify(updated), { status: 200 });
}
// DELETE: Remove an address
export async function DELETE(req) {
  const { id } = await req.json();

  await prisma.address.delete({ where: { id } });

  return new Response(JSON.stringify({ message: "Address deleted" }), { status: 200 });
}
