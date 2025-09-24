import prisma from "@/lib/prisma";

// CREATE (Add item to cart)
export async function POST(req) {
  try {
    const { userId, productId, quantity } = await req.json();

    if (!userId || !productId || !quantity) {
      return new Response(
        JSON.stringify({ error: "userId, productId, and quantity are required" }),
        { status: 400 }
      );
    }

    // Find or create a cart
    let cart = await prisma.cart.findFirst({ where: { userId } });
    if (!cart) {
      cart = await prisma.cart.create({ data: { userId } });
    }

    // Check if product already in cart
    let existingItem = await prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId },
    });

    if (existingItem) {
      // Update quantity
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    } else {
      // Add new item
      await prisma.cartItem.create({
        data: { cartId: cart.id, productId, quantity },
      });
    }

    // Return updated cart
    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: { items: { include: { product: true } } },
    });

    return new Response(
      JSON.stringify({ message: "Item added to cart", cart: updatedCart }),
      { status: 201 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

//  (Get user’s cart)
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = parseInt(searchParams.get("userId"));

    if (!userId) {
      return new Response(JSON.stringify({ error: "userId is required" }), { status: 400 });
    }

    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: { items: { include: { product: true } } },
    });

    if (!cart) {
      return new Response(JSON.stringify({ message: "Cart is empty", items: [] }), { status: 200 });
    }

    return new Response(JSON.stringify(cart), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

// UPDATE (Change quantity of a cart item)
export async function PUT(req) {
  try {
    const { cartItemId, quantity } = await req.json();

    if (!cartItemId || !quantity) {
      return new Response(JSON.stringify({ error: "cartItemId and quantity are required" }), { status: 400 });
    }

    const updatedItem = await prisma.cartItem.update({
      where: { id: cartItemId },
      data: { quantity },
    });

    return new Response(JSON.stringify({ message: "Cart item updated", item: updatedItem }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}

// DELETE (Remove item from cart)
export async function DELETE(req) {
  try {
    const { cartItemId } = await req.json();

    if (!cartItemId) {
      return new Response(JSON.stringify({ error: "cartItemId is required" }), { status: 400 });
    }

    await prisma.cartItem.delete({ where: { id: cartItemId } });

    return new Response(JSON.stringify({ message: "Item removed from cart" }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
