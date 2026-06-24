import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductForm from "@/components/ui/ProductForm";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-violet-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-white">Create Product</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Add a new product to your catalog
          </p>
        </CardHeader>
        <CardContent>
          <ProductForm />
        </CardContent>
      </Card>
    </div>
  );
}
