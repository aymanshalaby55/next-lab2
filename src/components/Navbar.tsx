"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Package, Plus, LogOut, LogIn } from "lucide-react";
import { signIn, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import Button from "./ui/Button";

interface NavbarProps {
  user?: { name?: string | null; email?: string | null; image?: string | null };
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
];

export default function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 shadow-lg shadow-violet-600/30 transition-transform group-hover:scale-105">
            <Package className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            ProductHub
          </span>
        </Link>

        <div className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-violet-600/15 text-violet-400"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link href="/products/new">
                <Button size="sm" className="hidden sm:inline-flex">
                  <Plus className="h-4 w-4" />
                  Add Product
                </Button>
              </Link>
              <div className="hidden items-center gap-2 sm:flex">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-8 w-8 rounded-full border border-zinc-700"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600/20 text-sm font-medium text-violet-400">
                    {user.name?.[0] || user.email?.[0] || "U"}
                  </div>
                )}
                <span className="text-sm text-zinc-400">
                  {user.name || user.email}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => signOut()}
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => signIn()}
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
}
