// app/api/products/route.ts
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { product_name, selling_price, cost_price, store_id, barcode } = body;

    if (!product_name || !selling_price || !store_id) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 },
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("product")
      .insert({ product_name, selling_price, cost_price, store_id, barcode })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, product: data }, { status: 201 });
  } catch (e) {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 },
    );
  }
}
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, product_name, selling_price, cost_price, barcode } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing product id" },
        { status: 400 },
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("product")
      .update({ product_name, selling_price, cost_price, barcode })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, product: data });
  } catch (e) {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 },
    );
  }
}
