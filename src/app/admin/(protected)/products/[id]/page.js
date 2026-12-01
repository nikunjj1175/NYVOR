"use client";

import { useParams } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";

export default function EditProductPage() {
  const { id } = useParams();

  return (
    <div>
      <h1 className="font-serif text-4xl">Edit product</h1>
      <p className="mt-2 mb-8 text-sm text-muted">
        Changes go live on the shop and product page after save.
      </p>
      <ProductForm productId={id} />
    </div>
  );
}
