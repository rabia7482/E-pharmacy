import prisma from "@/lib/prisma";

// Create a new delivery
export async function POST(req) {
  // Read orderId and status from request body
  const { orderId,addressId, courier, status } = await req.json();

  // Create a new delivery record linked to an order
  const delivery = await prisma.delivery.create({
    data: { orderId, addressId, courier, status },
  });

  // Return the new delivery record
  return new Response(JSON.stringify(delivery), { status: 201 });
}

// Fetch a delivery by orderId
export async function GET(req) {
  // Get orderId from query params in the URL
  const { searchParams } = new URL(req.url);
  const orderId = parseInt(searchParams.get("orderId"));

  // Find the delivery record for the given order
  const delivery = await prisma.delivery.findFirst({
    where: { orderId },
  });

  // Return the delivery (or null if not found)
  return new Response(JSON.stringify(delivery), { status: 200 });
}

// Update delivery status
export async function PUT(req) {
  // Read delivery id and new status from request body
  const { id, status } = await req.json();

  // Update the delivery record
  const updated = await prisma.delivery.update({
    where: { id },
    data: { status },
  });

  // Return the updated delivery
  return new Response(JSON.stringify(updated), { status: 200 });
}
export async function DELETE(req) {
  
  const { id, } = await req.json();

  // Update the delivery record
  const updated = await prisma.delivery.delete({
    where: { id: id },
    
  });

  
  return new Response(JSON.stringify({message: "deleted"}), { status: 200 });
}