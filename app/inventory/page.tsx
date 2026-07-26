import { createClient } from "@/lib/supabase/server";
import Header from "../screens/Header";
import { FilterButton } from "../_components/FilterButton";
import { InventoryTable } from "../_components/InventoryTable";

export default async function Inventory() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: product, error } = await supabase.from("product").select("*");
  console.log(product);
  if (error) {
    console.log(error);
  }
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
          <InventoryTable data={product} />
        </div>
      </div>
    </main>
  );
}
