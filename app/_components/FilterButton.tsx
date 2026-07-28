"use client";

import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

export function FilterButton() {
  return (
    <Button variant={"outline"}>
      <Filter />
    </Button>
  );
}
