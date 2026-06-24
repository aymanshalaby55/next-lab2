import Link from "next/link";
import { auth } from "@/auth";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

export const revalidate = 60;

const quotes = [
  {
    text: "The best way to predict the future is to create it.",
    author: "Peter Drucker",
  },
  {
    text: "Quality is not an act, it is a habit.",
    author: "Aristotle",
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
  },
];

export default async function HomePage() {
  const session = await auth();
  const featuredProducts = await getProducts(3);
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-zinc-950" />
        <div className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-violet-600/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-400">
              <Sparkles className="h-4 w-4" />
              Premium Product Management
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Manage Products
              <span className="block bg-gradient-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
                With Confidence
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
              A production-ready platform for creating, organizing, and
              showcasing your products. Sign in to unlock full CRUD capabilities.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/products">
                <Button size="lg">
                  Browse Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              {!session?.user && (
                <Link href="/products">
                  <Button variant="outline" size="lg">
                    View as Guest
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="border-y border-zinc-800/80 bg-zinc-900/30 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <blockquote className="text-xl font-medium italic text-zinc-300 sm:text-2xl">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
          <cite className="mt-4 block text-sm text-violet-400 not-italic">
            — {quote.author}
          </cite>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Featured Products
            </h2>
            <p className="mt-2 text-zinc-400">
              Discover our latest additions
            </p>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-medium text-violet-400 transition-colors hover:text-violet-300 sm:block"
          >
            View all →
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isAuthenticated={!!session?.user}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-zinc-800 py-16 text-center">
            <p className="text-zinc-500">No products yet.</p>
            {session?.user && (
              <Link href="/products/new" className="mt-4 inline-block">
                <Button size="sm">Create your first product</Button>
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
