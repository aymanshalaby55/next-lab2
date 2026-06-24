import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { getProductById } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { ArrowLeft, Pencil, Package } from "lucide-react";

export const revalidate = 60;

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const [product, session] = await Promise.all([
    getProductById(id),
    auth(),
  ]);

  if (!product) notFound();

  const isAuthenticated = !!session?.user;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-violet-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-violet-600/20 to-zinc-900">
              <Package className="h-24 w-24 text-violet-500/30" />
            </div>
          )}
        </div>

        <div>
          <span className="rounded-full bg-violet-600/15 px-3 py-1 text-sm font-medium text-violet-400">
            {product.category}
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-3xl font-bold text-violet-400">
            {formatPrice(product.price)}
          </p>

          <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Description
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-300">
              {product.description}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
              <p className="text-sm text-zinc-500">Stock</p>
              <p className="mt-1 text-xl font-semibold text-white">
                {product.stock} units
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
              <p className="text-sm text-zinc-500">Status</p>
              <p className="mt-1 text-xl font-semibold text-white">
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </p>
            </div>
          </div>

          {isAuthenticated && (
            <div className="mt-8">
              <Link href={`/products/${id}/edit`}>
                <Button>
                  <Pencil className="h-4 w-4" />
                  Edit Product
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
