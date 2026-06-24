import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ProductForm from "@/components/ui/ProductForm";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { getProductById } from "@/lib/products";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href={`/products/${id}`}
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-violet-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Product
      </Link>

      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-white">Edit Product</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Update &quot;{product.name}&quot;
          </p>
        </CardHeader>
        <CardContent>
          <ProductForm
            productId={id}
            product={{
              name: product.name,
              description: product.description,
              price: product.price,
              image: product.image,
              category: product.category,
              stock: product.stock,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
