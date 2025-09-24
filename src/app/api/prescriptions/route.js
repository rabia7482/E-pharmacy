import prisma from "@/lib/prisma";
// POST: Create a new prescription
export async function POST(req) {
  const { userId, fileUrl } = await req.json();
// Create new prescription record in the database
  const prescription = await prisma.prescription.create({
    data: { userId, fileUrl, },
  });

  return new Response(JSON.stringify(prescription), { status: 201 });
}
// GET: Fetch prescriptions for a user
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = parseInt(searchParams.get("userId"));
// Find all prescriptions for this user
  const prescriptions = await prisma.prescription.findMany({
    where: { userId },
  });

  return new Response(JSON.stringify(prescriptions), { status: 200 });
}
