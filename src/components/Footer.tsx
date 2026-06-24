import Link from "next/link";
import { Package, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
                <Package className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-white">ProductHub</span>
            </div>
            <p className="mt-3 text-sm text-zinc-500">
              A premium product management platform built with Next.js, MongoDB,
              and NextAuth.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-zinc-500 transition-colors hover:text-violet-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-sm text-zinc-500 transition-colors hover:text-violet-400"
                >
                  Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Built With</h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-500">
              <li>Next.js 16</li>
              <li>MongoDB & Mongoose</li>
              <li>NextAuth.js v5</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-zinc-800 pt-6">
          <p className="text-sm text-zinc-600">
            &copy; {new Date().getFullYear()} ProductHub. All rights reserved.
          </p>
          <Heart className="h-5 w-5 text-zinc-600" />
        </div>
      </div>
    </footer>
  );
}
