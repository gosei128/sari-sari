"use client";

import { MoreHorizontalIcon, PlusCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import AddProduct from "./AddProductForm";
interface Product {
  id: number;
  product_name: string;
  selling_price: number;
  cost_price: number;
}
interface InventoryProps {
  products: Product[] | null;
  store: { id: string } | null;
}
export function InventoryTable({ products, store }: InventoryProps) {
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Const Price</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products ? (
            products?.map((items) => (
              <TableRow key={items.id}>
                <TableCell>{items.product_name}</TableCell>
                <TableCell>₱{items.selling_price.toFixed(2)}</TableCell>
                <TableCell>₱{items.cost_price.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontalIcon />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      }
                    />
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <Skeleton className="h-40 w-full" />
          )}
        </TableBody>
      </Table>

      {store && <AddProduct storeId={store.id} />}
    </>
  );
}
