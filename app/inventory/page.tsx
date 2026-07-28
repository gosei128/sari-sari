import { createClient } from "@/lib/supabase/server";
import Header from "../screens/Header";
import { FilterButton } from "../_components/FilterButton";
import { InventoryTable } from "../_components/InventoryTable";

export default async function Inventory() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: product } = await supabase.from("product").select("*");
  const { data: store } = await supabase.from("stores").select().single();

  return (
    <main>
      <Header title={"Inventory"} />
      <div className="w-full text-xl font-bold p-5">Hello, {user?.email}</div>

      <div className="px-2">
        <div className="mt-5">
          <div className="flex justify-between items center py-4">
            <h1 className="font-bold text-lg">Products</h1>
            <FilterButton />
          </div>
          <InventoryTable products={product} store={store} />
        </div>
      </div>
    </main>
  );
}
