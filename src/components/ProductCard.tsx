"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import { SerializedProduct } from "@/lib/products";
import { Card, CardContent, CardFooter } from "./ui/Card";
import Button from "./ui/Button";
import { Pencil, Trash2, Eye } from "lucide-react";
import { deleteProduct } from "@/app/actions/product-actions";
import { toast } from "sonner";
import { useState } from "react";
import Modal from "./ui/Modal";

export type ProductCardData = SerializedProduct;

interface ProductCardProps {
  product: ProductCardData;
  isAuthenticated: boolean;
}

export default function ProductCard({
  product,
  isAuthenticated,
}: ProductCardProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteProduct(product._id);
      toast.success("Product deleted successfully");
      setShowDeleteModal(false);
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card hover className="flex h-full flex-col overflow-hidden">
          <div className="relative aspect-[16/10] overflow-hidden bg-zinc-800">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-violet-600/20 to-zinc-900">
                <span className="text-4xl font-bold text-violet-500/30">
                  {product.name[0]}
                </span>
              </div>
            )}
            <span className="absolute left-3 top-3 rounded-full bg-zinc-950/70 px-2.5 py-1 text-xs font-medium text-violet-400 backdrop-blur-sm">
              {product.category}
            </span>
          </div>

          <CardContent className="flex flex-1 flex-col">
            <h3 className="text-lg font-semibold text-white line-clamp-1">
              {product.name}
            </h3>
            <p className="mt-1.5 flex-1 text-sm text-zinc-400 line-clamp-2">
              {product.description}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xl font-bold text-violet-400">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs text-zinc-500">
                {product.stock} in stock
              </span>
            </div>
          </CardContent>

          <CardFooter>
            <Link href={`/products/${product._id}`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4" />
                View
              </Button>
            </Link>
            {isAuthenticated && (
              <>
                <Link href={`/products/${product._id}/edit`}>
                  <Button variant="ghost" size="sm" aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDeleteModal(true)}
                  aria-label="Delete"
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </CardFooter>
        </Card>
      </motion.div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Product"
      >
        <p className="mb-6 text-sm text-zinc-400">
          Are you sure you want to delete &quot;{product.name}&quot;? This action
          cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            isLoading={isDeleting}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
}
