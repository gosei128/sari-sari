import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const barcode = searchParams.get("barcode");
  const storeId = searchParams.get("store_id");

  if (!barcode || !storeId) {
    return NextResponse.json({ product: null });
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("product")
    .select("*")
    .eq("barcode", barcode)
    .eq("store_id", storeId)
    .maybeSingle();

  return NextResponse.json({ product: data ?? null });
}
