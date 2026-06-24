"use client";

import { useActionState } from "react";
import { useEffect } from "react";
import { toast } from "sonner";
import Input from "./Input";
import Button from "./Button";
import {
  createProduct,
  updateProduct,
  type ProductFormState,
} from "@/app/actions/product-actions";

interface ProductData {
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  stock: number;
}

interface ProductFormProps {
  product?: ProductData;
  productId?: string;
}

const initialState: ProductFormState = {};

export default function ProductForm({ product, productId }: ProductFormProps) {
  const isEditing = !!productId;

  const action = isEditing
    ? updateProduct.bind(null, productId!)
    : createProduct;

  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.errors?._form) {
      toast.error(state.errors._form);
    }
  }, [state.errors?._form]);

  return (
    <form action={formAction} className="space-y-5">
      <Input
        name="name"
        label="Product Name"
        placeholder="Enter product name"
        defaultValue={product?.name}
        error={state.errors?.name}
        required
      />

      <div className="space-y-1.5">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-zinc-300"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Describe your product"
          defaultValue={product?.description}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2.5 text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
          required
        />
        {state.errors?.description && (
          <p className="text-sm text-red-400">{state.errors.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Input
          name="price"
          label="Price ($)"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          defaultValue={product?.price}
          error={state.errors?.price}
          required
        />
        <Input
          name="stock"
          label="Stock"
          type="number"
          min="0"
          placeholder="0"
          defaultValue={product?.stock ?? 0}
          error={state.errors?.stock}
        />
      </div>

      <Input
        name="category"
        label="Category"
        placeholder="e.g. Electronics, Clothing"
        defaultValue={product?.category}
        error={state.errors?.category}
        required
      />

      <Input
        name="image"
        label="Image URL"
        type="url"
        placeholder="https://example.com/image.jpg"
        defaultValue={product?.image}
      />

      <div className="flex gap-3 pt-2">
        <Button type="submit" isLoading={isPending} className="flex-1">
          {isEditing ? "Update Product" : "Create Product"}
        </Button>
      </div>
    </form>
  );
}
