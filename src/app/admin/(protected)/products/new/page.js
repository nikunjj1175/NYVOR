import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-serif text-4xl">New product</h1>
      <p className="mt-2 mb-8 text-sm text-muted">
        All of these fields show on the storefront product page.
      </p>
      <ProductForm />
    </div>
  );
}
