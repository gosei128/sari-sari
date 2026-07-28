"use client";
import { useState, useEffect } from "react";
import BarcodeScanner from "./BarcodeScanner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PlusCircleIcon } from "lucide-react";

export default function AddProduct({ storeId }: { storeId: string }) {
  const [scanning, setScanning] = useState(false);
  const [barcode, setBarcode] = useState("");
  const [productName, setProductName] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [message, setMessage] = useState("");
  const [existingProductId, setExistingProductId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (!barcode) {
      if (existingProductId !== null) {
        setExistingProductId(null);
      }
      return;
    }

    const timeout = setTimeout(async () => {
      const res = await fetch(
        `/api/products/lookup?barcode=${barcode}&store_id=${storeId}`,
      );
      const result = await res.json();

      if (result.product) {
        setProductName(result.product.product_name);
        setSellingPrice(String(result.product.selling_price));
        setCostPrice(String(result.product.cost_price ?? ""));
        setExistingProductId(result.product.id);
        setMessage("Existing product found — editing below will update it");
      } else {
        setExistingProductId(null);
        setMessage("");
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [barcode, storeId]);

  const handleSubmit = async () => {
    const isUpdate = existingProductId !== null;
    const res = await fetch("/api/products", {
      method: isUpdate ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        isUpdate
          ? {
              id: existingProductId,
              product_name: productName,
              selling_price: parseFloat(sellingPrice),
              cost_price: costPrice ? parseFloat(costPrice) : null,
              barcode: barcode || null,
            }
          : {
              store_id: storeId,
              product_name: productName,
              selling_price: parseFloat(sellingPrice),
              cost_price: costPrice ? parseFloat(costPrice) : null,
              barcode: barcode || null,
            },
      ),
    });

    const result = await res.json();
    if (!result.success) {
      setMessage(`Error: ${result.error}`);
      return;
    }

    setMessage(isUpdate ? "Product updated!" : "Product added!");
    setBarcode("");
    setProductName("");
    setSellingPrice("");
    setCostPrice("");
    setExistingProductId(null);
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="bg-green-500 hover:bg-green-600">
            <PlusCircleIcon />
            Add new item
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Product</DialogTitle>
        </DialogHeader>

        {scanning ? (
          <BarcodeScanner
            onScan={(code) => {
              setBarcode(code);
              setScanning(false);
            }}
            onClose={() => setScanning(false)}
          />
        ) : (
          <Button variant="outline" onClick={() => setScanning(true)}>
            Scan Barcode
          </Button>
        )}

        <FieldGroup>
          <Field>
            <FieldLabel>Barcode</FieldLabel>
            <Input
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              placeholder="Scan or type manually"
            />
          </Field>

          <Field>
            <FieldLabel>Product Name</FieldLabel>
            <Input
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Enter product name"
            />
          </Field>

          <Field>
            <FieldLabel>Selling Price (₱)</FieldLabel>
            <Input
              type="number"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              placeholder="0.00"
            />
          </Field>

          <Field>
            <FieldLabel>Cost Price (₱, optional)</FieldLabel>
            <Input
              type="number"
              value={costPrice}
              onChange={(e) => setCostPrice(e.target.value)}
              placeholder="0.00"
            />
          </Field>
        </FieldGroup>

        <Button onClick={handleSubmit}>Save Product</Button>
        {message && <p className="text-sm text-muted-foreground">{message}</p>}
      </DialogContent>
    </Dialog>
  );
}
