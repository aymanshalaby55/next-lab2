import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { auth } from "@/auth";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/ui/Button";
import { Plus, Lock } from "lucide-react";

export const revalidate = 60;

export default async function ProductsPage() {
  const session = await auth();

  if (session?.user) {
    noStore();
  }
  const isAuthenticated = !!session?.user;
  const products = await getProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Products</h1>
          <p className="mt-2 text-zinc-400">
            {isAuthenticated
              ? "Manage your entire product catalog"
              : "Browse our product catalog — sign in to manage"}
          </p>
        </div>
        {isAuthenticated ? (
          <Link href="/products/new">
            <Button>
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </Link>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2.5 text-sm text-zinc-400">
            <Lock className="h-4 w-4 text-violet-400" />
            Sign in to create, edit, or delete products
          </div>
        )}
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              isAuthenticated={isAuthenticated}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-zinc-800 py-20 text-center">
          <p className="text-lg text-zinc-500">No products found</p>
          {isAuthenticated && (
            <Link href="/products/new" className="mt-4 inline-block">
              <Button>Add your first product</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
